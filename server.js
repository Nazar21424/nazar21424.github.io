import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));

app.set('trust proxy', 1);

const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

function sendIndex(request, response) {
  const host = /^[a-z0-9.:-]+$/i.test(request.get('host') || '')
    ? request.get('host')
    : 'localhost';
  const origin = process.env.SITE_URL || `${request.protocol}://${host}`;
  response
    .type('html')
    .send(indexHtml.replace('content="/og-cover.png"', `content="${origin}/og-cover.png"`));
}

// Роздача всіх статичних файлів (CSS, JS, шрифти, зображення, іконки) з кореня
app.use(
  express.static(root, {
    index: false,
    extensions: ['html'],
  })
);

app.get(['/', '/index.html'], (request, response) => {
  sendIndex(request, response);
});

app.get('/healthz', (_request, response) => {
  response.json({ status: 'ok' });
});

app.get('/material/:slug', (request, response) => {
  sendIndex(request, response);
});

const pageRoutes = new Set([
  'dialog',
  'paintings',
  'writers',
  'books',
  'book-art',
  'eras',
  'gallery',
  'quiz',
  'about',
  'sources',
]);

app.get('/:page', (request, response, next) => {
  if (!pageRoutes.has(request.params.page)) return next();
  sendIndex(request, response);
});

app.use((_request, response) => {
  response.status(404).type('text/plain').send('Not found');
});

export default app;

if (!process.env.VERCEL) {
  const port = Number(process.env.PORT) || 5173;
  app.listen(port, () => console.log(`http://localhost:${port}`));
}
