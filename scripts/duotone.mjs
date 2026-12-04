import { access, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const [inputArgument, outputArgument] = process.argv.slice(2);
const inputPath = inputArgument ? path.resolve(inputArgument) : '';
const outputPath = outputArgument ? path.resolve(outputArgument) : '';
const navy = [11, 18, 32];
const steel = [105, 145, 190];

async function main() {
  if (!inputPath || !outputPath || path.extname(outputPath).toLowerCase() !== '.webp') {
    throw new Error('Usage: node scripts/duotone.mjs <input-image> <output.webp>');
  }

  try {
    await access(outputPath);
    throw new Error(`Output already exists: ${outputPath}`);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }

  const { data: grayscale, info } = await sharp(inputPath)
    .rotate()
    .flatten({ background: '#0b1220' })
    .resize({ width: 1200, height: 1600, fit: 'inside', withoutEnlargement: true })
    .greyscale()
    .normalize()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const rgb = Buffer.alloc(info.width * info.height * 3);

  for (let pixel = 0; pixel < info.width * info.height; pixel += 1) {
    const intensity = grayscale[pixel * info.channels] / 255;
    for (let channel = 0; channel < 3; channel += 1) {
      rgb[pixel * 3 + channel] = Math.round(navy[channel] + (steel[channel] - navy[channel]) * intensity);
    }
  }

  await mkdir(path.dirname(outputPath), { recursive: true });
  await sharp(rgb, { raw: { width: info.width, height: info.height, channels: 3 } })
    .webp({ quality: 82, effort: 5 })
    .toFile(outputPath);
  console.log(`Created ${outputPath} (${info.width}x${info.height}). Verify the source license and add it to docs/credits.md.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
