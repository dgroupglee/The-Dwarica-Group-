import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
const roots = ['src', 'public', 'index.html', 'tailwind.config.js', 'tailwind.config.cjs', 'tailwind.config.ts'];
const extensions = new Set(['.css', '.scss', '.js', '.jsx', '.ts', '.tsx', '.html', '.svg', '.json', '.cjs', '.mjs']);
const skip = new Set(['node_modules', 'dist', 'qa-output', 'docs', 'tests', '.git', 'outputs', 'work']);
const files = [];
function walk(path) { if (!existsSync(path)) return; const stat = statSync(path); if (stat.isFile()) { files.push(path); return; } for (const name of readdirSync(path)) if (!skip.has(name)) walk(join(path, name)); }
roots.forEach(walk);
const findings = [];
const legacyName = /(^|[-_.])(gold|golden|leaf|blackgold|old-logo|legacy-logo)([-_.]|$)/i;
const color = /#(?:000(?:000)?|d4af37|c9a227|f0b323)|\b(?:bg|text|border|fill|stroke)-(?:black|amber|yellow|gold)(?!\/\d+)|(?:background|color|border|fill|stroke)\s*:\s*(?:black|gold|amber|yellow)/i;
for (const file of files) { if (legacyName.test(file.split('/').pop())) findings.push(`${file}: legacy asset filename`); if (!extensions.has(extname(file)) || file.endsWith('legacy-guard.mjs')) continue; readFileSync(file, 'utf8').split('\n').forEach((line, index) => { if (/legacy-guard-allow:/.test(line)) return; if (color.test(line) && !/rgba?\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0?\.?[0-9]/i.test(line)) findings.push(`${file}:${index + 1}: legacy color or token`); }); }
if (findings.length) { console.error(findings.join('\n')); process.exit(1); }
console.log(`legacy-guard: clean (${files.length} files)`);
