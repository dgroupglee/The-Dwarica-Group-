import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { basename, join } from 'node:path';

const input = process.argv[2];
const name = process.argv[3] || basename(input || '', '.gif').replace(/\.[^.]+$/, '');
if (!input || !existsSync(input)) { console.error('Usage: node scripts/prepare-video.mjs <assets-source/clip> [slot-name]'); process.exit(2); }
mkdirSync('public/video', { recursive: true });
const filter = 'scale=trunc(iw/2)*2:trunc(ih/2)*2,eq=saturation=0.35:brightness=-0.08,colorbalance=bs=0.25';
for (const [extension, args] of [['mp4', ['-c:v', 'libx264', '-profile:v', 'main', '-crf', '28']], ['webm', ['-c:v', 'libvpx-vp9', '-crf', '38', '-b:v', '0']]]) {
  execFileSync('ffmpeg', ['-y', '-stream_loop', '-1', '-i', input, '-t', '8', '-an', '-vf', filter, ...args, '-pix_fmt', 'yuv420p', join('public/video', `${name}.${extension}`)], { stdio: 'inherit' });
}
console.log(`prepared ${name}: public/video/${name}.mp4, public/video/${name}.webm`);
