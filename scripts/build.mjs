import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const viteBin = path.resolve(rootDir, 'node_modules/vite/bin/vite.js');

const viteTempDir = path.resolve(rootDir, 'node_modules/.vite-temp');
fs.rmSync(viteTempDir, { recursive: true, force: true });

const child = spawn(process.execPath, [viteBin, 'build', ...process.argv.slice(2)], {
  cwd: rootDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    RAYON_NUM_THREADS: process.env.RAYON_NUM_THREADS || '1',
    UV_THREADPOOL_SIZE: process.env.UV_THREADPOOL_SIZE || '1',
  },
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});
