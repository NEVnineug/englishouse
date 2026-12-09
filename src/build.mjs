// Static site generator: node src/build.mjs → docs/
import { mkdirSync, writeFileSync, rmSync, cpSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { S, setPage, documentHtml } from './lib/core.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs');

const modules = readdirSync(join(ROOT, 'src/pages')).filter((f) => f.endsWith('.mjs')).sort();
const pages = [];
for (const f of modules) {
  const mod = await import('./pages/' + f);
  pages.push(...mod.default);
}
pages.forEach((p) => S.built.add(p.path));

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, 'src/assets'), join(OUT, 'assets'), { recursive: true });

const sitemap = [];
for (const p of pages) {
  setPage(p.path);
  const { body, schema = [] } = p.render();
  const html = documentHtml({ title: p.title, description: p.description, path: p.path, body, schema, bodyClass: p.bodyClass || '', canonicalPath: p.canonical ?? null, noindex: !!p.noindex });
  const file = p.file ? join(OUT, p.file) : join(OUT, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  if (!p.noindex && p.canonical == null) sitemap.push(p.path);
}

writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map((p) => `  <url><loc>https://englishouse.ua/${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://englishouse.ua/sitemap.xml\n');
writeFileSync(join(OUT, '.nojekyll'), '');
console.log(`Built ${pages.length} pages → docs/`);
if (!existsSync(join(OUT, 'index.html'))) throw new Error('No index.html');
