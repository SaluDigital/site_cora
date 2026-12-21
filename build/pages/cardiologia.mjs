import { SITE, PEOPLE, ic, img, btn, pulseSmile } from '../lib/site.mjs';
import { clinicLD, crumbs, breadcrumbLD } from '../lib/layout.mjs';

const BC = [{ label: 'Início', href: '/' }, { label: 'Cardiologia', href: '/cardiologia/' }];

const consultas = [
  ['steth', 'Consulta cardiológica'],
  ['pulse', 'Check-up cardiológico'],
  ['clip', 'Avaliação cardiovascular pré-operatória'],
  ['shield', 'Avaliação de risco cirúrgico'],
];

const exames = [
  'Eletrocardiograma',
  'Ecodopplercardiograma',
  'Ecocardiograma com estresse físico',
  'MAPA 24 horas',
  'Holter 24 horas',
  'VOP – Velocidade da Onda de Pulso',
];

export default {
  path: '/cardiologia/',
  file: 'cardiologia/index.html',
  nav: 'cardiologia',
  cta: 'cardio',
  theme: 'cardio',
  title: 'Cardiologia em São Luís – MA | Consultas e Exames | CORA',
  description:
    'Cardiologia no Monte Castelo, São Luís – MA: consulta, check-up, risco cirúrgico, eletrocardiograma, ecocardiograma, MAPA, Holter e VOP.',
  jsonld: [
    clinicLD({
      '@type': 'MedicalClinic',
      '@id': SITE.url + '/cardiologia/#cardiologia',
      url: SITE.url + '/cardiologia/',
      medicalSpecialty: 'Cardiovascular',
      parentOrganization: { '@id': SITE.url + '/#clinica' },
      availableService: [
        ...consultas.map(([, name]) => ({ '@type': 'MedicalProcedure', name })),
        ...exames.map((name) => ({ '@type': 'MedicalTest', name })),
      ],
    }),
    breadcrumbLD(BC),
  ],
  body: `
<section class="phero">
  <div class="wrap phero__grid">
    <div class="phero__copy">
      ${crumbs(BC)}
      <h1 class="h1 h1--md rv">Cardiologia em <em>São&nbsp;Luís&nbsp;–&nbsp;MA.</em></h1>
      <h2 class="phero__sub rv" style="--d:.08s">Prevenção, diagnóstico e acompanhamento para a saúde do seu coração.</h2>
      <p class="rv" style="--d:.14s">A CORA oferece atendimento cardiológico individualizado, com consultas e exames voltados à avaliação da saúde cardiovascular.</p>
      <p class="rv" style="--d:.2s">Nosso objetivo é orientar cada paciente de acordo com seu histórico clínico, fatores de risco e necessidades de acompanhamento.</p>
      <div class="cta-row rv" style="--d:.26s">${btn({ label: 'Agendar consulta ou exame', kind: 'cardio', variant: 'primary', icon: 'heart' })}</div>
    </div>
    <div class="phero__media rv" style="--d:.1s">
      <div class="frame frame--petal-r">${img('consultorio-cardio', 'Consultório de cardiologia da CORA, com mesa de atendimento e maca para exames', { eager: true, sizes: '(min-width:900px) 46vw, 92vw', pos: '50% 58%' })}</div>
      <span class="beat" aria-hidden="true"><i></i></span>
    </div>
  </div>
  ${pulseSmile('phero__pulse')}
</section>

<section class="sec svcs">
  <div class="wrap">
    <header class="sec-head">
      <p class="eyebrow rv"><span>01</span>Consultas e avaliações</p>
      <h2 class="h2 rv" style="--d:.08s">Acompanhamento para cada <em>momento da vida.</em></h2>
    </header>
    <ul class="tiles">
${consultas
  .map(
    ([icon, name], k) => `      <li class="tile rv" style="--d:${k * 0.06}s"><span class="tile__ic">${ic(icon)}</span><h3 class="h4">${name}</h3></li>`
  )
  .join('\n')}
    </ul>
  </div>
</section>

<section class="sec exams">
  <div class="wrap exams__grid">
    <div class="exams__media rv">
      <div class="frame frame--wide">${img('equipamentos', 'Equipamentos de ecocardiograma, eletrocardiograma e Holter da CORA', { sizes: '(min-width:900px) 44vw, 92vw', pos: '30% 50%' })}</div>
    </div>
    <div class="exams__copy">
      <p class="eyebrow eyebrow--light rv"><span>02</span>Exames cardiovasculares</p>
      <h2 class="h2 rv" style="--d:.08s">Exames para avaliar a saúde do seu <em>coração.</em></h2>
      <ol class="exlist">
${exames
  .map((e, k) => `        <li class="rv" style="--d:${k * 0.05}s"><span>${String(k + 1).padStart(2, '0')}</span><h3 class="h4">${e}</h3></li>`)
  .join('\n')}
      </ol>
      <div class="rv">${btn({ label: 'Agendar consulta ou exame', kind: 'cardio', variant: 'sand', icon: 'wa' })}</div>
    </div>
  </div>
</section>

<section class="sec diff diff--cardio">
  <div class="wrap diff__in">
    <div class="diff__icon rv">${ic('integra')}</div>
    <div class="diff__copy">
      <p class="eyebrow rv"><span>03</span>Integração com a Odontologia</p>
      <h2 class="h2 rv" style="--d:.08s">Cardiologia integrada à <em>Odontologia.</em></h2>
      <p class="rv" style="--d:.14s">Quando indicado, a CORA oferece avaliação cardiovascular e possibilidade de acompanhamento presencial do cardiologista durante procedimentos cirúrgicos odontológicos.</p>
    </div>
  </div>
</section>

<section class="sec resp">
  <div class="wrap">
    <div class="resp__card rv">
      <div class="resp__photo resp__photo--sand">${img('dr-diego', PEOPLE.diego.name, { sizes: '220px', pos: '50% 12%' })}</div>
      <div class="resp__txt">
        <p class="eyebrow"><span>04</span>Responsável pelo atendimento</p>
        <h3 class="h3">${PEOPLE.diego.name}</h3>
        <p class="person__reg">${PEOPLE.diego.role} <i>|</i> ${PEOPLE.diego.reg} <i>|</i> ${PEOPLE.diego.rqe}</p>
      </div>
      <div class="resp__cta">
        ${btn({ label: 'Agendar consulta ou exame', kind: 'cardio', variant: 'primary', icon: 'heart' })}
        <a class="more" href="/corpo-clinico/#${PEOPLE.diego.id}"><span>Conheça o profissional</span>${ic('arrow')}</a>
      </div>
    </div>
  </div>
</section>
`,
};
