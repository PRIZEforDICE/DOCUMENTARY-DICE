import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const stagingDir = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.resolve(rootDir, `.dist-staging-${process.pid}`);

fs.rmSync(stagingDir, { recursive: true, force: true });

await build({
  root: rootDir,
  configFile: false,
  logLevel: 'warn',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': rootDir,
    },
  },
  build: {
    outDir: stagingDir,
    emptyOutDir: true,
    copyPublicDir: false,
  },
});
