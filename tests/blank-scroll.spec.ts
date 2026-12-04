import fs from 'node:fs';
import path from 'node:path';
import { inflateSync } from 'node:zlib';
import { chromium } from 'playwright';

const base = process.env.BASE_URL || 'http://127.0.0.1:5173';
const outputDir = path.resolve('qa-output/scroll');
const viewports = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
}

function decodePng(buffer) {
  let width;
  let height;
  let bitDepth;
  let colorType;
  const data = [];
  for (let offset = 8; offset < buffer.length;) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const chunk = buffer.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = chunk.readUInt32BE(0);
      height = chunk.readUInt32BE(4);
      bitDepth = chunk[8];
      colorType = chunk[9];
      if (chunk[12] !== 0) throw new Error('Interlaced PNG screenshots are not supported');
    }
    if (type === 'IDAT') data.push(chunk);
    offset += length + 12;
    if (type === 'IEND') break;
  }
  if (bitDepth !== 8 || ![2, 6].includes(colorType)) throw new Error(`Unsupported PNG format: depth=${bitDepth}, color=${colorType}`);
  const channels = colorType === 6 ? 4 : 3;
  const stride = width * channels;
  const compressed = inflateSync(Buffer.concat(data));
  const pixels = Buffer.alloc(height * stride);
  let sourceOffset = 0;
  for (let y = 0; y < height; y += 1) {
    const filter = compressed[sourceOffset++];
    const rowOffset = y * stride;
    for (let x = 0; x < stride; x += 1) {
      const value = compressed[sourceOffset++];
      const left = x >= channels ? pixels[rowOffset + x - channels] : 0;
      const up = y > 0 ? pixels[rowOffset - stride + x] : 0;
      const upperLeft = y > 0 && x >= channels ? pixels[rowOffset - stride + x - channels] : 0;
      const predictor = filter === 0 ? 0
        : filter === 1 ? left
          : filter === 2 ? up
            : filter === 3 ? Math.floor((left + up) / 2)
              : filter === 4 ? paeth(left, up, upperLeft)
                : (() => { throw new Error(`Unsupported PNG row filter: ${filter}`); })();
      pixels[rowOffset + x] = (value + predictor) & 255;
    }
  }
  return { width, height, channels, stride, pixels };
}

function colorFromCss(value) {
  const values = value.match(/[\d.]+/g)?.slice(0, 3).map(Number);
  if (!values || values.length !== 3) throw new Error(`Unable to parse page background color: ${value}`);
  return values;
}

function measureScreenshot(buffer, background) {
  const image = decodePng(buffer);
  let different = 0;
  let first = null;
  let flat = true;
  for (let offset = 0; offset < image.pixels.length; offset += image.channels) {
    const rgb = [image.pixels[offset], image.pixels[offset + 1], image.pixels[offset + 2]];
    if (first && (rgb[0] !== first[0] || rgb[1] !== first[1] || rgb[2] !== first[2])) flat = false;
    if (!first) first = rgb;
    if (rgb.some((value, index) => Math.abs(value - background[index]) > 12)) different += 1;
  }
  return { share: different / (image.width * image.height), flat };
}

fs.mkdirSync(outputDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
let failed = false;

for (const viewport of viewports) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  const pageInfo = await page.evaluate(() => {
    const bg = getComputedStyle(document.querySelector('.v3-public-home')).backgroundColor;
    const height = document.documentElement.scrollHeight;
    const sections = [...document.querySelectorAll('.opening, .v3-section, .v3-footer')].map((element) => {
      const rect = element.getBoundingClientRect();
      return { id: element.id || element.className.split(' ')[0], y: Math.round(rect.top + scrollY) };
    });
    return { bg, height, sections };
  });
  const background = colorFromCss(pageInfo.bg);
  const maxY = Math.max(0, pageInfo.height - viewport.height);
  const saveY = new Set([0, maxY]);
  for (let index = 1; index <= 10; index += 1) saveY.add(Math.round(maxY * index / 10));
  for (const section of pageInfo.sections) saveY.add(Math.min(maxY, Math.max(0, Math.round(section.y / 80) * 80)));
  const positions = new Set(saveY);
  for (let y = 0; y <= maxY; y += 80) positions.add(y);
  if (!positions.has(maxY)) positions.add(maxY);

  let lowStart = null;
  let lowCount = 0;
  const failures = [];
  for (const y of [...positions].sort((a, b) => a - b)) {
    await page.evaluate((position) => window.scrollTo(0, position), y);
    await page.waitForTimeout(150);
    const screenshot = await page.screenshot({ fullPage: false });
    const { share, flat } = measureScreenshot(screenshot, background);
    if (saveY.has(y)) {
      const name = `scroll-${viewport.width}-y${String(y).padStart(5, '0')}.png`;
      fs.writeFileSync(path.join(outputDir, name), screenshot);
    }
    if (flat) {
      failures.push({ start: y, end: y, reason: 'fully flat viewport' });
      lowStart = null;
      lowCount = 0;
    } else if (share < 0.006) {
      if (lowStart === null) lowStart = y;
      lowCount += 1;
      if (lowCount === 3) failures.push({ start: lowStart, end: y, reason: `below 0.6% non-background pixels (${(share * 100).toFixed(3)}%)` });
      else if (lowCount > 3) failures.at(-1).end = y;
    } else {
      lowStart = null;
      lowCount = 0;
    }
  }
  if (failures.length) failed = true;
  console.log(`[${failures.length ? 'FAIL' : 'PASS'}] blank-scroll ${viewport.width}px background=${pageInfo.bg}; failures=${JSON.stringify(failures)}`);
  console.log(`[INFO] saved ${saveY.size} viewport screenshots for ${viewport.width}px; section positions=${JSON.stringify(pageInfo.sections)}`);
  await context.close();
}

await browser.close();
if (failed) process.exit(1);
console.log(`[PASS] pixel-based blank-scroll detector; screenshots saved to ${outputDir}`);
