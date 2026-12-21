// Gera o site estático em /dist.   Uso: node build/build.mjs
import { mkdir, writeFile, rm, cp } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { shell } from './lib/layout.mjs';
import { SITE } from './lib/site.mjs';

import home from './pages/home.mjs';
import clinica from './pages/clinica.mjs';
import odontologia from './pages/odontologia.mjs';
import cardiologia from './pages/cardiologia.mjs';
import corpo from './pages/corpo-clinico.mjs';
import contato from './pages/contato.mjs';
import privacidade from './pages/privacidade.mjs';
import notFound from './pages/404.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LOCAL = process.argv.includes('--local');
const DIST = join(ROOT, LOCAL ? 'dist-local' : 'dist');

// Versão para abrir por duplo clique (file://): caminhos relativos e links para index.html.
function localize(html, file) {
  const depth = file.split('/').length - 1;
  const pre = depth ? '../'.repeat(depth) : './';
  const fix = (u) => {
    const [path, hash] = u.slice(1).split('#');
    const out = path === '' || path.endsWith('/') ? path + 'index.html' : path;
    return pre + out + (hash ? '#' + hash : '');
  };
  return html
    .replace(/\b(href|src|data-src)="(\/(?!\/)[^"]*)"/g, (m, a, u) => `${a}="${fix(u)}"`)
    .replace(/srcset="([^"]*)"/g, (m, v) => `srcset="${v.split(',').map((x) => x.trim().replace(/^(\/\S+)/, (u) => fix(u))).join(', ')}"`);
}
const pages = [home, clinica, odontologia, cardiologia, corpo, contato, privacidade, notFound];

await rm(DIST, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });
await cp(join(ROOT, 'src', 'assets'), join(DIST, 'assets'), { recursive: true });

for (const p of pages) {
  const out = join(DIST, p.file);
  await mkdir(dirname(out), { recursive: true });
  const html = shell(p, p.body);
  await writeFile(out, LOCAL ? localize(html, p.file) : html, 'utf8');
}

if (LOCAL) {
  const cssPath = join(DIST, 'assets/css/site.css');
  const { readFile } = await import('node:fs/promises');
  await writeFile(cssPath, (await readFile(cssPath, 'utf8')).replaceAll('url(/assets/fonts/', 'url(../fonts/'), 'utf8');
}

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const prio = { '/': '1.0', '/odontologia/': '0.9', '/cardiologia/': '0.9' };
const urls = pages
  .filter((p) => !p.noindex && !p.skipSitemap)
  .map(
    (p) => `  <url>
    <loc>${SITE.url}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${prio[p.path] || '0.6'}</priority>
  </url>`
  )
  .join('\n');
await writeFile(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  'utf8'
);

// robots.txt
await writeFile(
  join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
  'utf8'
);

console.log(`✔ ${pages.length} páginas geradas em ${DIST}`);
