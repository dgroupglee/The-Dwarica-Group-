// progress-check: prints open checklist rows and exits 1 while any remain.
// Only rows listed in EXTERNAL_OK may be blocked, and only with "BLOCKED-EXTERNAL: reason".
// Anything else marked BLOCKED still counts as OPEN. Visible build work can never be blocked.
import { readFileSync, existsSync } from 'node:fs';
const EXTERNAL_OK = new Set(['B2', 'G1', 'S1']); // needs Dion's push, a licensed clip, or scene images
const file = process.argv[2] || 'BUILD_CHECKLIST.md';
if (!existsSync(file)) { console.error(`progress-check: ${file} not found`); process.exit(2); }
const rows = readFileSync(file, 'utf8').split('\n').filter((line) => /^- \[[ xX]\]/.test(line));
const idOf = (line) => (line.match(/^- \[[ xX]\]\s+([A-Z]\d+)/) || [])[1];
const done = rows.filter((line) => /^- \[[xX]\]/.test(line));
const unchecked = rows.filter((line) => /^- \[ \]/.test(line));
const blockedOk = unchecked.filter((line) => /BLOCKED-EXTERNAL:/.test(line) && EXTERNAL_OK.has(idOf(line)));
const open = unchecked.filter((line) => !blockedOk.includes(line));
const misuse = open.filter((line) => /BLOCKED/.test(line));
console.log(`progress-check: ${done.length}/${rows.length} done, ${blockedOk.length} externally blocked, ${open.length} open`);
blockedOk.forEach((line) => console.log(`  EXTERNAL ${line.slice(6)}`));
misuse.forEach((line) => console.log(`  REJECTED BLOCK (buildable work) ${line.slice(6)}`));
open.filter((line) => !misuse.includes(line)).forEach((line) => console.log(`  OPEN     ${line.slice(6)}`));
process.exit(open.length ? 1 : 0);
