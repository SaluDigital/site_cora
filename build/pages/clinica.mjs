import { SITE, ic, img, btn, pulseSmile } from '../lib/site.mjs';
import { clinicLD, crumbs, breadcrumbLD } from '../lib/layout.mjs';
import { gallery } from '../lib/blocks.mjs';

const BC = [{ label: 'Início', href: '/' }, { label: 'A Clínica', href: '/a-clinica/' }];

const values = [
  'Ética e responsabilidade profissional.',
  'Respeito às necessidades individuais.',
  'Atendimento humanizado.',
  'Integração entre especialidades.',
  'Compromisso com a saúde e a qualidade de vida.',
];

export default {
  path: '/a-clinica/',
  file: 'a-clinica/index.html',
  nav: 'clinica',
  title: 'A Clínica | CORA Medicina e Odontologia – São Luís',
  description:
    'Conheça a CORA, no Monte Castelo, em São Luís – MA: Cardiologia e Odontologia em um só espaço, com atendimento humanizado e visão integrada da saúde.',
  jsonld: [clinicLD(), breadcrumbLD(BC)],
  body: `
<section class="phero">
  <div class="wrap phero__grid">
    <div class="phero__copy">
      ${crumbs(BC)}
      <h1 class="h1 h1--md rv">Conheça a <em>CORA</em> Medicina e Odontologia.</h1>
      <h2 class="phero__sub rv" style="--d:.08s">Duas especialidades conectadas pelo cuidado com você.</h2>
      <p class="rv" style="--d:.14s">Localizada no bairro Monte Castelo, em São Luís, a CORA reúne Cardiologia e Odontologia em um único espaço, oferecendo atendimento humanizado, individualizado e uma visão integrada da saúde.</p>
      <p class="rv" style="--d:.2s">Nossa proposta é proporcionar mais praticidade para os pacientes, reunindo consultas, exames e tratamentos em uma estrutura moderna e acolhedora.</p>
    </div>
    <div class="phero__media rv" style="--d:.1s">
      <div class="frame frame--petal-l">${img('fachada', 'Fachada da CORA Medicina e Odontologia no Monte Castelo, São Luís', { eager: true, sizes: '(min-width:900px) 46vw, 92vw', pos: '45% 50%' })}</div>
    </div>
  </div>
  ${pulseSmile('phero__pulse')}
</section>

<section class="sec mv">
  <div class="wrap mv__grid">
    <div class="mv__mission rv">
      <p class="eyebrow eyebrow--light"><span>01</span>Nossa missão</p>
      <p class="mv__quote">Promover saúde e qualidade de vida por meio de um atendimento responsável, acessível e atento às necessidades de cada paciente.</p>
    </div>
    <div class="mv__values rv" style="--d:.12s">
      <h2 class="h3">Nossos valores</h2>
      <ul class="checks">
${values.map((v) => `        <li>${ic('check')}<span>${v}</span></li>`).join('\n')}
      </ul>
    </div>
  </div>
</section>

<section class="sec diff">
  <div class="wrap diff__in">
    <div class="diff__icon rv">${ic('integra')}</div>
    <div class="diff__copy">
      <p class="eyebrow rv"><span>02</span>Nosso diferencial</p>
      <h2 class="h2 rv" style="--d:.08s">Cardiologia e Odontologia, <em>integradas.</em></h2>
      <p class="rv" style="--d:.14s">A integração entre Cardiologia e Odontologia permite ampliar o cuidado oferecido aos pacientes, com possibilidade de avaliação cardiovascular pré-operatória e acompanhamento cardiológico durante procedimentos cirúrgicos odontológicos, quando indicado.</p>
    </div>
  </div>
</section>

<section class="sec space">
  <div class="wrap">
    <header class="sec-head sec-head--row">
      <div>
        <p class="eyebrow rv"><span>03</span>Nossa estrutura</p>
        <h2 class="h2 rv" style="--d:.08s">Um espaço pensado para <em>receber você.</em></h2>
      </div>
      <p class="sec-head__p rv" style="--d:.14s">Fotografias reais da CORA: recepção, consultórios e equipamentos.</p>
    </header>
    ${gallery()}
    <div class="center-cta rv">${btn({ label: 'Agendar atendimento', kind: 'geral', variant: 'primary', icon: 'wa' })}</div>
  </div>
</section>
`,
};
