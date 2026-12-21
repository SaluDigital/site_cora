import { SITE, PEOPLE, ic, img, btn, pulseSmile } from '../lib/site.mjs';
import { clinicLD, crumbs, breadcrumbLD } from '../lib/layout.mjs';

const BC = [{ label: 'Início', href: '/' }, { label: 'Odontologia', href: '/odontologia/' }];

const groups = [
  ['shield', 'Prevenção e saúde bucal', ['Consulta e avaliação odontológica.', 'Limpeza dental.', 'Restaurações.', 'Laserterapia.']],
  ['implant', 'Reabilitação oral', ['Implantes dentários.', 'Próteses dentárias.']],
  ['smile', 'Ortodontia e estética', ['Ortodontia.', 'Alinhadores transparentes.', 'Clareamento dental.', 'Toxina botulínica.']],
  ['surgery', 'Endodontia e cirurgia', ['Tratamento de canal.', 'Extrações dentárias.', 'Cirurgia de terceiros molares.', 'Avaliação de urgências odontológicas.']],
];

const services = groups.flatMap((g) => g[2].map((s) => s.replace(/\.$/, '')));

export default {
  path: '/odontologia/',
  file: 'odontologia/index.html',
  nav: 'odontologia',
  cta: 'odonto',
  title: 'Odontologia em São Luís – MA | Implantes e Ortodontia | CORA',
  description:
    'Odontologia no Monte Castelo, São Luís – MA: avaliação, limpeza, implantes, próteses, ortodontia, clareamento e cirurgias, com planejamento individualizado.',
  jsonld: [
    clinicLD({
      '@type': 'Dentist',
      '@id': SITE.url + '/odontologia/#odontologia',
      url: SITE.url + '/odontologia/',
      medicalSpecialty: 'Dentistry',
      parentOrganization: { '@id': SITE.url + '/#clinica' },
      availableService: services.map((name) => ({ '@type': 'MedicalProcedure', name })),
    }),
    breadcrumbLD(BC),
  ],
  body: `
<section class="phero">
  <div class="wrap phero__grid">
    <div class="phero__copy">
      ${crumbs(BC)}
      <h1 class="h1 h1--md rv">Odontologia em <em>São&nbsp;Luís&nbsp;–&nbsp;MA.</em></h1>
      <h2 class="phero__sub rv" style="--d:.08s">Cuidado completo para a saúde do seu sorriso.</h2>
      <p class="rv" style="--d:.14s">Na CORA, oferecemos atendimento odontológico individualizado, desde os cuidados preventivos até tratamentos restauradores, ortodônticos e cirúrgicos.</p>
      <p class="rv" style="--d:.2s">Cada tratamento começa com uma avaliação das necessidades do paciente, permitindo um planejamento adequado à sua saúde bucal.</p>
      <div class="cta-row rv" style="--d:.26s">${btn({ label: 'Agendar avaliação odontológica', kind: 'odonto', variant: 'primary', icon: 'tooth' })}</div>
    </div>
    <div class="phero__media rv" style="--d:.1s">
      <div class="frame frame--petal-l">${img('consultorio-odonto', 'Consultório odontológico da CORA, com cadeira e equipamentos modernos', { eager: true, sizes: '(min-width:900px) 46vw, 92vw', pos: '38% 60%' })}</div>
    </div>
  </div>
  ${pulseSmile('phero__pulse')}
</section>

<section class="sec svcs">
  <div class="wrap">
    <header class="sec-head">
      <p class="eyebrow rv"><span>01</span>Tratamentos</p>
      <h2 class="h2 rv" style="--d:.08s">Do cuidado preventivo à <em>reabilitação.</em></h2>
    </header>
    <div class="svc-list">
${groups
  .map(
    ([icon, title, items], k) => `      <article class="svc rv">
        <header class="svc__head"><span class="svc__n">${String(k + 1).padStart(2, '0')}</span><span class="svc__ic">${ic(icon)}</span><h3 class="h3">${title}</h3></header>
        <ul class="svc__items">
${items.map((i) => `          <li>${i}</li>`).join('\n')}
        </ul>
      </article>`
  )
  .join('\n')}
    </div>
  </div>
</section>

<section class="sec duo duo--page">
  <div class="wrap duo__grid duo__grid--one">
    <div class="duo__copy">
      <p class="eyebrow eyebrow--light rv"><span>02</span>Integração com a Cardiologia</p>
      <h2 class="h2 rv" style="--d:.08s">Um cuidado que vai além do <em>sorriso.</em></h2>
      <p class="rv" style="--d:.14s">A integração com a Cardiologia possibilita avaliação cardiovascular pré-operatória e acompanhamento cardiológico durante procedimentos cirúrgicos odontológicos, quando indicado.</p>
      <div class="rv" style="--d:.2s">${btn({ label: 'Converse com nossa equipe', kind: 'equipe', variant: 'sand', icon: 'wa' })}</div>
    </div>
    <div class="duo__icons rv" aria-hidden="true"><span>${ic('tooth')}</span><i></i><span>${ic('heart')}</span></div>
  </div>
</section>

<section class="sec resp">
  <div class="wrap">
    <div class="resp__card rv">
      <div class="resp__photo">${img('dra-rafaely', PEOPLE.rafaely.name, { sizes: '220px', pos: '50% 16%' })}</div>
      <div class="resp__txt">
        <p class="eyebrow"><span>03</span>Responsável pelo atendimento</p>
        <h3 class="h3">${PEOPLE.rafaely.name}</h3>
        <p class="person__reg">${PEOPLE.rafaely.role} <i>|</i> ${PEOPLE.rafaely.reg}</p>
      </div>
      <div class="resp__cta">
        ${btn({ label: 'Agendar avaliação odontológica', kind: 'odonto', variant: 'primary', icon: 'tooth' })}
        <a class="more" href="/corpo-clinico/#${PEOPLE.rafaely.id}"><span>Conheça a profissional</span>${ic('arrow')}</a>
      </div>
    </div>
  </div>
</section>
`,
};
