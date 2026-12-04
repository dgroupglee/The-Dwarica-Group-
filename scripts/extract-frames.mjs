import { spawnSync } from 'node:child_process';
import { access, mkdir, mkdtemp, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpegPath from 'ffmpeg-static';
import sharp from 'sharp';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(scriptDirectory, '..');
const inputPath = process.argv[2] ? path.resolve(process.argv[2]) : '';
const outputRoot = path.join(repositoryRoot, 'public/sequences/legion');
const variants = [
  { name: 'desktop', width: 1280, fps: 24, frameLimit: 120, byteLimit: 6 * 1024 * 1024 },
  { name: 'mobile', width: 720, fps: 12, frameLimit: 60, byteLimit: 3 * 1024 * 1024 },
];

async function pathExists(target) {
  try {
    await access(target);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

function extractVariant(input, stagingDirectory, variant) {
  const outputPattern = path.join(stagingDirectory, '%04d.webp');
  const result = spawnSync(ffmpegPath, [
    '-hide_banner',
    '-loglevel', 'error',
    '-i', input,
    '-vf', `fps=${variant.fps},scale=${variant.width}:-2:flags=lanczos`,
    '-an',
    '-sn',
    '-dn',
    '-c:v', 'libwebp',
    '-quality', '78',
    '-compression_level', '6',
    '-preset', 'picture',
    '-fps_mode', 'passthrough',
    '-start_number', '1',
    '-frames:v', String(variant.frameLimit + 1),
    outputPattern,
  ], { encoding: 'utf8' });

  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`ffmpeg failed for ${variant.name}: ${result.stderr || `exit code ${result.status}`}`);
  }
}

async function inspectVariant(stagingDirectory, variant) {
  const frameNames = (await readdir(stagingDirectory))
    .filter((name) => /^\d{4}\.webp$/.test(name))
    .sort();
  if (frameNames.length === 0) throw new Error(`No ${variant.name} frames were extracted.`);
  if (frameNames.length > variant.frameLimit) {
    throw new Error(`${variant.name} sequence has ${frameNames.length} frames; limit is ${variant.frameLimit}.`);
  }

  let totalBytes = 0;
  for (const name of frameNames) {
    totalBytes += (await stat(path.join(stagingDirectory, name))).size;
  }
  if (totalBytes > variant.byteLimit) {
    throw new Error(`${variant.name} sequence is ${totalBytes} bytes; limit is ${variant.byteLimit}.`);
  }

  const metadata = await sharp(path.join(stagingDirectory, frameNames[0])).metadata();
  if (metadata.width !== variant.width || !metadata.height) {
    throw new Error(`${variant.name} frames must be ${variant.width}px wide.`);
  }

  await writeFile(
    path.join(stagingDirectory, 'manifest.json'),
    `${JSON.stringify({ frameCount: frameNames.length, width: metadata.width, height: metadata.height }, null, 2)}\n`,
  );
  return { frameCount: frameNames.length, totalBytes };
}

async function main() {
  if (!inputPath || path.extname(inputPath).toLowerCase() !== '.mp4') {
    throw new Error('Usage: node scripts/extract-frames.mjs <input.mp4>');
  }
  if (!ffmpegPath) throw new Error('ffmpeg-static does not provide a binary for this platform.');
  if (!(await pathExists(inputPath))) throw new Error(`Input file does not exist: ${inputPath}`);

  await mkdir(outputRoot, { recursive: true });
  for (const variant of variants) {
    if (await pathExists(path.join(outputRoot, variant.name))) {
      throw new Error(`Output already exists: ${path.join(outputRoot, variant.name)}. Move it before extracting new frames.`);
    }
  }

  const stagingDirectory = await mkdtemp(path.join(outputRoot, '.extract-'));
  try {
    const results = [];
    for (const variant of variants) {
      const variantDirectory = path.join(stagingDirectory, variant.name);
      await mkdir(variantDirectory);
      extractVariant(inputPath, variantDirectory, variant);
      results.push({ variant, ...(await inspectVariant(variantDirectory, variant)) });
    }

    for (const { variant } of results) {
      await rename(path.join(stagingDirectory, variant.name), path.join(outputRoot, variant.name));
    }
    for (const { variant, frameCount, totalBytes } of results) {
      console.log(`${variant.name}: ${frameCount} frames, ${totalBytes} bytes`);
    }
  } finally {
    await rm(stagingDirectory, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
