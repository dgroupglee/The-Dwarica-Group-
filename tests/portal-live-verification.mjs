import { spawn } from 'node:child_process';
import { createHmac, randomBytes, randomUUID } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { chromium } from 'playwright';

const projectUrl = process.env.VITE_SUPABASE_URL;
const anonKey = process.env.VITE_SUPABASE_ANON_KEY;
const serviceRoleKey = process.env.SUPABASE_TEST_SERVICE_ROLE_KEY;
const port = 8137;
const baseUrl = `http://127.0.0.1:${port}`;
const results = [];
let vite;
let browser;
let admin;
let testUserId;

function record(name, ok, proof = '') {
  results.push({ name, status: ok ? 'PASS' : 'FAIL', proof });
  console.log(`${ok ? 'PASS' : 'FAIL'} | ${name}${proof ? ` | ${proof}` : ''}`);
}

function decodeBase32(value) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const bits = value.toUpperCase().replace(/=+$/, '').split('').map((char) => alphabet.indexOf(char).toString(2).padStart(5, '0')).join('');
  const bytes = bits.match(/.{8}/g) || [];
  return Buffer.from(bytes.map((byte) => parseInt(byte, 2)));
}

function totp(secret, now = Date.now()) {
  const counter = Math.floor(now / 30000);
  const message = Buffer.alloc(8);
  message.writeBigUInt64BE(BigInt(counter));
  const digest = createHmac('sha1', decodeBase32(secret)).update(message).digest();
  const offset = digest[digest.length - 1] & 0x0f;
  const binary = ((digest[offset] & 0x7f) << 24) | ((digest[offset + 1] & 0xff) << 16) | ((digest[offset + 2] & 0xff) << 8) | (digest[offset + 3] & 0xff);
  return String(binary % 1_000_000).padStart(6, '0');
}

async function waitForDevServer(proc) {
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    if (proc.exitCode !== null) throw new Error('Temporary Vite server exited before ready.');
    try {
      const response = await fetch(`${baseUrl}/auth/login`);
      if (response.ok) return;
    } catch { /* Vite is still starting. */ }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error('Temporary Vite server did not become ready within 30 seconds.');
}

async function verifyTab(page, { id, label, selector }) {
  await page.goto(`${baseUrl}/portal?tab=${id}`, { waitUntil: 'domcontentloaded' });
  await page.locator('.command-center-header').waitFor({ state: 'visible', timeout: 20000 });
  const preRefresh = await page.locator(selector).count().catch(() => 0);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('.command-center-header').waitFor({ state: 'visible', timeout: 20000 });
  const postRefresh = await page.locator(selector).count().catch(() => 0);
  const currentTab = new URL(page.url()).searchParams.get('tab');
  const authDialog = await page.locator('.auth-gateway-modal').count();
  const ok = preRefresh > 0 && postRefresh > 0 && currentTab === id && authDialog === 0;
  record(`Portal tab: ${label}`, ok, `mounted=${preRefresh > 0}; hardRefresh=${postRefresh > 0}; tab=${currentTab}; loginModal=${authDialog > 0}`);
  return ok;
}

