import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import sharp from 'sharp';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:5173';
const browser = await chromium.launch({ headless: true });

async function openHome(context, onConsole) {
  const page = await context.newPage();
  if (onConsole) page.on('console', onConsole);
  const response = await page.goto(baseURL, { waitUntil: 'domcontentloaded' });
  assert.equal(response?.status(), 200, `Homepage should return HTTP 200 at ${baseURL}`);
  await page.locator('#compounding-engine').waitFor();
  await page.locator('#compounding-engine').scrollIntoViewIfNeeded();
  return page;
}

try {
  const fallbackContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'no-preference',
  });
  await fallbackContext.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => 8 });
  });
  const fallbackErrors = [];
  const fallbackPage = await openHome(fallbackContext, (message) => {
    if (message.type() === 'error' && message.text().includes('Image sequence unavailable')) fallbackErrors.push(message.text());
  });
  await fallbackPage.waitForTimeout(300);
  assert.equal(await fallbackPage.locator('.compounding-sequence-image').count(), 0, 'Missing manifests should retain the code scene.');
  assert.ok(await fallbackPage.locator('.compounding-standard-layer').count(), 'The code scene should render its standards.');
  assert.deepEqual(fallbackErrors, [], 'An absent optional sequence should not log an application error.');
  await fallbackContext.close();

  const frameBytes = await sharp({
    create: { width: 1280, height: 720, channels: 3, background: { r: 12, g: 24, b: 42 } },
  }).webp().toBuffer();
  const requestedFrames = new Set();
  const sequenceContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'no-preference',
  });
  await sequenceContext.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => 8 });
  });
  await sequenceContext.route('**/sequences/legion/desktop/manifest.json', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ frameCount: 13, width: 1280, height: 720 }),
  }));
  await sequenceContext.route('**/sequences/legion/desktop/*.webp', (route) => {
    requestedFrames.add(route.request().url().split('/').at(-1));
    return route.fulfill({ status: 200, contentType: 'image/webp', body: frameBytes });
  });
  const sequencePage = await openHome(sequenceContext);
  await sequencePage.locator('.compounding-sequence-canvas.is-ready').waitFor();
  assert.equal(await sequencePage.locator('.compounding-sequence-image').count(), 1, 'A valid manifest should mount the image sequence.');
  for (let frame = 1; frame <= 12; frame += 1) {
    assert.ok(requestedFrames.has(`${String(frame).padStart(4, '0')}.webp`), `Initial preload should request frame ${frame}.`);
  }
  await sequencePage.evaluate(() => {
    const section = document.querySelector('#compounding-engine');
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + (section.offsetHeight - window.innerHeight) * 0.5);
  });
  await sequencePage.waitForFunction(() => {
    const canvas = document.querySelector('.compounding-sequence-canvas');
    return canvas && canvas.width > 0 && canvas.height > 0;
  });
  assert.ok(requestedFrames.has('0007.webp'), 'Progress near one half should request the corresponding frame.');
  await sequenceContext.close();

  const reducedContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  await reducedContext.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => 8 });
  });
  await reducedContext.route('**/sequences/legion/mobile/manifest.json', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ frameCount: 1, width: 720, height: 405 }),
  }));
  await reducedContext.route('**/sequences/legion/mobile/0001.webp', (route) => route.fulfill({
    status: 200,
    contentType: 'image/webp',
    body: frameBytes,
  }));
  const reducedPage = await openHome(reducedContext);
  await reducedPage.locator('.compounding-sequence-static').waitFor();
  assert.equal(await reducedPage.locator('.compounding-sequence-canvas').count(), 0, 'Reduced motion should not mount an animated canvas.');
  assert.equal(await reducedPage.locator('.compounding-static-steps li').count(), 4, 'Reduced motion should show every explanation step.');
  assert.notEqual(await reducedPage.locator('#compounding-engine').evaluate((element) => getComputedStyle(element).position), 'sticky');
  await reducedContext.close();

  console.log('PASS: missing-manifest fallback, first-12 preload, progress-to-frame mapping, and reduced-motion sequence.');
} finally {
  await browser.close();
}
