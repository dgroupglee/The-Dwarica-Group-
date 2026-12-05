import { readFileSync, existsSync } from 'node:fs';
const file = process.argv[2] || 'BUILD_CHECKLIST.md';
if (!existsSync(file)) { console.error(`progress-check: ${file} not found`); process.exit(2); }
const rows = readFileSync(file, 'utf8').split('\n').filter((line) => /^- \[[ xX]\]/.test(line));
const done = rows.filter((line) => /^- \[[xX]\]/.test(line));
const open = rows.filter((line) => /^- \[ \]/.test(line) && !/BLOCKED:/.test(line));
const blocked = rows.filter((line) => /^- \[ \]/.test(line) && /BLOCKED:/.test(line));
console.log(`progress-check: ${done.length}/${rows.length} done, ${blocked.length} blocked, ${open.length} open`);
blocked.forEach((line) => console.log(`  BLOCKED ${line.slice(6)}`));
open.forEach((line) => console.log(`  OPEN    ${line.slice(6)}`));
process.exit(open.length ? 1 : 0);