try {
  if (!projectUrl || !anonKey || !serviceRoleKey) throw new Error('Required keys were not injected from the locally authenticated Supabase CLI.');
  const parsedHost = new URL(projectUrl).hostname;
  record('Supabase project reference', parsedHost === 'rdqxvkffwlxsebkiyqmo.supabase.co', `host=${parsedHost}`);

  admin = createClient(projectUrl, serviceRoleKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const email = `dgroup-qa-${Date.now()}-${randomUUID().slice(0, 8)}@example.com`;
  let password = `${randomBytes(24).toString('base64url')}A9!`;
  const { data: created, error: createError } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name: 'Temporary DGroup QA' } });
  if (createError || !created?.user?.id) throw new Error(`Temporary account creation failed: ${createError?.message || 'No user returned'}`);
  testUserId = created.user.id;

  const memberClient = createClient(projectUrl, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: signedIn, error: signInError } = await memberClient.auth.signInWithPassword({ email, password });
  record('Supabase temporary account authentication', !signInError && Boolean(signedIn?.session?.access_token), signInError ? signInError.message : 'Confirmed test user signed in');
  if (signInError) throw signInError;

  const { data: profile, error: profileError } = await memberClient.from('profiles').upsert({ id: testUserId, email, full_name: 'Temporary DGroup QA' }, { onConflict: 'id' }).select('id').single();
  record('Authenticated profiles query', !profileError && profile?.id === testUserId, profileError ? profileError.message : `row returned for authenticated user`);
  if (profileError) throw profileError;

  const { data: enrollment, error: enrollmentError } = await memberClient.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Temporary DGroup QA test' });
  if (enrollmentError || !enrollment?.totp?.secret) throw new Error(`MFA enrollment failed: ${enrollmentError?.message || 'No TOTP secret returned'}`);
  const { data: challenge, error: challengeError } = await memberClient.auth.mfa.challenge({ factorId: enrollment.id });
  if (challengeError || !challenge?.id) throw new Error(`MFA challenge failed: ${challengeError?.message || 'No challenge returned'}`);
  let verification;
  let verifyError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    ({ data: verification, error: verifyError } = await memberClient.auth.mfa.verify({ factorId: enrollment.id, challengeId: challenge.id, code: totp(enrollment.totp.secret) }));
    if (!verifyError) break;
    if (!/invalid|expired/i.test(verifyError.message || '')) break;
    await new Promise((resolve) => setTimeout(resolve, 1100));
  }
  if (verifyError) throw new Error(`MFA TOTP verification failed: ${verifyError.message}`);
  const { data: aal, error: aalError } = await memberClient.auth.mfa.getAuthenticatorAssuranceLevel();
  const aal2 = !aalError && aal?.currentLevel === 'aal2';
  record('TOTP enrollment and AAL2', aal2, aalError?.message || `current=${aal?.currentLevel}; next=${aal?.nextLevel}`);
  if (!aal2) throw new Error('MFA verification completed but the session did not reach AAL2.');

  vite = spawn('npm', ['run', 'dev', '--', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: process.cwd(),
    env: { ...process.env, VITE_SUPABASE_URL: projectUrl, VITE_SUPABASE_ANON_KEY: anonKey },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  vite.stdout.on('data', () => undefined);
  vite.stderr.on('data', () => undefined);
  await waitForDevServer(vite);

  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error' && !message.text().includes('ERR_NAME_NOT_RESOLVED')) pageErrors.push(message.text()); });
  page.on('response', (response) => {
    if (response.status() >= 400) {
      const url = new URL(response.url());
      pageErrors.push(`HTTP ${response.status()} ${url.origin}${url.pathname}`);
    }
  });

  await page.goto(`${baseUrl}/auth/login`, { waitUntil: 'domcontentloaded' });
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole('button', { name: 'Access portal' }).click();
  await page.waitForFunction(() => Boolean(localStorage.getItem('dgroup-auth')), { timeout: 20000 });
  record('Browser sign-in via portal modal', true, 'Supabase session persisted in browser storage');

  const tabs = [
    { id: 'vault', label: 'Vault & Allocations', selector: '#vault' },
    { id: 'timepieces', label: 'Timepiece & Fine Jewelry Stream', selector: '.realm-grid' },
    { id: 'automobiles', label: 'Automobile Realm', selector: '.automobile-master-list' },
    { id: 'pulses', label: 'Firm Pulses & Updates', selector: '.firm-updates-module' },
    { id: 'sourcing', label: 'Sourcing & Concierge Desk', selector: '.consignment-review-form' },
    { id: 'account', label: 'Account Settings & Profile', selector: '.account-settings' },
  ];
  for (const tab of tabs) await verifyTab(page, tab);

  await page.goto(`${baseUrl}/portal?tab=vault`, { waitUntil: 'domcontentloaded' });
  await page.locator('.command-overview-card').nth(1).click();
  record('Vault overview: Open inquiries action', new URL(page.url()).searchParams.get('tab') === 'sourcing', `target=${new URL(page.url()).searchParams.get('tab')}`);
  await page.goto(`${baseUrl}/portal?tab=timepieces`, { waitUntil: 'domcontentloaded' });
  await page.locator('.market-filter').filter({ hasText: 'Watches' }).click();
  record('Timepieces control: Watches filter', await page.locator('.inventory-card').count() > 0, 'Filter applied to inventory');
  await page.locator('select[aria-label="Sort inventory"]').selectOption('Brand');
  record('Timepieces control: Sort selector', await page.locator('select[aria-label="Sort inventory"]').inputValue() === 'Brand', 'Brand sort selected');
  await page.locator('.inventory-card-main').first().click();
  record('Timepieces control: Expand listing', await page.locator('.inventory-detail-wrap').first().isVisible(), 'Listing details expanded');
  await page.locator('.favorite-button').first().click();
  record('Timepieces control: Save favorite', await page.locator('.favorite-button').first().getAttribute('aria-pressed') === 'true', 'Favorite state updated');
  await page.locator('.reserve-inline-button').first().click();
  record('Timepieces control: Add to allocation cart', await page.locator('.market-cart-drawer').isVisible(), 'Allocation drawer opened');
  await page.getByRole('button', { name: 'Close allocation cart' }).click();
  await page.locator('.custom-inquiry button').click();
  record('Timepieces control: Custom inquiry dialog', await page.locator('.market-modal').isVisible(), 'Inquiry dialog opened');
  await page.locator('.market-modal .modal-close').click();

  await page.goto(`${baseUrl}/portal?tab=automobiles`, { waitUntil: 'domcontentloaded' });
  const makesBeforeFilter = await page.locator('.automobile-master-trigger').count();
  await page.getByRole('button', { name: 'Sedan' }).click();
  const makesAfterFilter = await page.locator('.automobile-master-trigger').count();
  record('Automobiles control: Body-style filter', makesAfterFilter > 0 && makesAfterFilter < makesBeforeFilter, `make groups=${makesBeforeFilter}->${makesAfterFilter}`);
  await page.locator('#automobile-price-sort').selectOption('Price: Low to High');
  record('Automobiles control: Price sort', await page.locator('#automobile-price-sort').inputValue() === 'Price: Low to High', 'Low-to-high selected');
  await page.locator('.automobile-master-trigger').first().click();
  record('Automobiles control: Expand make', await page.locator('.automobile-variation-row').count() > 0, 'Vehicle configurations shown');
  await page.locator('.automobile-variation-actions .inventory-hint-button').first().click();
  record('Automobiles control: Details drawer', await page.getByRole('dialog').count() > 0, 'Details panel opened');
  await page.getByRole('button', { name: 'Close asset telemetry' }).click().catch(() => undefined);
  await page.getByRole('button', { name: 'Configure' }).first().click();
  record('Automobiles control: Configure dialog', await page.locator('.configure-order-modal').isVisible(), 'Configuration form opened');
  await page.locator('.configure-order-modal .modal-close').click();
  await page.getByRole('button', { name: 'Request', exact: true }).first().click();
  record('Automobiles control: Inquiry dialog', await page.locator('.market-modal').isVisible(), 'Request form opened');
  await page.locator('.market-modal .modal-close').click();

  await page.goto(`${baseUrl}/portal?tab=sourcing`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('combobox', { name: 'Asset Type' }).click();
  await page.getByRole('option', { name: 'Automobile' }).click();
  record('Sourcing control: Automobile field mapping', await page.getByLabel('VIN').count() > 0, 'VIN field shown');
  await page.getByRole('combobox', { name: 'Asset Type' }).click();
  await page.getByRole('option', { name: 'Fine Jewelry' }).click();
  record('Sourcing control: Jewelry field mapping', await page.getByLabel('Gemstone Type').count() > 0 && await page.getByLabel('Carat Weight / Setting').count() > 0, 'Gemstone fields shown');

  await page.goto(`${baseUrl}/portal?tab=account`, { waitUntil: 'domcontentloaded' });
  const profileName = page.locator('form.account-settings-form').first().locator('input').first();
  await profileName.fill('Temporary DGroup QA');
  await page.locator('form.account-settings-form').first().getByRole('button', { name: 'Save profile' }).click();
  await Promise.race([
    page.getByText('Profile updated.').waitFor({ timeout: 12000 }),
    page.locator('.auth-alert.alert-error').waitFor({ state: 'visible', timeout: 12000 }),
  ]).catch(() => undefined);
  const profileMessage = await page.locator('.auth-alert').allTextContents();
  const profileSaved = profileMessage.some((text) => text.includes('Profile updated.'));
  record('Account control: Save profile', profileSaved, profileMessage.join(' / ') || 'No profile result message');
  if (!profileSaved) throw new Error(`Account profile save failed: ${profileMessage.join(' / ') || 'No response visible'}`);
  await page.locator('input[type="checkbox"]').first().click();
  record('Account control: Interest preference', await page.locator('input[type="checkbox"]').first().isChecked(), 'Checkbox toggled');
  await page.locator('form.account-settings-form').nth(1).locator('input[autocomplete="new-password"]').first().fill('temporary-Password-9!');
  await page.locator('form.account-settings-form').nth(1).locator('input[autocomplete="new-password"]').nth(1).fill('different-Password-9!');
  await page.locator('form.account-settings-form').nth(1).getByRole('button', { name: 'Update password' }).click();
  record('Account control: Password validation', await page.getByText('Enter your current password before changing it.').isVisible(), 'Current-password guard shown');
  const activeMfaStatus = await page.getByText('Authenticator app protection is active.').isVisible().catch(() => false);
  if (activeMfaStatus) {
    record('Account control: MFA status display', true, 'AAL2 factor reported active after verified TOTP enrollment');
  } else {
    await page.getByRole('button', { name: 'Enable two-factor authentication' }).click();
    const mfaEnrolled = await page.locator('.account-settings-form img[alt="Authenticator setup code"]').isVisible().catch(() => false);
    record('Account control: Begin MFA enrollment', mfaEnrolled, mfaEnrolled ? 'Enrollment QR rendered' : 'Enrollment was not available or returned an error');
  }

  record('Portal runtime errors', pageErrors.length === 0, pageErrors.length ? pageErrors.join(' | ').slice(0, 400) : 'No uncaught errors or console errors');
  await page.goto(`${baseUrl}/portal?tab=vault`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Sign out' }).click();
  record('Temporary test account sign-out', true, 'Sign-out control completed');
} catch (error) {
  record('Portal verification run', false, String(error?.message || error).slice(0, 500));
} finally {
  await browser?.close().catch(() => undefined);
  if (testUserId && admin) {
    const { error } = await admin.auth.admin.deleteUser(testUserId);
    record('Temporary test account deleted', !error, error?.message || 'Account removed via Supabase Admin API');
  }
  vite?.kill('SIGTERM');
}

console.log(JSON.stringify({ results }, null, 2));
if (results.some((item) => item.status === 'FAIL')) process.exitCode = 1;
