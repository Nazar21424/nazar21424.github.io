// Завантажує всі фото сайту в папку images/. Запуск: npm run images
import fs from 'node:fs';
import vm from 'node:vm';

const app = fs.readFileSync('app.js', 'utf8');
const box = { localStorage: { getItem: () => null } };
const DATA = vm.runInNewContext(fs.readFileSync('media.js', 'utf8') + '\n' + app.slice(0, app.indexOf('updateFavoriteCount();\nconst NA')) + '\n;DATA', box);
const headers = { 'User-Agent': 'MizhRiadkamy/2.0 (educational site)' };
const types = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };
const local = {}, credits = [], failed = [];

for (const [index, item] of DATA.entries()) {
  if (item.imageUrl?.startsWith('/')) continue;
  try {
    let url = item.imageUrl;
    if (!url && item.wiki) {
      const page = await (await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${item.wiki}`, { headers })).json();
      url = page.thumbnail?.source;
    }
    if (!url) throw new Error('немає посилання на фото');
    const response = await fetch(url, { headers });
    const type = types[response.headers.get('content-type')?.split(';')[0]];
    if (!response.ok || !type) throw new Error(`відповідь ${response.status}`);
    const path = `/images/photo-${index}.${type}`;
    fs.writeFileSync('.' + path, Buffer.from(await response.arrayBuffer()));
    local[item.title] = path;
    if (item.imageUrl) local[item.imageUrl] = path;
    credits.push(`${path} — ${item.title} — ${item.imageSourceUrl || item.sourceUrl || url}`);
  } catch (error) {
    failed.push(`${item.title}: ${error.message}`);
  }
  await new Promise(done => setTimeout(done, 1000));
}
fs.writeFileSync('images/local.js', `window.LOCAL_IMAGES = ${JSON.stringify(local, null, 1)};\n`);
fs.writeFileSync('images/sources.txt', credits.join('\n'));
console.log(`Завантажено: ${credits.length}. Не вдалося: ${failed.length}`);
failed.forEach(line => console.log(' - ' + line));
