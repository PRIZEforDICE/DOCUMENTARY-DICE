import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

async function ensureDistBuilt() {
  if (fs.existsSync(indexHtmlPath)) {
    return;
  }
  console.log('dist/index.html not found — running Vite production build...');
  const { build } = await import('vite');
  await build({
    root: __dirname,
    logLevel: 'warn',
  });
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('Vite build completed but dist/index.html is still missing.');
  }
}

async function startServer() {
  await ensureDistBuilt();

  const app = express();
  app.disable('x-powered-by');

  app.get('/healthz', (_req, res) => {
    res.status(200).json({ ok: true });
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
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.sendFile(indexHtmlPath, (err) => {
      if (err) next(err);
    });
  });

  app.use((err, _req, res, _next) => {
    console.error('Request error:', err);
    if (!res.headersSent) {
      res.status(500).send('Internal Server Error');
    }
  });

  const rawPort = process.env.PORT;
  const isNumericPort = Boolean(rawPort && /^\d+$/.test(rawPort));
  const listenTarget = isNumericPort ? Number(rawPort) : rawPort || 3000;

  const onListening = () => {
    console.log(`Server listening on ${String(listenTarget)}`);
  };

  // Support both numeric TCP ports and Hostinger Phusion Passenger / LiteSpeed UNIX sockets
  if (typeof listenTarget === 'number') {
    app.listen(listenTarget, '0.0.0.0', onListening);
  } else {
    app.listen(listenTarget, onListening);
  }
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
