import { createClient } from '@supabase/supabase-js';
import { createHmac, randomBytes } from 'node:crypto';
import process from 'node:process';
import { chromium } from 'playwright';

const url = process.env.VITE_SUPABASE_URL;
const anonKey = process.env.VITE_SUPABASE_ANON_KEY;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:8123';
const deployment = /staging|stage|stg|dev/i.test(url || '') ? 'staging' : 'production';

const results = [];
const createdUsers = [];
const runId = `${Date.now()}-${randomBytes(4).toString('hex')}`;

function record(name, passed, proof) {
  results.push({ name, status: passed ? 'pass' : 'fail', proof });
  console.log(`${passed ? 'PASS' : 'FAIL'} | ${name} | ${proof}`);
}

if (!url || !anonKey || !serviceRoleKey) {
  record('Closure prerequisites', false, 'VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY are required; no QA account variables are used.');
  console.log(JSON.stringify({ deployment, results }, null, 2));
  process.exitCode = 1;
} else {
  await runClosure();
}

function randomPassword() {
  return `DGroup-QA-${randomBytes(24).toString('base64url')}!9a`;
}

function base32Decode(value) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = value.toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = '';
  for (const character of clean) bits += alphabet.indexOf(character).toString(2).padStart(5, '0');
  const bytes = [];
  for (let index = 0; index + 8 <= bits.length; index += 8) bytes.push(Number.parseInt(bits.slice(index, index + 8), 2));
  return Buffer.from(bytes);
}

function totp(secret, timestamp = Date.now()) {
  const counter = Math.floor(timestamp / 1000 / 30);
  const counterBuffer = Buffer.alloc(8);
  counterBuffer.writeBigUInt64BE(BigInt(counter));
  const digest = createHmac('sha1', base32Decode(secret)).update(counterBuffer).digest();
  const offset = digest[digest.length - 1] & 0x0f;
  const value = ((digest[offset] & 0x7f) << 24) | (digest[offset + 1] << 16) | (digest[offset + 2] << 8) | digest[offset + 3];
  return String(value % 1_000_000).padStart(6, '0');
}

async function createThrowawayUser(label, admin) {
  const email = `qa-${label}-${runId}@dgroup-qa.internal`;
  const password = randomPassword();
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { dgroup_qa_run: runId } });
  if (error) throw error;
  createdUsers.push(data.user.id);
  return { id: data.user.id, email, password };
}

