import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:5173';
const outputDir = path.resolve('qa-output/opening');
const viewports = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
];
const screenshotProgress = new Set([0, 0.15, 0.3, 0.5, 0.7, 0.9, 1]);
const progressValues = Array.from({ length: 21 }, (_, index) => index / 20);

fs.mkdirSync(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });

for (const viewport of viewports) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  const opening = await page.evaluate(() => {
    const wrapper = document.querySelector('.opening');
    const stage = wrapper?.querySelector('.opening-stage');
    const ancestors = [];
    for (let ancestor = stage?.parentElement; ancestor; ancestor = ancestor.parentElement) {
      const style = getComputedStyle(ancestor);
      ancestors.push({ tag: ancestor.tagName, className: ancestor.className?.toString(), overflowX: style.overflowX, overflowY: style.overflowY });
    }
    return {
      wrapperHeight: wrapper?.getBoundingClientRect().height,
      stagePosition: stage ? getComputedStyle(stage).position : null,
      stageOverflowX: stage ? getComputedStyle(stage).overflowX : null,
      stageOverflowY: stage ? getComputedStyle(stage).overflowY : null,
      viewportHeight: innerHeight,
      static: wrapper?.classList.contains('opening--static') ?? false,
      ancestors,
      oldLayerCount: document.querySelectorAll('.opening-atom, .opening-far, .opening-near, .opening-arrival-label').length,
    };
  });
  const expectedMultiplier = viewport.width < 768 ? 1.8 : 2.2;
  assert.equal(opening.static, false, `${viewport.width}px must use the scroll opening`);
  assert.equal(opening.stagePosition, 'sticky');
  assert.equal(opening.stageOverflowX, 'clip');
  assert.equal(opening.stageOverflowY, 'clip');
  assert.equal(opening.oldLayerCount, 0, 'V3.1 atom and line layers must be removed');
  assert.ok(Math.abs(opening.wrapperHeight - opening.viewportHeight * expectedMultiplier) < 2,
    `${viewport.width}px wrapper is ${opening.wrapperHeight}px; expected ${opening.viewportHeight * expectedMultiplier}px`);
  const trappedAncestors = opening.ancestors.filter(({ overflowX, overflowY }) => (
    !['visible', 'clip'].includes(overflowX) || !['visible', 'clip'].includes(overflowY)
  ));
  assert.deepEqual(trappedAncestors, [], `Sticky stage has overflow ancestors: ${JSON.stringify(trappedAncestors)}`);

  const metrics = [];
  const markScales = [];
  for (const progress of progressValues) {
    await page.evaluate((value) => {
      const wrapper = document.querySelector('.opening');
      const start = wrapper.getBoundingClientRect().top + scrollY;
      const maxScroll = wrapper.offsetHeight - innerHeight;
      window.scrollTo({ top: start + maxScroll * value, behavior: 'instant' });
    }, progress);
    await page.waitForTimeout(100);
    const sample = await page.evaluate((value) => {
      const elements = [...document.querySelectorAll('[data-opening-animated]')];
      const animated = elements.map((element) => {
        const transform = getComputedStyle(element).transform;
        const matrix = transform === 'none' ? new DOMMatrixReadOnly() : new DOMMatrixReadOnly(transform);
        const rect = element.getBoundingClientRect();
        return {
          name: element.getAttribute('data-opening-animated'),
          scale: Math.hypot(matrix.a, matrix.b),
          width: rect.width,
          height: rect.height,
          display: getComputedStyle(element).display,
          opacity: Number(getComputedStyle(element).opacity),
          rule: element.hasAttribute('data-rule'),
        };
      });
      const mark = document.querySelector('[data-opening-animated="mark"]');
      const headerMark = document.querySelector('[data-opening-header-mark]');
      const markRect = mark?.getBoundingClientRect();
      const headerRect = headerMark?.getBoundingClientRect();
      const wrapper = document.querySelector('.opening');
      const start = wrapper.getBoundingClientRect().top + scrollY;
      const maxScroll = wrapper.offsetHeight - innerHeight;
      return {
        progress: value,
        actualProgress: (scrollY - start) / maxScroll,
        animated,
        markScale: animated.find(({ name }) => name === 'mark')?.scale ?? Number.NaN,
        markRect: markRect ? { x: markRect.x, y: markRect.y, width: markRect.width, height: markRect.height } : null,
        headerRect: headerRect ? { x: headerRect.x, y: headerRect.y, width: headerRect.width, height: headerRect.height } : null,
        headlineOpacity: [...document.querySelectorAll('.opening-headline span')]
          .map((element) => Number(getComputedStyle(element).opacity)),
        mottoOpacity: Number(getComputedStyle(document.querySelector('.opening-motto')).opacity),
      };
    }, progress);
    metrics.push(sample);
    assert.ok(Math.abs(sample.actualProgress - progress) <= 0.005,
      `${viewport.width}px requested p=${progress}; actual p=${sample.actualProgress}`);
    for (const element of sample.animated) {
      if (element.display === 'none') continue;
      assert.ok(element.scale <= 1.02 + 1e-4, `${element.name} scales to ${element.scale} at p=${progress}`);
      if (!element.rule) {
        assert.ok(element.width >= 3 && element.height >= 3,
          `${element.name} is thinner than 3px at p=${progress}: ${element.width}x${element.height}`);
      }
    }
    if (progress >= 0.1 && progress <= 0.4) markScales.push(sample.markScale);
    if (progress >= 0.88) {
      assert.ok(sample.headlineOpacity.every((opacity) => opacity >= 0.9), `Headline is not settled at p=${progress}`);
      assert.ok(sample.mottoOpacity >= 0.9, `Motto is not settled at p=${progress}`);
    }
    if (Math.abs(progress - 0.4) < 1e-6) {
      assert.ok(sample.markRect && sample.headerRect, 'Both handoff marks must exist');
      const edges = [
        Math.abs(sample.markRect.x - sample.headerRect.x),
        Math.abs(sample.markRect.y - sample.headerRect.y),
        Math.abs(sample.markRect.x + sample.markRect.width - sample.headerRect.x - sample.headerRect.width),
        Math.abs(sample.markRect.y + sample.markRect.height - sample.headerRect.y - sample.headerRect.height),
      ];
      assert.ok(Math.max(...edges) <= 4, `Mark handoff differs by more than 4px: ${JSON.stringify(edges)}`);
    }
    if (screenshotProgress.has(progress)) {
      const name = `opening-v32-${viewport.width}x${viewport.height}-p${progress.toFixed(2)}.png`;
      await page.screenshot({ path: path.join(outputDir, name), fullPage: false });
    }
  }

  for (let index = 1; index < markScales.length; index += 1) {
    assert.ok(markScales[index] <= markScales[index - 1] + 1e-4,
      `DG mark scale increased from ${markScales[index - 1]} to ${markScales[index]}`);
  }
  console.log(`[PASS] V3.2 transforms ${viewport.width}x${viewport.height}: ${JSON.stringify(metrics)}`);
  console.log(`[PASS] DG mark non-increasing p=.10-.40: ${JSON.stringify(markScales)}`);
  console.log(`[PASS] handoff at p=.40 within 4px: ${JSON.stringify(metrics.find(({ progress }) => progress === 0.4)?.markRect)}`);
  await context.close();
}

