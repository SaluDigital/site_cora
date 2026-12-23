// Configuração central, helpers e ícones do site CORA.

export const SITE = {
  url: 'https://coramedicinaeodontologia.com.br',
  name: 'CORA Medicina e Odontologia',
  phone: '+55 98 98825-8617',
  phoneDisplay: '(98) 98825-8617',
  wa: 'https://wa.me/5598988258617',
  ig: 'https://www.instagram.com/clinicacora.slz/',
  igHandle: '@clinicacora.slz',
  cnpj: '70.382.768/0001-52',
  street: 'Av. Getúlio Vargas, 2628',
  district: 'Monte Castelo',
  city: 'São Luís',
  uf: 'MA',
  cep: '65035-450',
  // Container do Google Tag Manager (o mesmo das LPs; troque aqui se o site tiver um próprio).
  gtm: 'GTM-KXRMT28K',
  mapsQuery: 'Av. Getúlio Vargas, 2628, Monte Castelo, São Luís - MA, 65035-450',
  ogImage: '/assets/img/og-cora.jpg',
};

export const PEOPLE = {
  rafaely: {
    id: 'dra-rafaely',
    name: 'Dra. Rafaely Cristiny Brito de Amorim',
    short: 'Dra. Rafaely',
    role: 'Cirurgiã-dentista',
    reg: 'CRO-MA 2828',
  },
  diego: {
    id: 'dr-diego',
    name: 'Dr. Diego de Amorim Silva',
    short: 'Dr. Diego',
    role: 'Médico cardiologista',
    reg: 'CRM-MA 8151',
    rqe: 'RQE 5517',
  },
};

// Mensagens de WhatsApp personalizadas por especialidade.
const MSG = {
  geral: 'Olá! Conheci a CORA pelo site e gostaria de agendar um atendimento.',
  odonto: 'Olá! Conheci a CORA pelo site e gostaria de agendar uma avaliação odontológica.',
  cardio: 'Olá! Conheci a CORA pelo site e gostaria de agendar uma consulta ou exame cardiológico.',
  rafaely: 'Olá! Conheci a CORA pelo site e gostaria de agendar um atendimento odontológico com a Dra. Rafaely.',
  diego: 'Olá! Conheci a CORA pelo site e gostaria de agendar um atendimento cardiológico com o Dr. Diego.',
  equipe: 'Olá! Conheci a CORA pelo site e gostaria de conversar com a equipe sobre o atendimento integrado.',
};

export const waUrl = (kind = 'geral') => `${SITE.wa}?text=${encodeURIComponent(MSG[kind] || MSG.geral)}`;
export const waAttrs = (kind = 'geral') =>
  `href="${waUrl(kind)}" target="_blank" rel="noopener" data-wa="${kind}"`;

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&output=embed`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`;

export const ic = (name, cls = '') =>
  `<svg class="ic${cls ? ' ' + cls : ''}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

// Botão. kind => link de WhatsApp; href => link comum.
export function btn({ label, kind, href, variant = 'primary', icon, arrow = true, cls = '', attrs = '' }) {
  const link = kind ? waAttrs(kind) : `href="${href}"`;
  return `<a class="btn btn--${variant}${cls ? ' ' + cls : ''}" ${link} ${attrs}>${icon ? ic(icon) : ''}<span>${label}</span>${arrow ? ic('arrow', 'btn__arrow') : ''}</a>`;
}

export const more = ({ label, href, kind, cls = '' }) =>
  `<a class="more${cls ? ' ' + cls : ''}" ${kind ? waAttrs(kind) : `href="${href}"`}><span>${label}</span>${ic('arrow')}</a>`;

// Imagens responsivas (WebP) — dimensões reais dos arquivos.
const IMG = {
  fachada: [1448, 1086],
  'hero-dupla': [1122, 1402],
  'dra-rafaely': [1122, 1402],
  'dr-diego': [1024, 1536],
  recepcao: [1086, 1448],
  'consultorio-odonto': [1448, 1086],
  'consultorio-cardio': [1448, 1086],
  equipamentos: [1600, 800],
};

export function img(name, alt, { sizes = '100vw', eager = false, low = false, cls = '', pos } = {}) {
  const [w, h] = IMG[name];
  const style = pos ? ` style="object-position:${pos}"` : '';
  const md = w > 1024 + 100 ? `, /assets/img/${name}-md.webp 1024w` : '';
  const load = eager ? (low ? 'loading="eager" decoding="async"' : 'fetchpriority="high" decoding="async"') : 'loading="lazy" decoding="async"';
  return `<img${cls ? ` class="${cls}"` : ''} src="/assets/img/${name}.webp" srcset="/assets/img/${name}-sm.webp 640w${md}, /assets/img/${name}.webp ${Math.min(w, 1600)}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" ${load}${style}>`;
}

// Linha “pulso que vira sorriso” — assinatura visual do site.
export const pulseSmile = (cls = '') => {
  const d = 'M0 84H430l16-9 14 9h60l18-66 30 136 20-70h62c60 0 100 60 180 60s120-60 180-60H1440';
  return `
