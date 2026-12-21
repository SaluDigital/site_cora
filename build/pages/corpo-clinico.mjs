import { SITE, PEOPLE, ic, img, btn, pulseSmile } from '../lib/site.mjs';
import { clinicLD, crumbs, breadcrumbLD } from '../lib/layout.mjs';

const BC = [{ label: 'Início', href: '/' }, { label: 'Corpo Clínico', href: '/corpo-clinico/' }];

const peopleLD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': SITE.url + '/corpo-clinico/#dra-rafaely',
    name: PEOPLE.rafaely.name,
    jobTitle: 'Cirurgiã-dentista',
    identifier: PEOPLE.rafaely.reg,
    medicalSpecialty: 'Dentistry',
    image: SITE.url + '/assets/img/dra-rafaely.webp',
    worksFor: { '@id': SITE.url + '/#clinica' },
    alumniOf: 'UNICEUMA',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': SITE.url + '/corpo-clinico/#dr-diego',
    name: PEOPLE.diego.name,
    jobTitle: 'Médico cardiologista',
    identifier: `${PEOPLE.diego.reg} | ${PEOPLE.diego.rqe}`,
    medicalSpecialty: 'Cardiovascular',
    image: SITE.url + '/assets/img/dr-diego.webp',
    worksFor: { '@id': SITE.url + '/#clinica' },
  },
];

export default {
  path: '/corpo-clinico/',
  file: 'corpo-clinico/index.html',
  nav: 'corpo-clinico',
  title: 'Corpo Clínico | CORA Medicina e Odontologia',
  description:
    'Conheça a Dra. Rafaely (cirurgiã-dentista, ortodontista) e o Dr. Diego (médico cardiologista), profissionais da CORA em São Luís – MA.',
  jsonld: [clinicLD(), ...peopleLD, breadcrumbLD(BC)],
  body: `
<section class="phero phero--text">
  <div class="wrap">
    ${crumbs(BC)}
    <h1 class="h1 h1--md rv">Conheça nossos <em>profissionais.</em></h1>
    <p class="phero__lead rv" style="--d:.08s">Experiência, conhecimento e atenção individualizada à sua saúde.</p>
  </div>
  ${pulseSmile('phero__pulse')}
</section>

<section class="sec prof" id="${PEOPLE.rafaely.id}">
  <div class="wrap prof__grid">
    <div class="prof__photo prof__photo--grey rv">${img('dra-rafaely', PEOPLE.rafaely.name + ', cirurgiã-dentista', { eager: true, sizes: '(min-width:900px) 460px, 86vw', pos: '50% 15%' })}</div>
    <div class="prof__copy">
      <p class="person__spec rv">${ic('tooth')}Odontologia</p>
      <h2 class="h2 h2--md rv" style="--d:.06s">${PEOPLE.rafaely.name}</h2>
      <p class="person__reg rv" style="--d:.1s">${PEOPLE.rafaely.role} <i>|</i> ${PEOPLE.rafaely.reg}</p>
      <p class="rv" style="--d:.14s">Graduada em Odontologia pelo UNICEUMA em 2008, especialista em Ortodontia, com formação em Odontologia Hospitalar e Laserterapia, atualmente cursando especialização em Endodontia.</p>
      <p class="rv" style="--d:.18s">Possui experiência em atendimento clínico e hospitalar, incluindo atuação em Unidade de Terapia Intensiva (UTI), com foco no atendimento humanizado, na saúde bucal e no cuidado individualizado dos pacientes.</p>
      <ul class="tags rv" style="--d:.22s"><li>Ortodontia</li><li>Odontologia Hospitalar</li><li>Laserterapia</li><li>Endodontia (em formação)</li></ul>
      <div class="rv" style="--d:.26s">${btn({ label: 'Agendar atendimento odontológico', kind: 'rafaely', variant: 'primary', icon: 'tooth' })}</div>
    </div>
  </div>
</section>

<section class="sec prof prof--alt" id="${PEOPLE.diego.id}">
  <div class="wrap prof__grid prof__grid--rev">
    <div class="prof__photo prof__photo--sand rv">${img('dr-diego', PEOPLE.diego.name + ', médico cardiologista', { sizes: '(min-width:900px) 460px, 86vw', pos: '50% 12%' })}</div>
    <div class="prof__copy">
      <p class="person__spec rv">${ic('heart')}Cardiologia</p>
      <h2 class="h2 h2--md rv" style="--d:.06s">${PEOPLE.diego.name}</h2>
      <p class="person__reg rv" style="--d:.1s">${PEOPLE.diego.role} <i>|</i> ${PEOPLE.diego.reg} <i>|</i> ${PEOPLE.diego.rqe}</p>
      <p class="rv" style="--d:.14s">Atua na prevenção, diagnóstico e tratamento das doenças cardiovasculares, oferecendo acompanhamento cardiológico individualizado, com foco na saúde do coração, prevenção de doenças e qualidade de vida.</p>
      <ul class="tags rv" style="--d:.18s"><li>Prevenção</li><li>Diagnóstico</li><li>Acompanhamento cardiovascular</li></ul>
      <div class="rv" style="--d:.22s">${btn({ label: 'Agendar atendimento cardiológico', kind: 'diego', variant: 'primary', icon: 'heart' })}</div>
    </div>
  </div>
</section>
`,
};
