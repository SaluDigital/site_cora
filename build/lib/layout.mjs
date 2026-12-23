import { readFileSync } from 'node:fs';
import { SITE, PEOPLE, SPRITE, ic, waUrl, waAttrs, btn, mapsLink } from './site.mjs';

const NAV = [
  { key: 'inicio', label: 'Início', href: '/' },
  { key: 'clinica', label: 'A Clínica', href: '/a-clinica/' },
  { key: 'odontologia', label: 'Odontologia', href: '/odontologia/' },
  { key: 'cardiologia', label: 'Cardiologia', href: '/cardiologia/' },
  { key: 'corpo-clinico', label: 'Corpo Clínico', href: '/corpo-clinico/' },
  { key: 'contato', label: 'Contato', href: '/contato/' },
];

const BUILD = Date.now().toString(36);

// CSS minificado e embutido no <head>: elimina a requisição que bloqueia a renderização e encurta a cadeia CSS → fontes.
const CSS = readFileSync(new URL('../../src/assets/css/site.css', import.meta.url), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();

// Pré-carrega as imagens de topo (LCP) já no HTML, com o mesmo srcset/sizes do <img>.
function lcpPreload(body) {
  return [...(body || '').matchAll(/<img\b[^>]*fetchpriority="high"[^>]*>/g)]
    .map((m) => {
      const srcset = /srcset="([^"]*)"/.exec(m[0]);
      const sizes = /sizes="([^"]*)"/.exec(m[0]);
      return srcset ? `<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="${srcset[1]}"${sizes ? ` imagesizes="${sizes[1]}"` : ''}>` : '';
    })
    .join('\n');
}

// ---------- <head> ----------
function head(p) {
  const url = SITE.url + p.path;
  const og = SITE.url + (p.ogImage || SITE.ogImage);
  const ld = (p.jsonld || []).map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.description}">
