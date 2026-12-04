import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

let buildAttempted = false;
let buildErrorMessage = null;

async function triggerFallbackBuildIfMissing() {
  if (fs.existsSync(indexHtmlPath) || buildAttempted) {
    return;
  }
  buildAttempted = true;
  console.warn(
    '[server] dist/index.html not found at startup. Attempting non-blocking Vite build...'
  );
  try {
    const { build } = await import('vite');
    await build({
      root: __dirname,
      logLevel: 'warn',
    });
    buildErrorMessage = null;
    console.log('[server] Vite fallback build finished successfully.');
  } catch (err) {
    buildErrorMessage = err instanceof Error ? err.message : String(err);
    console.error('[server] Vite fallback build failed:', buildErrorMessage);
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
    buildError: buildErrorMessage,
  });
});

app.use(
  express.static(distDir, {
    etag: true,
    lastModified: true,
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      } else if (
        /\.(js|css|jpg|jpeg|png|webp|svg|woff2|ico)$/i.test(filePath)
      ) {
        res.setHeader('Cache-Control', 'public, max-age=31536000');
      }
    },
  })
);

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
        ? `<!doctype html><html lang="th"><head><meta charset="utf-8"><title>Build Error</title></head><body style="font-family:sans-serif;padding:2rem;"><h1>Build pending or failed</h1><p>${buildErrorMessage.replace(/[<>&"]/g, '')}</p><p>Please run <code>npm run build</code> (Node 20+ recommended) and restart the app.</p></body></html>`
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
