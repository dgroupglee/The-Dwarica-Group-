import { spawnSync } from 'node:child_process';
const result = spawnSync('npm', ['run', 'qa:blank'], { stdio: 'inherit', env: process.env });
process.exit(result.status ?? 1);
