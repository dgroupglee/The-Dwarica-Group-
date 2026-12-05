import { existsSync, readdirSync } from 'node:fs';
const forbidden = ['.gif'];
const files = existsSync('public') ? readdirSync('public', { recursive: true }) : [];
const hits = files.filter((file) => forbidden.some((ext) => file.toLowerCase().endsWith(ext)));
if (hits.length) { console.error(`[FAIL] image guard: ${hits.join(', ')}`); process.exit(1); }
console.log('[PASS] image guard: approved image formats only');
