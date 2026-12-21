import { SITE, ic, img, btn, pulseSmile, waAttrs, mapsLink } from '../lib/site.mjs';
import { clinicLD, crumbs, breadcrumbLD } from '../lib/layout.mjs';
import { locationBlock } from '../lib/blocks.mjs';

const BC = [{ label: 'Início', href: '/' }, { label: 'Contato', href: '/contato/' }];

export default {
  path: '/contato/',
  file: 'contato/index.html',
  nav: 'contato',
  title: 'Contato e Agendamento | CORA – São Luís, MA',
  description:
    'Agende pelo WhatsApp (98) 98825-8617. CORA: Av. Getúlio Vargas, 2628, Monte Castelo, São Luís – MA. Atendimento aos sábados.',
  jsonld: [clinicLD(), breadcrumbLD(BC)],
  body: `
<section class="phero">
  <div class="wrap phero__grid">
    <div class="phero__copy">
      ${crumbs(BC)}
      <h1 class="h1 h1--md rv">Estamos prontos para <em>receber você.</em></h1>
      <p class="phero__lead rv" style="--d:.08s">Agende sua consulta, esclareça dúvidas sobre nossos serviços ou consulte os horários disponíveis.</p>
      <div class="cta-row rv" style="--d:.16s">
        ${btn({ label: 'Agendar Odontologia', kind: 'odonto', variant: 'primary', icon: 'tooth' })}
        ${btn({ label: 'Agendar Cardiologia', kind: 'cardio', variant: 'ghost', icon: 'heart' })}
      </div>
    </div>
    <div class="phero__media rv" style="--d:.1s">
      <div class="frame frame--petal-l">${img('fachada', 'Fachada da CORA Medicina e Odontologia, na Av. Getúlio Vargas, 2628', { eager: true, sizes: '(min-width:900px) 46vw, 92vw', pos: '40% 52%' })}</div>
    </div>
  </div>
  ${pulseSmile('phero__pulse')}
</section>

<section class="sec contact">
  <div class="wrap">
    <ul class="ccards">
      <li class="ccard rv">
        <span class="ccard__ic">${ic('pin')}</span>
        <h2 class="h4">Endereço</h2>
        <p>${SITE.street} – ${SITE.district}, ${SITE.city} – ${SITE.uf}.<br>CEP: ${SITE.cep}</p>
        <a class="more" href="${mapsLink}" target="_blank" rel="noopener"><span>Como chegar</span>${ic('arrow')}</a>
      </li>
      <li class="ccard rv" style="--d:.06s">
        <span class="ccard__ic">${ic('wa')}</span>
        <h2 class="h4">WhatsApp</h2>
        <p>${SITE.phoneDisplay}</p>
        <a class="more" ${waAttrs('geral')}><span>Chamar agora</span>${ic('arrow')}</a>
      </li>
      <li class="ccard rv" style="--d:.12s">
        <span class="ccard__ic">${ic('ig')}</span>
        <h2 class="h4">Instagram</h2>
        <p>${SITE.igHandle}</p>
        <a class="more" href="${SITE.ig}" target="_blank" rel="noopener"><span>Seguir a CORA</span>${ic('arrow')}</a>
      </li>
      <li class="ccard rv" style="--d:.18s">
        <span class="ccard__ic">${ic('sat')}</span>
        <h2 class="h4">Funcionamento</h2>
        <p>Atendimento aos sábados.<br>Estacionamento próximo.</p>
      </li>
    </ul>
    ${locationBlock({ mapOnly: true })}
  </div>
</section>
`,
};
