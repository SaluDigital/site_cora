import { SITE, ic, img, mapsEmbed, mapsLink, waAttrs, btn } from './site.mjs';

// Galeria de fotos reais da estrutura (abre em lightbox).
export function gallery() {
  const items = [
    { n: 'fachada', short: 'Fachada', cap: 'Fachada — Av. Getúlio Vargas, 2628', alt: 'Fachada da CORA Medicina e Odontologia, no Monte Castelo', pos: '50% 55%', sizes: '(min-width:900px) 58vw, 100vw', cls: 'g1' },
    { n: 'recepcao', short: 'Recepção', cap: 'Recepção', alt: 'Recepção acolhedora da clínica CORA, com painel em madeira e poltronas confortáveis', pos: '50% 50%', sizes: '(min-width:900px) 40vw, 50vw', cls: 'g2' },
    { n: 'consultorio-odonto', short: 'Odontologia', cap: 'Consultório odontológico', alt: 'Consultório odontológico da CORA com cadeira e equipamentos modernos', pos: '40% 60%', sizes: '(min-width:900px) 32vw, 50vw', cls: 'g3' },
    { n: 'consultorio-cardio', short: 'Cardiologia', cap: 'Consultório cardiológico', alt: 'Consultório de cardiologia da CORA com maca de exames', pos: '50% 55%', sizes: '(min-width:900px) 26vw, 50vw', cls: 'g4' },
    { n: 'equipamentos', short: 'Equipamentos', cap: 'Equipamentos para exames cardiovasculares e laserterapia', alt: 'Equipamentos de ecocardiograma, eletrocardiograma, Holter e laser da clínica CORA', pos: '50% 50%', sizes: '(min-width:900px) 40vw, 100vw', cls: 'g5' },
  ];
  return `<div class="gal" data-gallery>
${items
  .map(
    (i, k) => `  <button class="g ${i.cls} rv" style="--d:${(k % 3) * 0.08}s" type="button" data-lb data-src="/assets/img/${i.n}.webp" data-cap="${i.cap}" aria-label="Ampliar foto: ${i.cap}">
    ${img(i.n, i.alt, { sizes: i.sizes, pos: i.pos })}
    <span class="g__cap">${i.short}</span>
  </button>`
  )
  .join('\n')}
</div>`;
}

// Endereço + Google Maps.
export function locationBlock({ dark = true, mapOnly = false } = {}) {
  if (mapOnly) {
    return `<div class="loc loc--map rv"><div class="loc__map"><iframe title="Mapa: ${SITE.name}, ${SITE.street}, ${SITE.district}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${mapsEmbed}"></iframe></div></div>`;
  }
  return `<div class="loc${dark ? ' loc--dark' : ''} rv">
  <div class="loc__info">
    <h3 class="h3">${SITE.name}</h3>
    <ul class="loc__list">
      <li>${ic('pin')}<span>${SITE.street} –&nbsp;${SITE.district.replace(' ', '&nbsp;')},<br>${SITE.city} – ${SITE.uf}<br>CEP: ${SITE.cep}</span></li>
      <li>${ic('wa')}<a ${waAttrs('geral')}>${SITE.phoneDisplay}</a></li>
      <li>${ic('ig')}<a href="${SITE.ig}" target="_blank" rel="noopener">${SITE.igHandle}</a></li>
      <li>${ic('sat')}<span>Atendimento aos sábados</span></li>
      <li>${ic('park')}<span>Estacionamento próximo</span></li>
    </ul>
    <a class="more" href="${mapsLink}" target="_blank" rel="noopener"><span>Como chegar</span>${ic('arrow')}</a>
  </div>
  <div class="loc__map">
    <iframe title="Mapa: ${SITE.name}, ${SITE.street}, ${SITE.district}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${mapsEmbed}"></iframe>
  </div>
</div>`;
}

// Selo discreto com ícone + rótulo (para tags e chips)
export const chip = (icon, text) => `<li>${ic(icon)}<span>${text}</span></li>`;
