import { chromium } from 'playwright';
import fs from 'node:fs';

const base = process.env.BASE_URL || 'http://127.0.0.1:5173';
const browser = await chromium.launch({ headless: true });
let failed = false;
const failures = [];

for (let width = 320; width <= 430; width += 10) {
  const context = await browser.newContext({ viewport: { width, height: 844 } });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  const descriptor = await page.evaluate(() => {
    const el = [...document.querySelectorAll('.opening-lockup p')].find((node) => getComputedStyle(node).display !== 'none');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return { left: rect.left, right: rect.right, scrollWidth: el.scrollWidth, clientWidth: el.clientWidth, text: el.textContent };
  });
  if (!descriptor || descriptor.left < 16 || descriptor.right > width - 16 || descriptor.scrollWidth > descriptor.clientWidth) {
    failed = true;
    failures.push(`descriptor ${width}px left=${descriptor?.left} right=${descriptor?.right} scroll=${descriptor?.scrollWidth}/${descriptor?.clientWidth}`);
  }
  await context.close();
}

for (const viewport of [{ width: 360, height: 844 }, { width: 390, height: 844 }, { width: 430, height: 844 }, { width: 1440, height: 900 }]) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  const size = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth, openingHeight: document.querySelector('.opening')?.getBoundingClientRect().height }));
  if (size.scrollWidth > size.innerWidth) {
    failed = true;
    failures.push(`horizontal overflow ${viewport.width}px ${size.scrollWidth}/${size.innerWidth}`);
  }
  await page.screenshot({ path: `qa-output/v31-${viewport.width}-opening.png`, fullPage: false });
  const opening = await page.evaluate(async () => {
    const section = document.querySelector('.opening');
    if (!section) return { maxScale: 0 };
    const scrollable = section.getBoundingClientRect().height - innerHeight;
    let maxScale = 1;
    for (let i = 0; i <= 10; i++) {
      scrollTo(0, scrollable * i / 10);
      await new Promise((resolve) => setTimeout(resolve, 30));
      const elements = [...document.querySelectorAll('.opening [style], .opening svg')];
      for (const element of elements) {
        const transform = getComputedStyle(element).transform;
        if (!transform || transform === 'none') continue;
        const match = transform.match(/matrix(?:3d)?\(([^)]+)\)/);
        if (!match) continue;
        const values = match[1].split(',').map(Number);
        const scale = Math.sqrt(values[0] * values[0] + (values[1] || 0) * (values[1] || 0));
        if (Number.isFinite(scale)) maxScale = Math.max(maxScale, scale);
      }
    }
    return { maxScale };
  });
  if (opening.maxScale > 1.25) {
    failed = true;
    failures.push(`opening scale ${viewport.width}px ${opening.maxScale}`);
  }
  await page.goto(`${base}/market/timepieces`, { waitUntil: 'networkidle' });
  const trigger = page.locator('.market-cart-trigger');
  if (await trigger.count()) {
    await trigger.first().click();
    await page.waitForTimeout(700);
    const drawer = await page.evaluate(() => {
      const el = document.querySelector('.market-cart-drawer');
      if (!el) return null;
      const rect = el.getBoundingRect?.() || el.getBoundingClientRect();
      const offenders = [...el.querySelectorAll('*')].filter((node) => {
        const r = node.getBoundingClientRect();
        return r.right > innerWidth + 1 || r.left < -1;
      }).map((node) => `${node.tagName}.${node.className?.toString().slice(0,40)}:${Math.round(node.getBoundingClientRect().left)}-${Math.round(node.getBoundingClientRect().right)}`);
      return { width: rect.width, offenders };
    });
    if (drawer && (drawer.width > 420 || drawer.offenders.length)) {
      failed = true;
      failures.push(`drawer ${viewport.width}px width=${drawer.width} offenders=${drawer.offenders.join('|')}`);
    }
  }
  await context.close();
}

await browser.close();
fs.mkdirSync('qa-output', { recursive: true });
if (failed) {
  failures.forEach((failure) => console.error(`[FAIL] ${failure}`));
  process.exit(1);
}
console.log('[PASS] V3.1 descriptor and horizontal overflow QA');
