import { chromium } from 'playwright';

const base = process.env.BASE_URL || 'http://127.0.0.1:5173';

async function visibleContent(page) {
  return page.evaluate(() => {
    const vh = innerHeight;
    const candidates = [...document.querySelectorAll('h1,h2,h3,p,span,i,svg')];
    let visible = 0;
    for (const element of candidates) {
      const style = getComputedStyle(element);
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) < 0.1) continue;
      const rect = element.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < vh && rect.width > 2 && rect.height > 2) visible++;
    }
    return visible;
  });
}

const browser = await chromium.launch({ headless: true });
let failed = false;
for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  let consecutive = 0;
  for (let y = 0; y <= height; y += 80) {
    await page.evaluate((nextY) => scrollTo(0, nextY), y);
    await page.waitForTimeout(150);
    const visible = await visibleContent(page);
    if (visible < 1) consecutive += 1;
    else consecutive = 0;
    if (consecutive > 2) {
      console.error(`[FAIL] likely blank viewport at ${viewport.width}px around y=${y}`);
      failed = true;
      break;
    }
  }
}
await browser.close();
if (failed) process.exit(1);
console.log('[PASS] blank-scroll DOM visibility detector');
