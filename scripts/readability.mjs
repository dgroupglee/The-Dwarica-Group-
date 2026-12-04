import { chromium } from 'playwright';

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:5173';
const publicRoutes = [
  '/',
  '/market',
  '/market/timepieces',
  '/market/automobiles',
  '/market/consign',
  '/privacy',
  '/terms',
  '/disclosures',
];

function syllables(word) {
  const value = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!value) return 0;
  let count = (value.match(/[aeiouy]+/g) || []).length;
  if (value.endsWith('e') && !/(le|ye)$/.test(value)) count -= 1;
  return Math.max(1, count);
}

function grade(text) {
  const sentences = Math.max(1, (text.match(/[.!?]+/g) || []).length);
  const words = text.match(/\b[a-zA-Z]+\b/g) || [];
  if (!words.length) return 0;
  const syllableCount = words.reduce((sum, word) => sum + syllables(word), 0);
  return 0.39 * (words.length / sentences) + 11.8 * (syllableCount / words.length) - 15.59;
}

const browser = await chromium.launch({ headless: true });
const failures = [];
let scoredParagraphs = 0;
let shortFragments = 0;

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  for (const route of publicRoutes) {
    const url = new URL(route, baseUrl);
    const response = await page.goto(url.href, { waitUntil: 'domcontentloaded' });
    if (!response?.ok()) throw new Error(`Readability scan could not load ${url}: HTTP ${response?.status() ?? 'no response'}`);
    const paragraphs = await page.locator('p').allTextContents();
    for (const paragraph of paragraphs) {
      const text = paragraph.replace(/\s+/g, ' ').trim();
      if (!text) continue;
      if (text.split(/\s+/).length < 8) {
        shortFragments += 1;
        continue;
      }
      scoredParagraphs += 1;
      const score = grade(text);
      if (score > 9) failures.push({ route, score, text });
    }
  }
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(`[FAIL] readability: ${failures.length} rendered paragraphs exceed grade 9`);
  failures.forEach(({ route, score, text }) => {
    console.error(`${route}: grade ${score.toFixed(1)} - ${text}`);
  });
  process.exitCode = 1;
} else {
  console.log(`[PASS] readability: ${scoredParagraphs} prose paragraphs on ${publicRoutes.length} public routes are grade 9 or lower; ${shortFragments} short fragments are not scored`);
}
