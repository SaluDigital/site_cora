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
const DIST = join(ROOT, 'dist');
const pages = [home, clinica, odontologia, cardiologia, corpo, contato, privacidade, notFound];

await rm(DIST, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });
await cp(join(ROOT, 'src', 'assets'), join(DIST, 'assets'), { recursive: true });

for (const p of pages) {
  const out = join(DIST, p.file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, shell(p, p.body), 'utf8');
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