function signedClient() {
  return createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

async function signIn(client, credentials) {
  const { error } = await client.auth.signInWithPassword({ email: credentials.email, password: credentials.password });
  if (error) throw error;
}

async function seedOwnedRows(userA, userB, admin) {
  const rows = [
    ['profiles', [{ id: userA.id, email: userA.email, full_name: 'QA A' }, { id: userB.id, email: userB.email, full_name: 'QA B' }]],
    ['allocations', [{ user_id: userA.id, item_id: `qa-a-${runId}`, item_name: 'QA Allocation A' }, { user_id: userB.id, item_id: `qa-b-${runId}`, item_name: 'QA Allocation B' }]],
    ['vault_activity', [{ user_id: userA.id, saved_allocations: [{ id: `qa-a-${runId}` }] }, { user_id: userB.id, saved_allocations: [{ id: `qa-b-${runId}` }] }]],
    ['user_affinity', [{ user_id: userA.id, target_budget: 50000 }, { user_id: userB.id, target_budget: 250000 }]],
    ['member_events', [{ user_id: userA.id, item_id: `qa-a-${runId}`, action: 'view', price: 50000 }, { user_id: userB.id, item_id: `qa-b-${runId}`, action: 'view', price: 250000 }]],
  ];
  const errors = {};
  for (const [table, values] of rows) {
    const { error } = await admin.from(table).upsert(values);
    if (error) errors[table] = error.message;
  }
  return errors;
}

async function rlsChecks(clientA, clientB, userA, userB, seedErrors) {
  const tables = ['allocations', 'vault_activity', 'user_affinity', 'member_events', 'profiles'];
  const evidence = {};
  let passed = true;
  for (const table of tables) {
    if (seedErrors[table]) {
      passed = false;
      evidence[table] = { seedError: seedErrors[table] };
      continue;
    }
    const [a, b] = await Promise.all([clientA.from(table).select('*'), clientB.from(table).select('*')]);
    const aRows = a.data || [];
    const bRows = b.data || [];
    const aOwned = aRows.every((row) => (row.user_id || row.id) === userA.id);
    const bOwned = bRows.every((row) => (row.user_id || row.id) === userB.id);
    const aCrossInsert = await clientA.from(table).insert(table === 'profiles' ? { id: userB.id, email: userB.email } : { user_id: userB.id, ...(table === 'member_events' ? { action: 'view' } : {}) });
    const writeBlocked = Boolean(aCrossInsert.error) || !aCrossInsert.data?.length;
    passed = passed && !a.error && !b.error && aOwned && bOwned && writeBlocked;
    evidence[table] = { aRows: aRows.length, bRows: bRows.length, aOwned, bOwned, crossWriteBlocked: writeBlocked, readErrors: [a.error?.message, b.error?.message].filter(Boolean) };
  }
  record('Two-account RLS isolation', passed, JSON.stringify(evidence));
}

async function rateLimitCheck(clientA) {
  const key = `qa-${runId}`;
  const attempts = [];
  for (let index = 0; index < 7; index += 1) {
    const result = await clientA.rpc('consume_auth_rate_limit', { p_key: key });
    attempts.push({ data: result.data, error: result.error?.message || null });
  }
  record('Live auth rate limiting', attempts.slice(0, 5).every((attempt) => attempt.data === true) && attempts.slice(5).every((attempt) => attempt.data === false), JSON.stringify(attempts));
}

async function mfaCheck(clientA) {
  const enrollment = await clientA.auth.mfa.enroll({ factorType: 'totp', friendlyName: `DGroup QA ${runId}` });
  const secret = enrollment.data?.totp?.secret;
  const factorId = enrollment.data?.id;
  if (enrollment.error || !secret || !factorId) {
    record('Full MFA enrollment and verification', false, enrollment.error?.message || 'Enrollment did not return a TOTP secret');
    return;
  }
  const challenge = await clientA.auth.mfa.challenge({ factorId });
  const code = totp(secret);
  const verification = challenge.error ? challenge : await clientA.auth.mfa.verify({ factorId, challengeId: challenge.data.id, code });
  const assurance = await clientA.auth.mfa.getAuthenticatorAssuranceLevel();
  const passed = !challenge.error && !verification.error && assurance.data?.currentLevel === 'aal2';
  record('Full MFA enrollment and verification', passed, JSON.stringify({ challenge: !challenge.error, verified: !verification.error, currentLevel: assurance.data?.currentLevel || null }));
}

async function browserChecks(session) {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext();
    await context.addInitScript((sessionValue) => {
      window.localStorage.setItem('dgroup-auth', JSON.stringify(sessionValue));
    }, session);
    const page = await context.newPage();
    await page.goto(`${baseUrl}/portal`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);
    const tabs = ['vault', 'timepieces', 'automobiles', 'pulses', 'sourcing', 'account'];
    let passed = true;
    for (const tab of tabs) {
      const tabPage = tab === 'vault' ? page : await context.newPage();
      await tabPage.goto(`${baseUrl}/portal?tab=${tab}`, { waitUntil: 'networkidle' });
      await tabPage.reload({ waitUntil: 'networkidle' });
      passed = passed && !(await tabPage.locator('.auth-gateway-modal').isVisible().catch(() => false));
    }
    const authPassed = passed && !(await page.locator('.auth-gateway-modal').isVisible().catch(() => false));
    const modalText = authPassed ? null : await page.locator('.auth-gateway-modal').innerText().catch(() => 'Authentication modal unavailable');
    record('Six-tab authenticated hard refresh', authPassed, JSON.stringify({ tabs: tabs.length, modalAbsent: authPassed, modalText }));
    if (!authPassed) {
      record('Sign-out storage cleanup', false, 'Not reached because authentication modal remained open after sign-in');
      return;
    }
    await page.getByRole('button', { name: /sign out/i }).click();
    await page.waitForTimeout(500);
    const storage = await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage) }));
    const stale = [...storage.local, ...storage.session].some((key) => /dgroup-auth|supabase|auth-token/i.test(key));
    record('Sign-out storage cleanup', !stale, JSON.stringify(storage));
  } catch (error) {
    record('Six-tab authenticated hard refresh', false, `Browser check failed: ${error.message}`);
    record('Sign-out storage cleanup', false, 'Not reached because browser authentication check failed');
  } finally {
    await browser.close();
  }
}

async function runClosure() {
  const admin = createClient(url, serviceRoleKey, { auth: { persistSession: false, autoRefreshToken: false } });
  let clientA;
  let clientB;
  try {
    console.log(`TARGET | ${deployment} | ${url}`);
    const userA = await createThrowawayUser('a', admin);
    const userB = await createThrowawayUser('b', admin);
    clientA = signedClient();
    clientB = signedClient();
    await Promise.all([signIn(clientA, userA), signIn(clientB, userB)]);
    const seedErrors = await seedOwnedRows(userA, userB, admin);
    await rlsChecks(clientA, clientB, userA, userB, seedErrors);
    await rateLimitCheck(clientA);
    await mfaCheck(clientA);
    const { data: sessionData } = await clientA.auth.getSession();
    await browserChecks(sessionData.session);
  } catch (error) {
    record('Closure setup and execution', false, error.message || 'Unknown closure failure');
  } finally {
    await clientA?.auth.signOut().catch(() => undefined);
    await clientB?.auth.signOut().catch(() => undefined);
    for (const userId of createdUsers) await admin.auth.admin.deleteUser(userId).catch((error) => console.error(`CLEANUP_FAIL | ${userId} | ${error.message}`));
    console.log(`CLEANUP | deleted=${createdUsers.length}`);
  }
  console.log(JSON.stringify({ deployment, results }, null, 2));
  if (results.some((result) => result.status === 'fail')) process.exitCode = 1;
}
