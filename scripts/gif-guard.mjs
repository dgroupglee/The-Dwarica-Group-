import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const roots = ['public', 'dist'];
function walk(path, hits = []) { if (!existsSync(path)) return hits; const stat = statSync(path); if (stat.isFile()) { if (path.toLowerCase().endsWith('.gif')) hits.push(path); return hits; } for (const name of readdirSync(path)) walk(join(path, name), hits); return hits; }
const hits = roots.flatMap((root) => walk(root));
if (hits.length) { console.error(`[FAIL] GIF files found: ${hits.join(', ')}`); process.exit(1); }
console.log('[PASS] GIF/build check: no GIF files in public or dist');
