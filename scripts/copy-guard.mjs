import fs from 'node:fs';
import path from 'node:path';

const roots = ['src', 'public', '.'];
const allowedFiles = new Set(['index.html']);
const banned = [
  /\bAUM(?![-_])/i,
  /\bcapital under management\b/i,
  /\bmonopoly\b/i,
  /\bseller financing\b/i,
  /\bcreative financing\b/i,
  /\bzero down\b/i,
  /\bOPM\b/i,
  /\bother people's money\b/i,
  /\bin stock\b/i,
  /\bauthorized dealer\b/i,
  /\bauthorized retailer\b/i,
  /\bRIA\b/i,
  /\bregistered investment advisor\b/i,
  /\bfiduciary\b/i,
  /\bwealth management\b/i,
  /\bMelville\b/i,
  /\bApex\b/i,
  /\bGlee\b/i,
  /\bwholesaling\b/i,
  /\bcapital partners\b/i,
  /\bguaranteed\b/i,
  /\bRequest Allocation\b/i,
  /\bBlackstone\b/i,
  /\bBlackRock\b/i,
  /\bKKR\b/i,
  /\bCitadel\b/i,
  /\bJane Street\b/i,
  /\bPershing\b/i,
  /\bAckman\b/i,
  /\bSchwarzman\b/i,
  /\breal assets\b/i,
  /\bOperating Managers?\b/i,
  /\bGeneral Manager\b/i,
  /\bperformance pay\b/i,
  /\bcommission-driven\b/i,
  /\bpassive result\b/i,
];

const marketingWarnings = [
  /\bunlock\b/i,
  /\belevate\b/i,
  /\brevolutionize\b/i,
  /\bseamless\b/i,
  /\bcutting[- ]edge\b/i,
  /\bnext[- ]level\b/i,
  /\bgame[- ]changing\b/i,
  /\bworld[- ]class\b/i,
  /\bstate[- ]of[- ]the[- ]art\b/i,
  /\bempower\b/i,
  /\bjourney\b/i,
  /\blandscape\b/i,
  /\btapestry\b/i,
  /\bdelve\b/i,
  /\bsynergy\b/i,
  /\bleverage\b/i,
];

const textExtensions = new Set(['.js', '.jsx', '.ts', '.tsx', '.css', '.html', '.json', '.xml', '.txt', '.svg', '.md']);
const scanRoots = [
  { root: 'src', recurse: true },
  { root: 'public', recurse: true },
  { root: 'index.html', recurse: false },
];

const matches = [];
const warnings = [];
function scanFile(file) {
  if (!textExtensions.has(path.extname(file).toLowerCase()) && file !== 'index.html') return;
  if (file.includes('/docs/') || file.includes('/tests/') || file.includes('/node_modules/') || file.includes('/scripts/')) return;
  if (file.includes('/src/portal/') || file.includes('src/portal/') || file.includes('/src/dashboard/') || file.includes('src/dashboard/') || file.includes('src/pages/AdminPage.jsx') || file.includes('src/pages/LPPortalPage.jsx')) return;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    if (/copy-guard-allow:\s*\S/.test(line)) return;
    banned.forEach((pattern) => {
      if (pattern.test(line)) matches.push({ file, line: index + 1, text: line.trim() });
    });
    marketingWarnings.forEach((pattern) => {
      if (pattern.test(line)) warnings.push({ file, line: index + 1, text: line.trim(), term: pattern.source });
    });
  });
}
function walk(entry) {
  const stat = fs.statSync(entry);
  if (stat.isDirectory()) {
    for (const name of fs.readdirSync(entry)) {
      if (name === 'node_modules' || name === 'dist' || name === 'docs' || name === 'tests') continue;
      walk(path.join(entry, name));
    }
  } else {
    scanFile(entry);
  }
}

for (const item of scanRoots) {
  if (fs.existsSync(item.root)) walk(item.root);
}

if (matches.length) {
  for (const match of matches) console.error(`${match.file}:${match.line}: ${match.text}`);
  process.exit(1);
}
for (const warning of warnings) {
  console.warn(`[WARN] ${warning.file}:${warning.line}: review marketing wording (${warning.term}): ${warning.text}`);
}
console.log('[PASS] copy guard: zero banned matches');
