import { createRequire } from 'node:module';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const baseURL = process.env.BASE_URL || 'http://127.0.0.1:5173';
const routes = [
  '/',
  '/market',
  '/market/timepieces',
  '/market/automobiles',
  '/market/consign',
  '/auth/login',
  '/auth/register',
  '/privacy',
  '/terms',
  '/disclosures',
  '/house-view',
  '/typography-preview',
  '/lp-portal',
];
const viewports = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
];

const browser = await chromium.launch({ headless: true });
let failed = false;

for (const viewport of viewports) {
  const context = await browser.newContext({ viewport });
  for (const route of routes) {
    const page = await context.newPage();
    await page.goto(`${baseURL}${route}`, { waitUntil: 'networkidle' });
    await page.addScriptTag({ path: axePath });
    const result = await page.evaluate(async () => {
      const { violations } = await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      });
      return {
        title: document.title,
        h1Count: document.querySelectorAll('h1').length,
        violations: violations.map(({ id, impact, description, nodes }) => ({
          id,
          impact,
          description,
          targets: nodes.map((node) => node.target),
        })),
      };
    });
    const serious = result.violations.filter(({ impact }) => impact === 'serious' || impact === 'critical');
    const contrast = result.violations.filter(({ id }) => id === 'color-contrast');
    if (serious.length || contrast.length || result.h1Count !== 1) failed = true;
    console.log(`[${serious.length || contrast.length || result.h1Count !== 1 ? 'FAIL' : 'PASS'}] axe ${route} ${viewport.width}px h1=${result.h1Count} serious/critical=${serious.length} contrast=${contrast.length} violations=${JSON.stringify(result.violations)}`);
    await page.close();
  }
  await context.close();
}

await browser.close();
if (failed) process.exit(1);
console.log('[PASS] axe-core public-route accessibility scan');