<svg class="pulse ${cls}" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <g transform="translate(0 26)"><path class="pulse__base" pathLength="1" d="${d}"/><path class="pulse__line" pathLength="1" d="${d}"/></g>
</svg>`;
};

// Sprite de ícones (traço fino, discretos).
export const SPRITE = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.1.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2z"/></symbol>
  <symbol id="i-tooth" viewBox="0 0 24 24"><path d="M12 5.5c-1.4-1.2-2.8-1.7-4.3-1.5C5.500 4.300 4 6.200 4 8.500c0 1.900.7 3 1.200 4.800.5 1.800.6 6.200 2.100 6.200 1.300 0 1.100-4 1.900-5.200.4-.6 1.200-.9 2.800-.9s2.400.3 2.800.9c.8 1.200.6 5.200 1.900 5.200 1.500 0 1.600-4.400 2.100-6.200.5-1.800 1.200-2.900 1.200-4.800 0-2.300-1.500-4.200-3.700-4.500-1.500-.2-2.900.3-4.300 1.500z"/></symbol>
  <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20.500s-7.500-4.600-9-9.500C2 7.800 4 5 7 5c2 0 3.300 1 5 3 1.700-2 3-3 5-3 3 0 5 2.800 4 6-1.500 4.900-9 9.500-9 9.500z"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-6.100 7-11.500A7 7 0 0 0 5 9.500C5 14.900 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></symbol>
  <symbol id="i-ig" viewBox="0 0 24 24"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/></symbol>
  <symbol id="i-integra" viewBox="0 0 24 24"><path d="M12 21s-8-4.800-9.500-10.200C1.500 7.300 3.800 4 7.200 4c2 0 3.600 1 4.800 2.800C13.200 5 14.800 4 16.800 4c3.400 0 5.700 3.300 4.700 6.800C20 16.200 12 21 12 21z"/><path transform="translate(7.2 6.600) scale(.4)" stroke-width="3" d="M12 5.500c-1.400-1.200-2.800-1.700-4.300-1.500C5.500 4.300 4 6.200 4 8.500c0 1.900.7 3 1.200 4.800.5 1.800.6 6.200 2.100 6.200 1.300 0 1.100-4 1.900-5.200.4-.6 1.200-.9 2.800-.9s2.400.3 2.800.9c.8 1.200.6 5.200 1.900 5.200 1.500 0 1.600-4.400 2.100-6.200.5-1.800 1.200-2.900 1.200-4.800 0-2.300-1.500-4.200-3.700-4.500-1.500-.2-2.900.3-4.300 1.500z"/></symbol>
  <symbol id="i-clinic" viewBox="0 0 24 24"><path d="M4 21V6.500L12 3l8 3.500V21"/><path d="M2.500 21h19"/><path d="M12 8v5M9.500 10.500h5"/><path d="M10 21v-3.500a2 2 0 0 1 4 0V21"/></symbol>
  <symbol id="i-care" viewBox="0 0 24 24"><path d="M12 11s-3.800-2.300-3.800-5A2.100 2.100 0 0 1 12 4.900 2.100 2.100 0 0 1 15.800 6c0 2.700-3.800 5-3.800 5z"/><path d="M2.500 15.500h2.800l3.500 1.500h4.700a1.500 1.500 0 0 0 0-3H10.500"/><path d="M8.800 17l5.200 1.800 5-2.300 2.500-1.300a1.400 1.400 0 0 0-1.400-2.400L16 13.800"/><path d="M2.500 14v7"/></symbol>
  <symbol id="i-monitor" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M5.500 10.500h3l1.300-3 2 5.500 1.500-2.500h3.200"/></symbol>
  <symbol id="i-pay" viewBox="0 0 24 24"><rect x="2.500" y="4" width="15" height="10.500" rx="2.200"/><path d="M2.500 8h15M5.500 11.800h3"/><circle cx="18" cy="17.500" r="3.700"/><circle cx="18" cy="17.500" r="1.200"/></symbol>
  <symbol id="i-sat" viewBox="0 0 24 24"><rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 3v4M16 3v4"/><path d="M7.500 14h.01M12 14h.01M7.500 17.500h.01M12 17.500h.01" stroke-width="2"/><circle cx="16.800" cy="14" r="2.300" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-park" viewBox="0 0 24 24"><rect x="3.500" y="3.500" width="17" height="17" rx="4.500"/><path d="M9.500 17V7.500h3.500a2.900 2.900 0 0 1 0 5.800H9.500"/></symbol>
  <symbol id="i-person" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.500"/><path d="M5 20c.5-3.800 3.300-6 7-6s6.500 2.200 7 6"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l7 3v5.500c0 4.500-3 8-7 9.500-4-1.500-7-5-7-9.500V6z"/><path d="M9 12l2 2 4-4"/></symbol>
  <symbol id="i-implant" viewBox="0 0 24 24"><path d="M6.500 4.500c1.500-1 3.500-1 5.500.2 2-1.200 4-1.200 5.500-.2.600 2.600-.3 5.300-1.500 6.300H8C6.800 9.800 5.900 7.100 6.500 4.500z"/><path d="M10 12v7l2 2 2-2v-7M9.300 15h5.400M9.600 17.600h4.800"/></symbol>
  <symbol id="i-smile" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M7.500 13.500c1 2.500 3 3.500 4.500 3.500s3.500-1 4.500-3.500"/><path d="M9 9.500h.01M15 9.500h.01" stroke-width="2"/></symbol>
  <symbol id="i-surgery" viewBox="0 0 24 24"><path transform="translate(-1 -1.500) scale(.85)" d="M12 5.500c-1.400-1.200-2.800-1.700-4.300-1.500C5.500 4.300 4 6.200 4 8.500c0 1.900.7 3 1.200 4.800.5 1.800.6 6.200 2.100 6.200 1.300 0 1.100-4 1.900-5.200.4-.6 1.200-.9 2.800-.9s2.400.3 2.800.9c.8 1.200.6 5.200 1.900 5.200 1.500 0 1.600-4.400 2.100-6.200.5-1.800 1.200-2.900 1.200-4.800 0-2.300-1.500-4.200-3.700-4.500-1.500-.2-2.900.3-4.300 1.500z"/><path d="M18 14.500v6M15 17.500h6"/></symbol>
  <symbol id="i-steth" viewBox="0 0 24 24"><path d="M6 3.500v5.500a4 4 0 0 0 8 0V3.500M10 13v2.500a4.500 4.500 0 0 0 9 0V14"/><circle cx="19" cy="12" r="2"/></symbol>
  <symbol id="i-pulse" viewBox="0 0 24 24"><path d="M2.500 12.500H7l2-6 4.500 12 2.500-6h5.500"/></symbol>
  <symbol id="i-clip" viewBox="0 0 24 24"><path d="M9 4.500H7A1.500 1.500 0 0 0 5.500 6v13A1.500 1.500 0 0 0 7 20.500h10a1.500 1.500 0 0 0 1.500-1.500V6A1.500 1.500 0 0 0 17 4.500h-2"/><path d="M9 3h6v3H9z"/><path d="M9 13l2.200 2.200L15.500 11"/></symbol>
  <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
</svg>`;
