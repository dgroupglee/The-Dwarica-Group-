// prepare-scenes: turns the 17 Gemini pillar images into light, web-ready scene assets.
// Usage: node scripts/prepare-scenes.mjs [sourceDir=assets-source/scenes] [outDir=public/scenes]
// Needs:  npm i -D sharp
import sharp from 'sharp';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SRC = process.argv[2] || 'assets-source/scenes';
const OUT = process.argv[3] || 'public/scenes';
const P = 'Gemini_Generated_Image_';

// source file -> slug. "sheet" files are contact sheets cropped into frames.
const SCENES = [
  { f: `${P}ou7bafou7bafou7b-3.jpg`, slug: 'sky-pillar-tops' },
  { f: `${P}ou7bafou7bafou7b-2.jpg`, slug: 'temple-base-steps' },
  { f: `${P}ou7bafou7bafou7b.jpg`,   slug: 'colonnade-low-floor' },
  { f: `${P}bf2h4cbf2h4cbf2h.jpg`,   slug: 'journey-sheet', sheet: { cols: 3, rows: 2 } },
  { f: `${P}9swfu29swfu29swf-4.jpg`, slug: 'temple-frame-dusk' },
  { f: `${P}9swfu29swfu29swf-3.jpg`, slug: 'storm-colonnade-steps' },
  { f: `${P}9swfu29swfu29swf-2.jpg`, slug: 'moonlit-corridor', warm: true },
  { f: `${P}9swfu29swfu29swf.jpg`,   slug: 'single-pillar-figures', warm: true },
  { f: `${P}upj7hyupj7hyupj7-3.jpg`, slug: 'pillar-ring-dusk' },
  { f: `${P}upj7hyupj7hyupj7-2.jpg`, slug: 'fog-temple-corner' },
  { f: `${P}upj7hyupj7hyupj7.jpg`,   slug: 'pillar-base-closeup', warm: true },
  { f: `${P}358t4t358t4t358t-3.jpg`, slug: 'riders-in-fog' },
  { f: `${P}358t4t358t4t358t-2.jpg`, slug: 'guards-corridor' },
  { f: `${P}358t4t358t4t358t.jpg`,   slug: 'banner-fog-corridor' },
  { f: `${P}rxtqwarxtqwarxtq.jpg`,   slug: 'navy-corridor-dark' },
  { f: `${P}qnu1bvqnu1bvqnu1.jpg`,   slug: 'looking-up-dark' },
  { f: `${P}8ixfu48ixfu48ixf.jpg`,   slug: 'portal-sheet', sheet: { cols: 2, rows: 2 } },
];

// Find bright gutters between frames, return [start,end) segments of real content.
function segments(means, minLen) {
  const segs = []; let s = null;
  means.forEach((m, i) => {
    const content = m < 238;
    if (content && s === null) s = i;
    if ((!content || i === means.length - 1) && s !== null) {
      const e = content ? i + 1 : i;
      if (e - s >= minLen) segs.push([s, e]);
      s = null;
    }
  });
  return segs;
}

async function frameBoxes(file, cols, rows) {
  const { data, info } = await sharp(file).greyscale().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const colMean = Array.from({ length: W }, (_, x) => { let t = 0; for (let y = 0; y < H; y++) t += data[y * W + x]; return t / H; });
  const rowMean = Array.from({ length: H }, (_, y) => { let t = 0; for (let x = 0; x < W; x++) t += data[y * W + x]; return t / W; });
  const cs = segments(colMean, W / (cols * 3)), rs = segments(rowMean, H / (rows * 3));
  if (cs.length !== cols || rs.length !== rows) throw new Error(`${file}: found ${cs.length}x${rs.length} frames, expected ${cols}x${rows}`);
  const boxes = [];
  for (const [t, b] of rs) for (const [l, r] of cs) boxes.push({ left: l + 2, top: t + 2, width: r - l - 4, height: b - t - 4 });
  return boxes;
}

async function emit(input, slug, warm, manifest) {
  const base = typeof input === 'string' ? sharp(input) : sharp(input.buf);
  let img = base.clone();
  if (warm) {
    // Cool warm stone toward slate-navy so no tan or gold reads in the scene.
    const { width, height } = await img.metadata();
    const wash = await sharp({ create: { width, height, channels: 3, background: '#9db3d8' } }).png().toBuffer();
    img = img.modulate({ saturation: 0.55 }).composite([{ input: wash, blend: 'multiply' }]);
  }
  const { data, info } = await img.clone().greyscale().raw().toBuffer({ resolveWithObject: true });
  const A = [11, 18, 32], B = [27, 43, 71], C = [95, 123, 163];
  const mix = (p, q, t) => p.map((v, i) => Math.round(v + (q[i] - v) * t));
  const out = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0; i < data.length; i++) {
    const t = data[i] / 255;
    const [r, g, b] = t < 0.5 ? mix(A, B, t * 2) : mix(B, C, (t - 0.5) * 2);
    out[i * 3] = r; out[i * 3 + 1] = g; out[i * 3 + 2] = b;
  }
  img = sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } });
  const meta = await img.clone().metadata();
  const files = {};
  for (const [tag, w, q] of [['1600', 1600, 72], ['800', 800, 70]]) {
    const name = `${slug}-${tag}.webp`;
    await img.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: q }).toFile(join(OUT, name));
    files[tag] = name;
  }
  manifest.push({ slug, width: meta.width, height: meta.height, ...files });
  console.log('ok', slug);
}

mkdirSync(OUT, { recursive: true });
const manifest = [];
for (const s of SCENES) {
  const file = join(SRC, s.f);
  if (!existsSync(file)) { console.error('missing', file); process.exitCode = 1; continue; }
  if (s.sheet) {
    const boxes = await frameBoxes(file, s.sheet.cols, s.sheet.rows);
    for (let i = 0; i < boxes.length; i++) {
      const buf = await sharp(file).extract(boxes[i]).png().toBuffer();
      await emit({ buf }, `${s.slug.replace('-sheet', '')}-frame-${i + 1}`, false, manifest);
    }
  } else await emit(file, s.slug, !!s.warm, manifest);
}
writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`prepare-scenes: ${manifest.length} scenes written to ${OUT}`);

