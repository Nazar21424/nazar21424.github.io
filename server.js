import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));
const publicFiles = [
    'app.js',
  'eras.js',
  'extras-data.js',
  'extras.js',
  'features.js',
  'media.js',
  'materials.js',
  'styles.css',
  'translate.js',
  'videos.js',
  'writers-data.js',
  'writers.js',
  'favicon.svg',
  'og-cover.png',
  'images/dorian-gray.jpg'
];

app.set('trust proxy', 1);
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
// Соцмережам потрібна повна адреса зображення прев'ю
function sendIndex(request, response) {
  const host = /^[a-z0-9.:-]+$/i.test(request.get('host') || '') ? request.get('host') : 'localhost';
  const origin = process.env.SITE_URL || `${request.protocol}://${host}`;
  response.type('html').send(indexHtml.replace('content="/og-cover.png"', `content="${origin}/og-cover.png"`));
}

app.use('/images', express.static(path.join(root, 'images')));

for (const file of publicFiles) {
  app.get(`/${file}`, (_request, response) => {
    response.sendFile(path.join(root, file));
  });
}

app.get(['/', '/index.html'], (_request, response) => {
  sendIndex(_request, response);
});

app.get('/healthz', (_request, response) => {
  response.json({ status: 'ok' });
});

app.get('/material/:slug', (_request, response) => {
  sendIndex(_request, response);
});

const pageRoutes = new Set(['dialog', 'paintings', 'writers', 'books', 'book-art', 'eras', 'gallery', 'quiz', 'about', 'sources']);
app.get('/:page', (request, response, next) => {
  if (!pageRoutes.has(request.params.page)) return next();
  sendIndex(request, response);
});

app.use((_request, response) => {
  response.status(404).type('text/plain').send('Not found');
});

const port = Number(process.env.PORT) || 5173;
app.listen(port, () => console.log(`http://localhost:${port}`));

