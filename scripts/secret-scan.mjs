import { execFileSync } from 'node:child_process';

const diff = execFileSync('git', [
  'diff', '--cached', '--no-ext-diff', '--unified=0', '--',
  '.', ':(exclude)docs/**/*.md', ':(exclude)docs/**/*.txt', ':(exclude)docs/**/*.markdown',
], { encoding: 'utf8' });

const secretPatterns = [
  new RegExp(['service', 'role'].join('_'), 'i'),
  new RegExp(['SUPABASE', 'SERVICE'].join('_'), 'i'),
  new RegExp(`eyJ[A-Za-z0-9_-]{${20},}`),
  new RegExp(`sk-[A-Za-z0-9]{${20},}`),
];

const matches = diff.split('\n').filter((line) => line.startsWith('+') && !line.startsWith('+++') && secretPatterns.some((pattern) => pattern.test(line)));

if (matches.length) {
  console.error('[FAIL] staged secret scan: possible secret found outside documentation exclusions');
  matches.forEach((line) => console.error(line));
  process.exit(1);
}

console.log('[PASS] staged secret scan: no possible secrets outside documentation exclusions');
