import { spawnSync } from 'node:child_process';

const commands = [
  ['npm', ['run', 'build']],
  ['npm', ['run', 'copy-guard']],
  ['npm', ['run', 'guard:legacy']],
  ['npm', ['run', 'ui-guard']],
  ['npm', ['run', 'readability']],
  ['npm', ['run', 'qa:v31']],
  ['npm', ['run', 'qa:blank']],
];
let failed = false;
for (const [command, args] of commands) {
  const result = spawnSync(command, args, { stdio: 'inherit', env: process.env });
  if (result.status !== 0) {
    failed = true;
    break;
  }
}
if (failed) process.exit(1);
