import { chromium, devices } from 'playwright';
import fs from 'node:fs/promises';
import process from 'node:process';

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:8123';
const results = [];

function record(name, status, proof) {
  results.push({ name, status, proof });
  console.log(`${status.toUpperCase()} | ${name} | ${proof}`);
}

async function publicChecks() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ ...devices['Pixel 5'], reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  const mobile = await page.evaluate(() => ({
    viewport: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    video: { readyState: document.querySelector('video')?.readyState, paused: document.querySelector('video')?.paused, muted: document.querySelector('video')?.muted, playsInline: document.querySelector('video')?.playsInline },
  }));
  record('Pixel 5 mobile landing page', mobile.scrollWidth <= mobile.viewport ? 'pass' : 'fail', JSON.stringify(mobile));

  const routes = ['/market', '/market/timepieces', '/market/automobiles', '/market/consign', '/lp-portal', '/portal'];
  for (const route of routes) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
    const check = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, viewport: window.innerWidth, buttons44: [...document.querySelectorAll('button, a')].filter((node) => { const box = node.getBoundingClientRect(); return box.width >= 44 && box.height >= 44; }).length }));
    record(`Mobile route ${route}`, check.scrollWidth <= check.viewport ? 'pass' : 'fail', JSON.stringify(check));
  }

  await page.goto(`${baseUrl}/market/timepieces`, { waitUntil: 'networkidle' });
  await page.locator('.market-cart-trigger').click();
  record('Mobile cart drawer', await page.locator('.market-cart-drawer').isVisible() ? 'pass' : 'fail', 'Allocation drawer opened at Pixel 5 emulation');

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  const tracePath = 'outputs/scroll-performance-trace.zip';
  await fs.mkdir('outputs', { recursive: true });
  await context.tracing.start({ screenshots: true, snapshots: true });
  const longTasks = [];
  await page.evaluate(() => window.scrollTo(0, document.querySelector('#strategies')?.offsetTop || 0));
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      const observer = new PerformanceObserver((list) => window.__dgroupLongTasks = [...(window.__dgroupLongTasks || []), ...list.getEntries().map((entry) => entry.duration)]);
      observer.observe({ type: 'longtask', buffered: true });
      let step = 0;
      const tick = () => { window.scrollBy(0, 140); step += 1; if (step < 22) requestAnimationFrame(tick); else { setTimeout(() => { observer.disconnect(); resolve(); }, 200); } };
      requestAnimationFrame(tick);
    });
  });
  longTasks.push(...(await page.evaluate(() => window.__dgroupLongTasks || [])));
  await context.tracing.stop({ path: tracePath });
  const maxLongTask = longTasks.length ? Math.max(...longTasks) : 0;
  record('Seven Strategies scroll trace', maxLongTask <= 50 ? 'pass' : 'fail', `trace=${tracePath}; maxLongTaskMs=${maxLongTask.toFixed(2)}; samples=${longTasks.length}`);
  await browser.close();
}

async function authenticatedChecks() {
  const email = process.env.QA_EMAIL;
  const password = process.env.QA_PASSWORD;
  if (!email || !password) {
    record('Six-tab hard refresh auth test', 'skip', 'Set QA_EMAIL and QA_PASSWORD to run against a test Supabase account');
    record('Sign-out storage cleanup', 'skip', 'Set QA_EMAIL and QA_PASSWORD to run against a test Supabase account');
    return;
  }
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${baseUrl}/portal`);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: /sign in/i }).last().click();
  await page.waitForTimeout(1800);
  const tabs = ['vault', 'timepieces', 'automobiles', 'pulses', 'sourcing', 'account'];
  let passed = true;
  for (const tab of tabs) {
    await page.goto(`${baseUrl}/portal?tab=${tab}`);
    await page.reload({ waitUntil: 'networkidle' });
    passed = passed && !(await page.locator('.auth-gateway-modal').isVisible().catch(() => false));
  }
  record('Six-tab hard refresh auth test', passed ? 'pass' : 'fail', `tabs=${tabs.length}; modalAbsent=${passed}`);
  await page.getByRole('button', { name: /sign out/i }).click();
  await page.waitForTimeout(500);
  const storage = await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage) }));
  const stale = [...storage.local, ...storage.session].some((key) => /dgroup-auth|supabase|auth-token/i.test(key));
  record('Sign-out storage cleanup', stale ? 'fail' : 'pass', JSON.stringify(storage));
  await browser.close();
}

await publicChecks();
await authenticatedChecks();
console.log(JSON.stringify({ results }, null, 2));
if (results.some((result) => result.status === 'fail')) process.exitCode = 1;
