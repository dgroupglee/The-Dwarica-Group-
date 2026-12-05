// public-claims-guard: fails if public homepage copy contains dollar amounts, return promises,
// or banned terms. Marketplace, portal, and admin files are excluded (they legitimately show prices).
// Deliberate exception on a line: add the comment claims-guard-allow: reason
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = process.env.GUARD_ROOT || 'src';
const INCLUDE = /(Home|Hero|Opening|Pillar|Pitch|Deck|Strateg|Principle|Exit|Advis|Risk|Disclos|Legacy|Story|About|Operat|Compound|Closing|Lp|Equity|Glossary)/i;
const EXCLUDE = /(Market|Timepiece|Automobile|Consign|Cart|Portal|Dashboard|Admin|Auth|Login|Escrow|Realm|catalog)/i;
const EXT = new Set(['.jsx', '.tsx', '.js', '.ts', '.html', '.md', '.json']);
const SKIP = new Set(['node_modules', 'dist', '.git', 'qa-output']);

const RULES = [
  [/\$\s?\d|\b\d[\d,.]*\s?(?:million|billion|thousand|[kKmMbB])\s?(?:dollars|usd)\b|\busd\s?\d/i, 'dollar amount on a public page'],
  [/\bguarantee[sd]?\b|\brisk[- ]free\b|\bno risk\b|\bassured returns?\b/i, 'return or safety promise'],
  [/\b\d+(?:\.\d+)?\s?%\s?(?:return|irr|yield|roi)\b|\b(?:irr|roi)\s+of\b/i, 'specific return claim'],
  [/\bAUM\b|\bassets under management\b/i, 'banned term: AUM'],
  [/\bmonopoly\b/i, 'banned term: monopoly'],
  [/seller[- ]financ|creative financ|zero down|\bOPM\b/i, 'banned financing phrase'],
  [/\bin stock\b|authorized dealer/i, 'banned inventory phrase'],
  [/\bRIA\b|registered investment advis/i, 'banned term: RIA'],
  [/\bMelville\b|\bApex\b/i, 'banned location or name'],
  [/\bcapital partners?\b/i, 'banned phrase: capital partners'],
];

function walk(path, out = []) {
  if (!existsSync(path)) return out;
  if (statSync(path).isFile()) { out.push(path); return out; }
  for (const name of readdirSync(path)) if (!SKIP.has(name)) walk(join(path, name), out);
  return out;
}

const problems = [];
for (const file of walk(ROOT)) {
  const base = file.split('/').pop();
  if (!EXT.has(extname(file)) || !INCLUDE.test(base) || EXCLUDE.test(base)) continue;
  readFileSync(file, 'utf8').split('\n').forEach((line, index) => {
    if (line.includes('claims-guard-allow')) return;
    for (const [pattern, message] of RULES) if (pattern.test(line)) problems.push(`${file}:${index + 1}: ${message}`);
  });
}
if (problems.length) {
  console.error(problems.join('\n') + `\n\npublic-claims-guard: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log('public-claims-guard: clean');