<meta name="theme-color" content="#244653">
<meta name="geo.region" content="BR-MA">
<meta name="geo.placename" content="São Luís">
<meta name="format-detection" content="telephone=no">
<link rel="canonical" href="${url}">
${p.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${SITE.name} — Cardiologia e Odontologia em São Luís – MA">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${p.title}">
<meta name="twitter:description" content="${p.description}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/fraunces-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/figtree-normal.woff2" as="font" type="font/woff2" crossorigin>
${lcpPreload(p.body)}
<style>${CSS}</style>
<script>document.documentElement.classList.add('js')</script>
${ld}
</head>`;
}

// ---------- Cabeçalho ----------
function cta(p) {
  // Nas páginas de especialidade o botão vai direto para o WhatsApp da especialidade.
  if (p.cta === 'odonto' || p.cta === 'cardio') {
    return `<a class="btn btn--primary hdr__btn" ${waAttrs(p.cta)}>${ic('wa')}<span>Agendar<em class="sm-hide"> atendimento</em></span></a>`;
  }
  return `<div class="pop" data-pop>
      <button class="btn btn--primary hdr__btn" type="button" data-pop-btn aria-expanded="false" aria-controls="pop-menu">
        <span>Agendar<em class="sm-hide"> atendimento</em></span>${ic('chev', 'pop__chev')}
      </button>
      <div class="pop__menu" id="pop-menu" hidden>
        <p>Com qual especialidade você quer falar?</p>
        <a ${waAttrs('odonto')}>${ic('tooth')}<span>Odontologia</span>${ic('arrow')}</a>
        <a ${waAttrs('cardio')}>${ic('heart')}<span>Cardiologia</span>${ic('arrow')}</a>
      </div>
    </div>`;
}

function header(p) {
  const links = NAV.map(
    (n) => `<li><a href="${n.href}"${n.key === p.nav ? ' aria-current="page"' : ''}>${n.label}</a></li>`
  ).join('');
  return `<header class="hdr" id="top">
  <div class="wrap hdr__in">
    <a class="hdr__brand" href="/" aria-label="${SITE.name} — página inicial">
      <img class="logo-mark" src="/assets/img/logo-mark-petrol.svg" alt="${SITE.name}" width="142" height="32">
      <img class="logo-full" src="/assets/img/logo-full-petrol.svg" alt="" aria-hidden="true" width="260" height="35">
    </a>
    <nav class="nav" id="nav" aria-label="Principal">
      <ul>${links}</ul>
      <div class="nav__foot">
        <p>Agende pelo WhatsApp</p>
        <a class="btn btn--sand" ${waAttrs('odonto')}>${ic('tooth')}<span>Odontologia</span></a>
        <a class="btn btn--ghost-light" ${waAttrs('cardio')}>${ic('heart')}<span>Cardiologia</span></a>
      </div>
    </nav>
    <div class="hdr__right">
      ${cta(p)}
      <button class="burger" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>
    </div>
  </div>
</header>`;
}

// ---------- Rodapé ----------
function footer() {
  const links = NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('');
  return `<footer class="foot">
  <div class="foot__line" aria-hidden="true"><svg viewBox="0 0 1440 40" preserveAspectRatio="none"><path d="M0 20H430l16-9 14 9h60l18-14 30 30 20-16h62c60 0 100 14 180 14s120-14 180-14H1440" pathLength="1"/></svg></div>
  <div class="wrap foot__grid">
    <div class="foot__brand">
      <img src="/assets/img/logo-full-white.svg" alt="${SITE.name}" width="260" height="35" loading="lazy">
      <p>Cardiologia e Odontologia em um único lugar, no Monte Castelo, em São Luís – MA.</p>
      <p class="foot__cnpj">CNPJ: ${SITE.cnpj}</p>
    </div>
    <div>
      <h2 class="foot__h">Navegue</h2>
      <ul class="foot__list">${links}</ul>
    </div>
    <div>
      <h2 class="foot__h">Fale conosco</h2>
      <ul class="foot__list foot__list--ic">
        <li>${ic('pin')}<span>${SITE.street} –&nbsp;${SITE.district.replace(' ', '&nbsp;')},<br>${SITE.city} – ${SITE.uf}<br>CEP: ${SITE.cep}</span></li>
        <li>${ic('wa')}<a ${waAttrs('geral')}>WhatsApp: ${SITE.phoneDisplay}</a></li>
        <li>${ic('ig')}<a href="${SITE.ig}" target="_blank" rel="noopener">Instagram: ${SITE.igHandle}</a></li>
      </ul>
    </div>
    <div>
      <h2 class="foot__h">Responsáveis técnicos</h2>
      <ul class="foot__list foot__reg">
        <li>${PEOPLE.rafaely.name} – <span class="nw">${PEOPLE.rafaely.reg}</span></li>
        <li>${PEOPLE.diego.name} – <span class="nw">${PEOPLE.diego.reg} | ${PEOPLE.diego.rqe}</span></li>
      </ul>
      <!-- TODO: inserir registros da clínica (CRO/CRM da pessoa jurídica) e responsáveis técnicos, após validação. -->
    </div>
  </div>
  <div class="wrap foot__bar">
    <p>© ${new Date().getFullYear()} CORA Medicina e Odontologia. Todos os direitos reservados.<br>Desenvolvido por <a href="https://superdental.com.br/" target="_blank" rel="noopener">SuperDental®</a></p>
    <p><a href="/politica-de-privacidade/">Política de Privacidade</a><span aria-hidden="true"> · </span><button type="button" class="foot__cookie" data-consent-open>Preferências de cookies</button></p>
  </div>
</footer>`;
}

const consent = `<div class="consent" id="consent" role="dialog" aria-live="polite" aria-label="Aviso de cookies" hidden>
  <p>Usamos cookies para entender como o site é usado e melhorar sua experiência. Você escolhe se aceita. Saiba mais na <a href="/politica-de-privacidade/">Política de Privacidade</a>.</p>
  <div class="consent__act">
    <button class="btn btn--primary" type="button" data-consent="granted"><span>Aceitar</span></button>
    <button class="btn btn--ghost" type="button" data-consent="denied"><span>Recusar</span></button>
  </div>
</div>
<dialog class="lb" id="lb" aria-label="Galeria de fotos">
  <button class="lb__x" type="button" aria-label="Fechar" data-lb-close>${ic('close')}</button>
  <button class="lb__nav lb__nav--p" type="button" aria-label="Foto anterior" data-lb-prev>${ic('arrow')}</button>
  <figure><img alt="" src="" width="1600" height="1200"><figcaption></figcaption></figure>
  <button class="lb__nav lb__nav--n" type="button" aria-label="Próxima foto" data-lb-next>${ic('arrow')}</button>
</dialog>`;

// ---------- Casca da página ----------
// Adiciona a classe sellbot-wpp-open a todo link de WhatsApp (data-wa), mesclando com class existente.
function tagWa(html) {
  return html.replace(/<a\b[^>]*\bdata-wa=[^>]*>/g, (tag) =>
    /\bclass="/.test(tag) ? tag.replace(/\bclass="/, 'class="sellbot-wpp-open ') : tag.replace('<a ', '<a class="sellbot-wpp-open" '));
}

export function shell(p, body) {
  return tagWa(`${head(p)}
<body data-gtm="${SITE.gtm}"${p.theme ? ` data-theme="${p.theme}"` : ''}>
${SPRITE}
<a class="skip" href="#main">Pular para o conteúdo</a>
${header(p)}
<main id="main">
${body}
</main>
${footer()}
${consent}
<script src="/assets/js/site.js?v=${BUILD}" defer></script>
<script>
// Plugin de atendimento (terceiro): carregado após o load, em tempo ocioso, para não competir com o conteúdo.
addEventListener('load',function(){var l=function(){var s=document.createElement('script');s.src='https://plugin.sellbot.tech/v3/embed.min.js';s.async=true;document.body.appendChild(s)};'requestIdleCallback'in window?requestIdleCallback(l,{timeout:3000}):setTimeout(l,1500)})
</script>
</body>
</html>
`);
}

// ---------- Blocos reutilizáveis ----------
export const crumbs = (items) =>
  `<nav class="crumbs" aria-label="Você está em"><ol>${items
    .map((i, k) => (k < items.length - 1 ? `<li><a href="${i.href}">${i.label}</a></li>` : `<li aria-current="page">${i.label}</li>`))
    .join('')}</ol></nav>`;

export const websiteLD = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE.url + '/#website',
  url: SITE.url + '/',
  name: SITE.name,
  inLanguage: 'pt-BR',
  publisher: { '@id': SITE.url + '/#clinica' },
});

export const breadcrumbLD = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((i, k) => ({
    '@type': 'ListItem',
    position: k + 1,
    name: i.label,
    item: SITE.url + i.href,
  })),
});

export const clinicLD = (extra = {}) => ({
  '@context': 'https://schema.org',
  '@type': ['MedicalClinic', 'Dentist'],
  '@id': SITE.url + '/#clinica',
  name: SITE.name,
  url: SITE.url + '/',
  image: SITE.url + SITE.ogImage,
  logo: SITE.url + '/assets/img/logo-full-petrol.svg',
  telephone: SITE.phone,
  taxID: SITE.cnpj,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${SITE.street} – ${SITE.district}`,
    addressLocality: SITE.city,
    addressRegion: SITE.uf,
    postalCode: SITE.cep,
    addressCountry: 'BR',
  },
  areaServed: [{ '@type': 'City', name: 'São Luís' }, { '@type': 'AdministrativeArea', name: 'Monte Castelo' }],
  medicalSpecialty: ['Cardiovascular', 'Dentistry'],
  hasMap: mapsLink,
  sameAs: [SITE.ig],
  ...extra,
});

// Faixa final de conversão (reutilizável nas páginas internas)
export const ctaBand = ({ title, text, withMap = false }) => `
<section class="band">
  <div class="wrap band__in">
    <div>
      <h2 class="h2 rv">${title}</h2>
      <p class="rv" style="--d:.08s">${text}</p>
    </div>
    <div class="band__cta rv" style="--d:.16s">
      ${btn({ label: 'Agendar Odontologia', kind: 'odonto', variant: 'sand', icon: 'tooth' })}
      ${btn({ label: 'Agendar Cardiologia', kind: 'cardio', variant: 'ghost-light', icon: 'heart' })}
    </div>
  </div>
</section>`;

export { NAV, mapsLink, waUrl };
