import { createClient } from '@supabase/supabase-js';
import { randomBytes } from 'node:crypto';
import { chromium } from 'playwright';
import process from 'node:process';

const url = process.env.VITE_SUPABASE_URL;
const anonKey = process.env.VITE_SUPABASE_ANON_KEY;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:8123';
if (!url || !anonKey || !serviceRoleKey) throw new Error('VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY are required.');

const admin = createClient(url, serviceRoleKey, { auth: { persistSession: false } });
const runId = `${Date.now()}-${randomBytes(4).toString('hex')}`;
const results = [];
const record = (name, passed, proof) => { results.push({ name, status: passed ? 'PASS' : 'FAIL', proof }); console.log(`[${passed ? 'PASS' : 'FAIL'}] — ${name} — ${proof}`); };

async function main() {
  const password = `DGroup-Portal-${randomBytes(24).toString('base64url')}!9a`;
  const email = `qa-portal-${runId}@dgroup-qa.internal`;
  const created = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name: 'Portal QA Member', dgroup_qa_run: runId } });
  if (created.error) throw created.error;
  const userId = created.data.user.id;
  try {
    const client = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const signedIn = await client.auth.signInWithPassword({ email, password });
    if (signedIn.error) throw signedIn.error;
    const context = await chromium.launch({ headless: true });
    const browserContext = await context.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    await browserContext.addInitScript((session) => window.localStorage.setItem('dgroup-auth', JSON.stringify(session)), signedIn.data.session);
    const page = await browserContext.newPage();
    const consoleErrors = [];
    page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()); });
    await page.goto(`${baseUrl}/portal?tab=vault`, { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'outputs/portal-375-vault.png', fullPage: true });
    const tabs = [
      ['vault', 'Vault & Allocations'],
      ['timepieces', 'Timepiece & Fine Jewelry Stream'],
      ['automobiles', 'Automobile Realm'],
      ['pulses', 'Firm Pulses & Updates'],
      ['sourcing', 'Sourcing & Concierge Desk'],
      ['account', 'Account Settings & Profile'],
    ];
    for (const [tab, label] of tabs) {
      await page.goto(`${baseUrl}/portal?tab=${tab}`, { waitUntil: 'networkidle' });
      const visible = await page.locator('.command-center').isVisible().catch(() => false);
      const noModal = !(await page.locator('.auth-gateway-modal').isVisible().catch(() => false));
      const width = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, width: window.innerWidth }));
      const touchTargets = await page.locator('button, a, input, select, textarea').evaluateAll((nodes) => nodes.filter((node) => { const box = node.getBoundingClientRect(); return box.width >= 44 && box.height >= 44; }).length);
      record(`Tab nav: ${label}`, visible && noModal, `route=portal?tab=${tab}; modalAbsent=${noModal}`);
      record(`Mobile layout: ${label}`, width.scrollWidth <= width.width && touchTargets > 0, `viewport=${width.width}; scrollWidth=${width.scrollWidth}; touchTargets=${touchTargets}`);
      if (tab === 'account') await page.screenshot({ path: 'outputs/portal-375-account.png', fullPage: true });
      if (tab === 'pulses') await page.screenshot({ path: 'outputs/portal-375-pulses.png', fullPage: true });
    }

    await page.setViewportSize({ width: 430, height: 932 });
    for (const [tab, label] of tabs) {
      await page.goto(`${baseUrl}/portal?tab=${tab}`, { waitUntil: 'networkidle' });
      const width = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, width: window.innerWidth }));
      record(`Mobile 430 layout: ${label}`, width.scrollWidth <= width.width, `viewport=${width.width}; scrollWidth=${width.scrollWidth}`);
    }
    await page.setViewportSize({ width: 375, height: 812 });

    await page.goto(`${baseUrl}/portal?tab=vault`, { waitUntil: 'networkidle' });
    record('Vault empty state', await page.getByText('No active allocations yet').isVisible().catch(() => false), 'Fresh throwaway account shows explicit empty allocation state');
    record('Discovery Stream framing', await page.getByText('Budget-band recommendations').isVisible().catch(() => false), 'Curated discovery lane heading visible');
    record('Dashboard hierarchy', await page.locator('.command-overview').isVisible() && await page.locator('.command-lane--discovery').isVisible(), 'Overview and discovery lanes rendered');
    record('Dashboard console errors', consoleErrors.length === 0, JSON.stringify(consoleErrors));

    await page.goto(`${baseUrl}/market/timepieces`, { waitUntil: 'networkidle' });
    const firstCard = page.locator('.inventory-card').first();
    await firstCard.locator('.inventory-card-main').click();
    record('Timepiece detail view', await page.locator('.inventory-detail').isVisible().catch(() => false), 'Authenticated private detail rendered');
    const filter = page.getByRole('button', { name: 'Diamonds', exact: true }).first();
    if (await filter.count()) { await filter.click(); record('Timepiece category filter', await page.locator('.inventory-card').count() > 0, 'Diamonds filter returned inventory'); }
    const reserve = firstCard.getByRole('button', { name: /Reserve asset|In allocation cart|Join reserve review/ }).first();
    if (await reserve.count()) { await reserve.click(); record('Add timepiece to cart', await page.locator('.market-cart-drawer').isVisible().catch(() => false), 'Reserve action opened allocation cart'); }
    if (await page.locator('.market-cart-drawer').isVisible().catch(() => false)) {
      const before = await page.locator('.market-cart-item').count();
      await page.locator('.market-cart-item button').first().click();
      record('Remove item from cart', await page.locator('.market-cart-item').count() < before, `before=${before}`);
      await page.getByRole('button', { name: 'Close allocation cart' }).click().catch(() => undefined);
    }

    await page.goto(`${baseUrl}/portal?tab=automobiles`, { waitUntil: 'networkidle' });
    await page.locator('.automobile-master-trigger').first().click();
    record('Automobile detail view', await page.locator('.automobile-variation-row').count() > 0, 'Expanded live catalog variation rows');
    record('Automobile request CTA', await page.getByRole('button', { name: 'Request' }).first().isVisible().catch(() => false), 'Request control visible');

    await browserContext.close();
    await context.close();
  } finally {
    await admin.auth.admin.deleteUser(userId);
    console.log('CLEANUP | deleted=1');
  }
  if (results.some((result) => result.status === 'FAIL')) process.exitCode = 1;
}

await main();
console.log(JSON.stringify({ results }, null, 2));
