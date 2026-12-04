import 'dotenv/config';
import { spawn } from 'node:child_process';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, 'dist');
const publicDir = path.resolve(__dirname, 'public');
const indexHtmlPath = path.join(distDir, 'index.html');
const fallbackBuildScript = path.resolve(__dirname, 'scripts/fallback-build.mjs');
const buildLockPath = path.resolve(__dirname, '.vite-fallback-build.lock');

let buildAttempted = false;
let buildErrorMessage = null;

function isProcessAlive(pid) {
  if (!pid || Number.isNaN(pid)) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function tryAcquireBuildLock() {
  try {
    const fd = fs.openSync(buildLockPath, 'wx');
    fs.writeFileSync(fd, String(process.pid));
    fs.closeSync(fd);
    return true;
  } catch (err) {
    if (err && err.code === 'EEXIST') {
      try {
        const rawPid = fs.readFileSync(buildLockPath, 'utf8').trim();
        const stat = fs.statSync(buildLockPath);
        const ageMs = Date.now() - stat.mtimeMs;
        if (!isProcessAlive(Number(rawPid)) || ageMs > 180000) {
          fs.rmSync(buildLockPath, { force: true });
          const fd = fs.openSync(buildLockPath, 'wx');
          fs.writeFileSync(fd, String(process.pid));
          fs.closeSync(fd);
          return true;
        }
      } catch {
        // Another worker holds or just released the lock
      }
      return false;
    }
    throw err;
  }
}

function releaseBuildLock() {
  try {
    if (fs.existsSync(buildLockPath)) {
      const ownerPid = fs.readFileSync(buildLockPath, 'utf8').trim();
      if (!ownerPid || ownerPid === String(process.pid)) {
        fs.rmSync(buildLockPath, { force: true });
      }
    }
  } catch {
    // Ignore cleanup errors
  }
}

function runFallbackBuildProcess(stagingDir) {
  return new Promise((resolve, reject) => {
    let stderrChunks = '';
    const child = spawn(process.execPath, [fallbackBuildScript, stagingDir], {
      cwd: __dirname,
      env: {
        ...process.env,
        RAYON_NUM_THREADS: '1',
        UV_THREADPOOL_SIZE: '1',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });

    child.stdout?.on('data', (chunk) => {
      process.stdout.write(chunk);
    });
    child.stderr?.on('data', (chunk) => {
      const text = chunk.toString();
      stderrChunks += text;
      process.stderr.write(chunk);
    });

    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(
          new Error(
            stderrChunks.trim() || `Fallback build exited with code ${code}`
          )
        );
      }
    });
  });
}

async function waitForExistingBuild() {
  const deadline = Date.now() + 120000;
  while (Date.now() < deadline) {
    if (fs.existsSync(indexHtmlPath)) {
      buildErrorMessage = null;
      return true;
    }
    if (!fs.existsSync(buildLockPath)) {
      break;
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  return fs.existsSync(indexHtmlPath);
}

async function triggerFallbackBuildIfMissing() {
  if (fs.existsSync(indexHtmlPath) || buildAttempted) {
    return;
  }
  buildAttempted = true;

  const acquired = tryAcquireBuildLock();
  if (!acquired) {
    console.log(
      '[server] Another process is building dist/. Waiting for completion...'
    );
    const ready = await waitForExistingBuild();
    if (ready) {
      console.log('[server] dist/ ready from sibling build.');
      return;
    }
    // Retry lock if sibling failed
    if (!tryAcquireBuildLock()) {
      return;
    }
  }

  const stagingDir = path.resolve(__dirname, `.dist-staging-${process.pid}`);
  console.warn(
    '[server] dist/index.html not found at startup. Running isolated Vite fallback build...'
  );

  try {
    await runFallbackBuildProcess(stagingDir);
    const stagedIndex = path.join(stagingDir, 'index.html');
    if (!fs.existsSync(stagedIndex)) {
      throw new Error('Fallback build completed without producing index.html');
    }

    fs.rmSync(distDir, { recursive: true, force: true });
    try {
      fs.renameSync(stagingDir, distDir);
    } catch {
      fs.cpSync(stagingDir, distDir, { recursive: true, force: true });
      fs.rmSync(stagingDir, { recursive: true, force: true });
    }

    buildErrorMessage = null;
    console.log('[server] Vite fallback build finished successfully.');
  } catch (err) {
    buildErrorMessage = err instanceof Error ? err.message : String(err);
    console.error('[server] Vite fallback build failed:', err);
    fs.rmSync(stagingDir, { recursive: true, force: true });
  } finally {
    releaseBuildLock();
  }
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

// Health check registered first before static files / catch-all
app.get('/health', (_req, res) => {
  res.status(200).send('OK');
});

app.get('/healthz', (_req, res) => {
  res.status(200).json({
    ok: true,
    distReady: fs.existsSync(indexHtmlPath),
    publicReady: fs.existsSync(publicDir),
    buildError: buildErrorMessage,
  });
});

const staticOptions = {
  etag: true,
  lastModified: true,
  setHeaders(res, filePath) {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    } else if (/\.(js|css|jpg|jpeg|png|webp|svg|woff2|ico)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000');
    }
  },
};

app.use(express.static(distDir, staticOptions));
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir, staticOptions));
}

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    next();
    return;
  }

  if (fs.existsSync(indexHtmlPath)) {
    if (req.path.startsWith('/assets/')) {
      res.status(404).type('text/plain; charset=utf-8').send('Asset not found');
      return;
    }
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.sendFile(indexHtmlPath, (err) => {
      if (err) next(err);
    });
    return;
  }

  void triggerFallbackBuildIfMissing();
  res
    .status(200)
    .type('text/html; charset=utf-8')
    .send(
      buildErrorMessage
        ? `<!doctype html><html lang="th"><head><meta charset="utf-8"><title>Build Error</title></head><body style="font-family:sans-serif;padding:2rem;"><h1>Build pending or failed</h1><pre style="white-space:pre-wrap;background:#f5f5f5;padding:1rem;border:1px solid #ddd;">${buildErrorMessage.replace(/[<>&"]/g, '')}</pre><p>Please run <code>npm run build</code> (Node 20+ recommended) and restart the app.</p></body></html>`
        : '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta http-equiv="refresh" content="3"><title>Preparing Application...</title></head><body style="font-family:sans-serif;padding:2rem;background:#EFE8D8;color:#1C1915;"><p>Application is preparing production assets. Refreshing automatically...</p></body></html>'
    );
});

app.use((err, _req, res, _next) => {
  console.error('[server] Request error:', err);
  if (!res.headersSent) {
    res.status(500).send('Internal Server Error');
  }
});

process.on('unhandledRejection', (reason) => {
  console.error('[server] Unhandled rejection:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('[server] Uncaught exception:', err);
});

const rawPort = process.env.PORT || 3000;
const isNumericPort = /^\d+$/.test(String(rawPort));
const PORT = isNumericPort ? Number(rawPort) : rawPort;

const onListening = () => {
  console.log(
    `Server running on port ${PORT} (Node ${process.version}, distReady=${fs.existsSync(indexHtmlPath)})`
  );
};

// Open HTTP port immediately before any background work
if (typeof PORT === 'number') {
  app.listen(PORT, '0.0.0.0', onListening);
} else {
  app.listen(PORT, onListening);
}

// Kick off non-blocking fallback build only if dist/ wasn't prebuilt
if (!fs.existsSync(indexHtmlPath)) {
  void triggerFallbackBuildIfMissing();
}
