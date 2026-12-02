import fs from 'node:fs';
import path from 'node:path';

const roots = [
  'src/components/MarketplaceCartDrawer.jsx',
  'src/market',
  'src/v3-home.css',
];
const forbidden = [/text-overflow\s*:\s*ellipsis/i, /line-clamp|WebkitLineClamp/i];
const matches = [];

function scan(file) {
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) return;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    forbidden.forEach((pattern) => {
      if (pattern.test(line)) matches.push(`${file}:${index + 1}: ${line.trim()}`);
    });
  });
}
function walk(entry) {
  if (!fs.existsSync(entry)) return;
  const stat = fs.statSync(entry);
  if (stat.isDirectory()) fs.readdirSync(entry).forEach((name) => walk(path.join(entry, name)));
  else scan(entry);
}
roots.forEach(walk);
if (matches.length) {
  console.error(matches.join('\n'));
  process.exit(1);
}
console.log('[PASS] UI guard: no ellipsis or line-clamp in marketplace surfaces');
