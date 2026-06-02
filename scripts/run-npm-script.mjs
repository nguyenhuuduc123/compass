import { spawn } from 'node:child_process';

const [script, ...args] = process.argv.slice(2);

if (!script) {
  console.error('Usage: node scripts/run-npm-script.mjs <script> [...args]');
  process.exit(1);
}

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const child = spawn(npm, ['run', script, ...args], {
  env: process.env,
  shell: process.platform === 'win32',
  stdio: 'inherit',
});

child.on('error', (error) => {
  console.error(error);
  process.exit(1);
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
