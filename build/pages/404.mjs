import { ic, btn, pulseSmile } from '../lib/site.mjs';

export default {
  path: '/404/',
  file: '404.html',
  nav: '',
  noindex: true,
  skipSitemap: true,
  title: 'Página não encontrada | CORA Medicina e Odontologia',
  description: 'A página que você procura não foi encontrada.',
  body: `
<section class="phero phero--text nf">
  <div class="wrap">
    <p class="nf__n" aria-hidden="true">404</p>
    <h1 class="h1 h1--md">Esta página não foi <em>encontrada.</em></h1>
    <p class="phero__lead">O endereço pode ter mudado. Volte ao início ou fale com a nossa equipe.</p>
    <div class="cta-row">
      ${btn({ label: 'Ir para o início', href: '/', variant: 'primary' })}
      ${btn({ label: 'Falar pelo WhatsApp', kind: 'geral', variant: 'ghost', icon: 'wa', arrow: false })}
    </div>
  </div>
  ${pulseSmile('phero__pulse')}
</section>
`,
};
