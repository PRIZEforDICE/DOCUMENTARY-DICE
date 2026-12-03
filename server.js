import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const distDir = path.resolve(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');
const port = Number(process.env.PORT) || 3000;

if (!fs.existsSync(indexHtmlPath)) {
  console.error(
    'Missing dist/index.html. Run "npm run build" before starting the server.'
  );
  process.exit(1);
}

app.disable('x-powered-by');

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

app.get('*', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.sendFile(indexHtmlPath);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${port}`);
});
