import { SITE, ic, waAttrs } from '../lib/site.mjs';
import { crumbs, breadcrumbLD } from '../lib/layout.mjs';

const BC = [{ label: 'Início', href: '/' }, { label: 'Política de Privacidade', href: '/politica-de-privacidade/' }];

// ATENÇÃO: texto-base de adequação à LGPD. Deve ser revisado/validado pelo jurídico da clínica antes da publicação.
export default {
  path: '/politica-de-privacidade/',
  file: 'politica-de-privacidade/index.html',
  nav: '',
  title: 'Política de Privacidade | CORA Medicina e Odontologia',
  description: 'Saiba como a CORA Medicina e Odontologia trata dados pessoais e cookies neste site, em conformidade com a Lei Geral de Proteção de Dados (LGPD).',
  jsonld: [breadcrumbLD(BC)],
  body: `
<section class="phero phero--text phero--slim">
  <div class="wrap">
    ${crumbs(BC)}
    <h1 class="h1 h1--md rv">Política de <em>Privacidade.</em></h1>
    <p class="phero__lead rv" style="--d:.08s">Transparência sobre como tratamos os dados de quem visita nosso site. Última atualização: dezembro de 2026.</p>
  </div>
</section>

<section class="sec prose-sec">
  <div class="wrap">
    <div class="prose">
      <h2>1. Quem somos</h2>
      <p>Este site é operado pela <strong>${SITE.name}</strong>, CNPJ ${SITE.cnpj}, com sede na ${SITE.street} – ${SITE.district}, ${SITE.city} – ${SITE.uf}, CEP ${SITE.cep}. Para os fins da Lei nº 13.709/2018 (LGPD), a CORA é a controladora dos dados pessoais tratados por meio deste site.</p>

      <h2>2. Quais dados coletamos</h2>
      <p>Este site é informativo e <strong>não possui formulários de cadastro nem coleta dados de saúde</strong>. Os dados tratados são:</p>
      <ul>
        <li><strong>Dados de navegação e cookies</strong> (endereço IP, tipo de navegador e dispositivo, páginas visitadas, tempo de permanência e origem do acesso), coletados por ferramentas de análise somente se você aceitar os cookies.</li>
        <li><strong>Interações com os botões de WhatsApp</strong> (por exemplo, qual botão foi clicado), registradas de forma agregada, sem conteúdo de conversas.</li>
        <li><strong>Dados que você nos envia voluntariamente</strong> ao conversar conosco pelo WhatsApp ou Instagram, que seguem também as políticas dessas plataformas.</li>
      </ul>

      <h2>3. Para que usamos os dados</h2>
      <ul>
        <li>Entender como o site é utilizado e melhorar o conteúdo e a experiência de navegação.</li>
        <li>Medir a eficiência da divulgação da clínica.</li>
        <li>Responder às suas mensagens e agendar atendimentos, quando você nos procura.</li>
      </ul>
      <p>As bases legais utilizadas são o <strong>consentimento</strong> (cookies de análise e mensuração) e a <strong>execução de procedimentos preliminares a contrato</strong> a pedido do titular (agendamento por WhatsApp).</p>

      <h2>4. Cookies</h2>
      <p>Usamos o Google Tag Manager e o Google Analytics 4 para estatísticas de uso. Eles <strong>só são carregados depois que você aceita</strong> o aviso de cookies. Você pode recusar ou mudar sua escolha a qualquer momento em “Preferências de cookies”, no rodapé do site. Também é possível bloquear cookies nas configurações do navegador.</p>

      <h2>5. Compartilhamento</h2>
      <p>Não vendemos dados pessoais. Os dados podem ser tratados por prestadores que viabilizam o site e a comunicação, como Google (análise e Google Maps incorporado na página de contato) e Meta (WhatsApp e Instagram), conforme suas próprias políticas. Esses serviços podem envolver transferência internacional de dados.</p>

      <h2>6. Por quanto tempo guardamos</h2>
      <p>Os dados de análise são mantidos pelo período definido nas configurações das ferramentas de mensuração e eliminados quando deixam de ser necessários. Mensagens de atendimento são mantidas pelo tempo necessário ao atendimento e ao cumprimento de obrigações legais e regulatórias.</p>

      <h2>7. Seus direitos</h2>
      <p>Nos termos do art. 18 da LGPD, você pode solicitar confirmação de tratamento, acesso, correção, anonimização, portabilidade, eliminação, informação sobre compartilhamento e revogação do consentimento. Para exercer seus direitos, fale conosco pelo <a ${waAttrs('geral')}>WhatsApp ${SITE.phoneDisplay}</a>. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>

      <h2>8. Segurança</h2>
      <p>Adotamos medidas técnicas e organizacionais para proteger as informações, incluindo conexão segura (HTTPS) em todo o site.</p>

      <h2>9. Atualizações</h2>
      <p>Esta política pode ser atualizada para refletir mudanças legais ou no funcionamento do site. A data da última revisão está indicada no topo desta página.</p>
    </div>
  </div>
</section>
`,
};
