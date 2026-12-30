/**
 * Checks the built site in dist/: internal links and anchors, image files, alt text,
 * headings, duplicate ids, metadata, and that every external link still answers.
 * Usage: npm run build && npm run check   (add -- --internal or -- --external to run one half)
 */
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const files = (await readdir('dist', { recursive: true })).filter((f) => f.endsWith('.html')).map((f) => f.replaceAll('\\', '/'));
const pages = new Map(await Promise.all(files.map(async (f) => ['/' + f.replace(/\/?index\.html$/, ''), await readFile(path.join('dist', f), 'utf8')])));
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1].replaceAll('&amp;', '&'));
const ids = new Map([...pages].map(([p, h]) => [p, all(h, /\sid="([^"]+)"/g)]));
const problems = [], external = new Set();

const only = process.argv[2];
if (pages.size < 2) { console.error('dist/ is not prerendered. Run npm run build first.'); process.exit(1); }
for (const [page, html] of pages) {
  for (const href of all(html, /<a\b[^>]*?\shref="(https?:[^"]+)"/g)) external.add(href);
  if (only === '--external') continue;
  const report = (m) => problems.push(`${page}: ${m}`);
  for (const href of all(html, /<a\b[^>]*?\shref="([^"]+)"/g)) {
    if (/^https?:/.test(href)) continue;
    const [to, hash] = href.split('#');
    const target = to || page;
    if (!pages.has(target)) report(`broken link ${href}`);
    else if (hash && !ids.get(target).includes(hash)) report(`missing anchor ${href}`);
  }
  const assets = [...all(html, /<(?:img|script|video)\b[^>]*?\ssrc="([^"]+)"/g), ...all(html, /<link\b[^>]*?\shref="(\/[^"]+)"/g),
    ...all(html, /\ssrcSet="([^"]+)"/gi).flatMap((s) => s.split(', ').map((x) => x.split(' ')[0]))];
  for (const a of assets) if (!existsSync(path.join('dist', a))) report(`missing file ${a}`);
  for (const img of html.match(/<img\b[^>]*>/g) ?? []) if (!/\salt="/.test(img)) report(`image without alt: ${img.slice(0, 80)}`);
  const h1 = html.match(/<h1\b/g)?.length ?? 0;
  if (h1 !== 1) report(`${h1} h1 elements`);
  const levels = all(html.split('<main')[1].split('</main>')[0], /<h([1-6])\b/g).map(Number);
  levels.forEach((l, i) => { if (i && l > levels[i - 1] + 1) report(`heading jumps from h${levels[i - 1]} to h${l}`); });
  const dupes = ids.get(page).filter((x, i, a) => a.indexOf(x) !== i);
  if (dupes.length) report(`duplicate ids ${dupes}`);
  if (!/<title>[^<]+<\/title>/.test(html) || !/name="description" content="[^"]+"/.test(html)) report('missing title or description');
}

if (only !== '--external') {
  const css = (await Promise.all((await readdir('dist/assets')).filter((f) => f.endsWith('.css')).map((f) => readFile(path.join('dist/assets', f), 'utf8')))).join('');
  const defined = new Set([...css.matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1]));
  const words = new Set('none both forwards backwards linear ease ease-in ease-out ease-in-out infinite alternate reverse normal paused running auto inherit initial'.split(' '));
  for (const [, value] of css.matchAll(/[{;]animation(?:-name)?:([^;}]+)/g)) for (const word of value.replace(/[\w-]+\([^()]*(?:\([^()]*\)[^()]*)*\)/g, ' ').replace('!important', '').split(/[\s,]+/)) {
    if (/^[a-z][\w-]*$/i.test(word) && !words.has(word) && !defined.has(word)) problems.push(`styles: animation "${word}" is used but not defined`);
  }
}

if (only !== '--internal') {
  await Promise.all([...external].map(async (url) => {
    const invite = url.match(/discord\.gg\/(\w+)/)?.[1];
    try {
      const res = await fetch(invite ? `https://discord.com/api/v10/invites/${invite}` : url, { signal: AbortSignal.timeout(10000) });
      if (!res.ok) problems.push(`external ${res.status}: ${url}`);
    } catch (e) { problems.push(`external unreachable: ${url} (${e.name})`); }
  }));
}
console.log(`${pages.size} pages${only === '--internal' ? '' : `, ${external.size} external links`} checked`);
if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1; } else console.log('No problems found');
