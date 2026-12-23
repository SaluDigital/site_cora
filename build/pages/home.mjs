import { SITE, PEOPLE, ic, img, btn, more, pulseSmile } from '../lib/site.mjs';
import { clinicLD, websiteLD } from '../lib/layout.mjs';
import { gallery, locationBlock, chip } from '../lib/blocks.mjs';

const why = [
  ['integra', 'Integração entre Medicina e Odontologia.'],
  ['clinic', 'Consultas, exames e tratamentos em um único lugar.'],
  ['care', 'Atendimento individualizado.'],
  ['monitor', 'Estrutura moderna.'],
  ['pay', 'Condições facilitadas de pagamento.'],
  ['sat', 'Atendimento aos sábados.'],
  ['park', 'Estacionamento próximo.'],
];

export default {
  path: '/',
  file: 'index.html',
  nav: 'inicio',
  title: 'CORA Medicina e Odontologia | Clínica em São Luís – MA',
  description:
    'Cardiologia e Odontologia em um só lugar, no Monte Castelo, em São Luís – MA. Consultas, exames e tratamentos com cuidado integrado e atendimento humanizado.',
  jsonld: [clinicLD(), websiteLD()],
  body: `
<!-- 01 · BANNER PRINCIPAL -->
<section class="hero">
  <img class="hero__mark" src="/assets/img/heart-petrol.svg" alt="" aria-hidden="true" width="222" height="146">
  <div class="wrap hero__grid">
    <div class="hero__copy">
      <p class="tag rv">Medicina e Odontologia em São Luís – MA</p>
      <h1 class="h1 rv" style="--d:.08s">Cuidado <em>integrado</em> para uma vida mais saudável.</h1>
      <p class="lead rv" style="--d:.16s">Cardiologia e Odontologia em um único lugar, com tecnologia, acolhimento e atenção individualizada à sua saúde.</p>
      <div class="cta-row rv" style="--d:.24s">
        ${btn({ label: 'Conheça nossa Odontologia', href: '/odontologia/', variant: 'primary', icon: 'tooth' })}
        ${btn({ label: 'Conheça nossa Cardiologia', href: '/cardiologia/', variant: 'ghost', icon: 'heart' })}
      </div>
      <ul class="facts rv" style="--d:.32s">
        ${chip('pin', 'Monte Castelo')}
        ${chip('sat', 'Atendimento aos sábados')}
        ${chip('park', 'Estacionamento próximo')}
      </ul>
    </div>
    <div class="hero__visual rv" style="--d:.12s" data-tilt>
      <span class="hero__ring" aria-hidden="true"></span>
      <div class="hero__arch">
        <figure class="hero__half">${img('dra-rafaely', PEOPLE.rafaely.name + ', cirurgiã-dentista da CORA', { eager: true, sizes: '(min-width:900px) 230px, 45vw', pos: '50% 14%' })}<figcaption><strong>Dra. Rafaely</strong><span>Odontologia</span></figcaption></figure>
        <figure class="hero__half">${img('dr-diego', PEOPLE.diego.name + ', médico cardiologista da CORA', { eager: true, sizes: '(min-width:900px) 230px, 45vw', pos: '50% 10%' })}<figcaption><strong>Dr. Diego</strong><span>Cardiologia</span></figcaption></figure>
        <span class="hero__shine" aria-hidden="true"></span>
      </div>
      <div class="hero__disc">${img('fachada', 'Fachada da CORA Medicina e Odontologia', { eager: true, low: true, sizes: '200px', pos: '40% 55%' })}</div>
    </div>
  </div>
  ${pulseSmile('hero__pulse')}
</section>

<!-- 02 · ESPECIALIDADES -->
<section class="sec spec" id="especialidades">
  <div class="wrap">
    <header class="sec-head">
      <p class="eyebrow rv"><span>01</span>Especialidades</p>
      <h2 class="h2 rv" style="--d:.08s">Encontre o cuidado que <em>você precisa.</em></h2>
    </header>
    <div class="spec__grid">
      <article class="scard scard--odonto rv">
        <div class="scard__img">${img('consultorio-odonto', 'Consultório odontológico da CORA', { sizes: '(min-width:900px) 560px, 92vw', pos: '35% 62%' })}</div>
        <div class="scard__body">
          <span class="scard__ic">${ic('tooth')}</span>
          <h3 class="h3">Odontologia</h3>
          <p>Da prevenção à reabilitação do sorriso, oferecemos tratamentos odontológicos com planejamento personalizado e atenção à saúde de cada paciente.</p>
          <a class="more more--stretch" href="/odontologia/"><span>Conheça nossos tratamentos</span>${ic('arrow')}</a>
        </div>
      </article>
      <article class="scard scard--cardio rv" style="--d:.12s">
        <div class="scard__img">${img('consultorio-cardio', 'Consultório de cardiologia da CORA', { sizes: '(min-width:900px) 560px, 92vw', pos: '50% 60%' })}</div>
        <div class="scard__body">
          <span class="scard__ic">${ic('heart')}</span>
          <h3 class="h3">Cardiologia</h3>
          <p>Consultas, exames e acompanhamento cardiovascular para cuidar da saúde do seu coração em diferentes momentos da vida.</p>
          <a class="more more--stretch" href="/cardiologia/"><span>Conheça nossos serviços</span>${ic('arrow')}</a>
        </div>
      </article>
    </div>
  </div>
</section>

<!-- 03 · SOBRE A CLÍNICA -->
<section class="sec about">
  <div class="wrap about__grid">
    <div class="about__media">
      <div class="about__a rv">${img('fachada', 'Fachada da CORA Medicina e Odontologia no Monte Castelo', { sizes: '(min-width:900px) 46vw, 92vw', pos: '45% 50%' })}</div>
      <div class="about__b rv" style="--d:.14s">${img('recepcao', 'Recepção da CORA', { sizes: '(min-width:900px) 22vw, 44vw', pos: '50% 45%' })}</div>
    </div>
    <div class="about__copy">
      <p class="eyebrow rv"><span>02</span>Sobre a clínica</p>
      <h2 class="h2 rv" style="--d:.08s">Mais do que especialidades, um cuidado que <em>conecta.</em></h2>
      <p class="rv" style="--d:.14s">A CORA nasceu com a proposta de aproximar Medicina e Odontologia, oferecendo um atendimento que considera a saúde de forma integrada.</p>
      <p class="rv" style="--d:.2s">Reunimos profissionais qualificados, estrutura moderna e atendimento humanizado em um ambiente pensado para receber você.</p>
      <div class="rv" style="--d:.26s">${more({ label: 'Conheça a CORA', href: '/a-clinica/' })}</div>
    </div>
  </div>
</section>

<!-- 04 · DIFERENCIAL COMPETITIVO -->
<section class="sec duo" id="integracao">
  <div class="wrap duo__grid">
    <div class="duo__copy">
      <p class="eyebrow eyebrow--light rv"><span>03</span>Nosso diferencial</p>
      <h2 class="h2 rv" style="--d:.08s">Seu sorriso e seu coração merecem <em>atenção.</em></h2>
      <p class="rv" style="--d:.14s">A integração entre nossas especialidades possibilita avaliação cardiovascular pré-operatória e acompanhamento cardiológico durante procedimentos cirúrgicos odontológicos, quando indicado.</p>
      <blockquote class="rv" style="--d:.2s">Um cuidado que respeita as particularidades de cada paciente.</blockquote>
      <div class="rv" style="--d:.26s">${btn({ label: 'Converse com nossa equipe', kind: 'equipe', variant: 'sand', icon: 'wa' })}</div>
    </div>
    <div class="venn rv" aria-hidden="true">
      <div class="venn__c venn__c--l"><span class="venn__ic">${ic('tooth')}</span><b>Odontologia</b></div>
      <div class="venn__c venn__c--r"><span class="venn__ic">${ic('heart')}</span><b>Cardiologia</b></div>
      <div class="venn__core"><img src="/assets/img/heart-white.svg" alt="" width="64" height="42"></div>
    </div>
  </div>
</section>

<!-- 05 · CORPO CLÍNICO -->
<section class="sec team">
  <div class="wrap">
    <header class="sec-head">
      <p class="eyebrow rv"><span>04</span>Corpo clínico</p>
      <h2 class="h2 rv" style="--d:.08s">Profissionais que <em>cuidam de pessoas.</em></h2>
    </header>
    <div class="team__grid">
      <article class="person rv">
        <a class="person__photo person__photo--grey" href="/corpo-clinico/#${PEOPLE.rafaely.id}" tabindex="-1" aria-hidden="true">${img('dra-rafaely', PEOPLE.rafaely.name + ', cirurgiã-dentista', { sizes: '(min-width:900px) 420px, 80vw', pos: '50% 18%' })}</a>
        <div class="person__txt">
          <p class="person__spec">${ic('tooth')}Odontologia</p>
          <h3 class="h3">${PEOPLE.rafaely.name}</h3>
          <p class="person__reg">${PEOPLE.rafaely.role} <i>|</i> ${PEOPLE.rafaely.reg}</p>
          <p>Especialista em Ortodontia, com experiência clínica e hospitalar e foco no atendimento humanizado.</p>
          ${more({ label: 'Conheça a profissional', href: '/corpo-clinico/#' + PEOPLE.rafaely.id })}
        </div>
      </article>
      <article class="person person--b rv" style="--d:.12s">
        <a class="person__photo person__photo--sand" href="/corpo-clinico/#${PEOPLE.diego.id}" tabindex="-1" aria-hidden="true">${img('dr-diego', PEOPLE.diego.name + ', médico cardiologista', { sizes: '(min-width:900px) 420px, 80vw', pos: '50% 14%' })}</a>
        <div class="person__txt">
          <p class="person__spec">${ic('heart')}Cardiologia</p>
          <h3 class="h3">${PEOPLE.diego.name}</h3>
          <p class="person__reg">${PEOPLE.diego.role} <i>|</i> ${PEOPLE.diego.reg} <i>|</i> ${PEOPLE.diego.rqe}</p>
          <p>Atendimento especializado em prevenção, diagnóstico e acompanhamento cardiovascular.</p>
          ${more({ label: 'Conheça o profissional', href: '/corpo-clinico/#' + PEOPLE.diego.id })}
        </div>
      </article>
    </div>
  </div>
</section>

<!-- 06 · DIFERENCIAIS -->
<section class="sec why">
  <div class="wrap why__grid">
    <header class="why__head">
      <p class="eyebrow rv"><span>05</span>Diferenciais</p>
      <h2 class="h2 rv" style="--d:.08s">Mais praticidade e acolhimento para a sua <em>saúde.</em></h2>
    </header>
    <ol class="why__list">
${why
  .map(
    ([icon, text], k) => `      <li class="rv" style="--d:${(k % 4) * 0.05}s"><span class="why__n">${String(k + 1).padStart(2, '0')}</span><p>${text}</p>${ic(icon)}</li>`
  )
  .join('\n')}
    </ol>
  </div>
</section>

<!-- 07 · ESTRUTURA -->
<section class="sec space" id="estrutura">
  <div class="wrap">
    <header class="sec-head sec-head--row">
      <div>
        <p class="eyebrow rv"><span>06</span>Nossa estrutura</p>
        <h2 class="h2 rv" style="--d:.08s">Conheça nosso <em>espaço.</em></h2>
      </div>
      <p class="sec-head__p rv" style="--d:.14s">Uma clínica moderna, tecnológica e acolhedora, preparada para oferecer uma experiência de atendimento individualizada.</p>
    </header>
    ${gallery()}
  </div>
</section>

<!-- 08 · CONVERSÃO FINAL -->
<section class="sec final" id="agendar">
  <div class="wrap">
    <div class="final__top">
      <h2 class="h2 rv">Comece hoje a cuidar da sua <em>saúde.</em></h2>
      <p class="rv" style="--d:.08s">Escolha a especialidade desejada e agende seu atendimento com nossa equipe.</p>
      <div class="cta-row cta-row--center rv" style="--d:.16s">
        ${btn({ label: 'Agendar Odontologia', kind: 'odonto', variant: 'sand', icon: 'tooth' })}
        ${btn({ label: 'Agendar Cardiologia', kind: 'cardio', variant: 'ghost-light', icon: 'heart' })}
      </div>
    </div>
    ${locationBlock()}
  </div>
</section>
`,
};
