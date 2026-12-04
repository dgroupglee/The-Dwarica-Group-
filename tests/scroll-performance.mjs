import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { chromium, devices } from 'playwright';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:5173';
const outputDir = path.resolve('qa-output/traces');
fs.mkdirSync(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const profiles = [
  { name: 'desktop-1440', viewport: { width: 1440, height: 900 }, throttle: 1 },
  { name: 'pixel5-4x', viewport: devices['Pixel 5'].viewport, deviceScaleFactor: devices['Pixel 5'].deviceScaleFactor, isMobile: true, hasTouch: true, throttle: 4 },
];
let failed = false;

for (const profile of profiles) {
  const context = await browser.newContext({
    viewport: profile.viewport,
    deviceScaleFactor: profile.deviceScaleFactor || 1,
    isMobile: profile.isMobile || false,
    hasTouch: profile.hasTouch || false,
  });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  if (profile.throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: profile.throttle });
  await page.addInitScript(() => {
    window.__longTasks = [];
    if ('PerformanceObserver' in window && PerformanceObserver.supportedEntryTypes.includes('longtask')) {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.__longTasks.push({ startTime: entry.startTime, duration: entry.duration });
      }).observe({ type: 'longtask', buffered: true });
    }
  });
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);
  await page.evaluate(() => { window.__longTasks.length = 0; });
  await context.tracing.start({ screenshots: true, snapshots: true, sources: false });
  const maxY = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const step = profile.isMobile ? 280 : 360;
  for (let y = 0; y <= maxY; y += step) {
    await page.evaluate((position) => window.scrollTo(0, position), y);
    await page.waitForTimeout(100);
  }
  await page.evaluate((position) => window.scrollTo(0, position), maxY);
  await page.waitForTimeout(500);
  const longTasks = await page.evaluate(() => window.__longTasks.filter((task) => task.duration > 50));
  const tracePath = path.join(outputDir, `scroll-${profile.name}.zip`);
  await context.tracing.stop({ path: tracePath });
  const passed = longTasks.length === 0;
  if (!passed) failed = true;
  console.log(`[${passed ? 'PASS' : 'FAIL'}] ${profile.name} scroll trace: ${longTasks.length} long tasks over 50ms; trace=${tracePath}; tasks=${JSON.stringify(longTasks)}`);
  await context.close();
}

await browser.close();
assert.equal(failed, false, 'Scroll trace must have zero long tasks over 50ms');