for (const variant of ['reduced-motion', 'low-power']) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  if (variant === 'reduced-motion') await page.emulateMedia({ reducedMotion: 'reduce' });
  else await page.addInitScript(() => Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => 4 }));
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  const result = await page.evaluate(() => {
    const opening = document.querySelector('.opening');
    const stage = opening?.querySelector('.opening-stage');
    const visible = (element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0 && rect.width > 0 && rect.height > 0;
    };
    return {
      isStatic: opening?.classList.contains('opening--static') ?? false,
      stagePosition: stage ? getComputedStyle(stage).position : null,
      h1Visible: visible(opening.querySelector('h1')),
      headlineVisible: visible(opening.querySelector('.opening-static-headline')),
      mottoVisible: visible(opening.querySelector('.opening-motto')),
      columnsVisible: visible(opening.querySelector('.opening-colonnade')),
      allChapterCopyPresent: [...document.querySelectorAll('.chapter-static')].length >= 13,
    };
  });
  const passed = result.isStatic && result.stagePosition !== 'sticky' && result.h1Visible
    && result.headlineVisible && result.mottoVisible && result.columnsVisible && result.allChapterCopyPresent;
  assert.ok(passed, `${variant} variant failed: ${JSON.stringify(result)}`);
  console.log(`[PASS] ${variant}: ${JSON.stringify(result)}`);
  await context.close();
}

await browser.close();
console.log(`[PASS] V3.2 opening screenshots saved to ${outputDir}`);
