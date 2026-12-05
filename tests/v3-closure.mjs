import { chromium } from 'playwright';
import fs from 'node:fs';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:8123';
const banned = /\b(AUM|capital under management|monopoly|seller financing|creative financing|zero down|OPM|other people's money|in stock|authorized dealer|authorized retailer|RIA|registered investment advisor|fiduciary|wealth management|Melville|Apex|Glee|wholesaling|capital partners|guaranteed|Request Allocation|Blackstone|BlackRock|KKR|Citadel|Jane Street|Pershing|Ackman|Schwarzman)\b/i;
const routes = ['/', '/market', '/privacy', '/terms', '/disclosures'];
const browser = await chromium.launch({ headless: true });
let failed = false;

for (const viewport of [
  { width: 360, height: 800 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
]) {
  const context = await browser.newContext({ viewport });
  for (const route of routes) {
    const page = await context.newPage();
    await page.goto(`${baseURL}${route}`, { waitUntil: 'networkidle' });
    if (route === '/') {
      for (const button of await page.locator('.strategy-row button').all()) await button.click();
      await page.locator('.front-nav__toggle').click().catch(() => {});
    }
    const data = await page.evaluate(() => {
      const text = document.body.innerText;
      const attrs = [...document.querySelectorAll('*')].flatMap((el) => [
        el.getAttribute('title'),
        el.getAttribute('aria-label'),
        el.getAttribute('alt'),
      ]).filter(Boolean).join(' ');
      const meta = [...document.querySelectorAll('meta')].map((el) => el.getAttribute('content') || '').join(' ');
      const title = document.title;
      return { text: `${text} ${attrs} ${meta} ${title}`, scrollWidth: document.documentElement.scrollWidth, innerWidth };
    });
    if (banned.test(data.text)) {
      console.error(`[FAIL] banned text: ${route} ${viewport.width}px`);
      failed = true;
    }
    if (data.scrollWidth > data.innerWidth + 1) {
      console.error(`[FAIL] horizontal overflow: ${route} ${viewport.width}px (${data.scrollWidth}/${data.innerWidth})`);
      failed = true;
    }
    await page.close();
  }
  await context.close();
}

await browser.close();
if (failed) process.exit(1);
console.log('[PASS] V3 rendered text, public routes, accordions, and horizontal overflow');
