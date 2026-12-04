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

app.get('*', (_req, res, next) => {
  if (fs.existsSync(indexHtmlPath)) {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.sendFile(indexHtmlPath, (err) => {
      if (err) next(err);
    });
    return;
  }

  void triggerFallbackBuildIfMissing();
  res
    .status(200)
    .type('text/plain; charset=utf-8')
    .send(
      buildErrorMessage
        ? `Build pending or failed: ${buildErrorMessage}. Please run "npm run build" (Node 20+ recommended) and restart the app.`
        : 'Application is preparing production assets. Please refresh in a few seconds.'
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
