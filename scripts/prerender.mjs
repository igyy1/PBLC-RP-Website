/** Writes one HTML file per page, so every address works when opened or refreshed directly. */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
const { render, paths, siteUrl } = await import('../.ssr/entry-server.js');

const template = await readFile('dist/index.html', 'utf8');
async function page(route, file) {
  const { html, head } = await render(route);
  const out = template
    .replace('<!--head-->', () => head)
    .replace('<div id="root"><!--app--></div>', () => `<div id="root" data-route="${route}">${html}</div>`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, out);
}
await Promise.all([
  ...paths.map((p) => page(p, p === '/' ? 'dist/index.html' : `dist${p}/index.html`)),
  page('/404', 'dist/404.html'),
]);
const robots = ['User-agent: *', 'Allow: /'];
if (siteUrl) {
  const urls = paths.map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join('\n');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  robots.push(`Sitemap: ${siteUrl}/sitemap.xml`);
}
await writeFile('dist/robots.txt', robots.join('\n') + '\n');
await rm('.ssr', { recursive: true, force: true });
console.log(`Prerendered ${paths.length + 1} pages`);
