import { existsSync, rmSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const source = 'assets-source/motion';
const destination = 'public/video/supplied';
if (process.env.VERCEL_ENV === 'production') {
  if (existsSync(destination)) rmSync(destination, { recursive: true, force: true });
  for (const file of ['procession.mp4', 'procession.webm', 'knights.mp4', 'knights.webm', 'crusade.mp4', 'crusade.webm', 'battle.mp4', 'battle.webm']) {
    const path = join('public/video', file);
    if (existsSync(path)) rmSync(path, { force: true });
  }
  console.log('stage-supplied-clips: production build, supplied clips excluded');
} else if (existsSync(source)) {
  mkdirSync(destination, { recursive: true });
  for (const file of readdirSync('public/video')) {
    if (/^(procession|knights|crusade|battle)\.(mp4|webm)$/.test(file)) copyFileSync(join('public/video', file), join(destination, file));
  }
  console.log('stage-supplied-clips: preview/dev supplied clips staged');
}
