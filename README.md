# Site CORA Medicina e Odontologia

Site institucional estático (HTML/CSS/JS puros, **zero dependências**) de
`coramedicinaeodontologia.com.br`. Um pequeno gerador em Node monta as páginas a partir de
templates, para que cabeçalho, rodapé, SEO e links de WhatsApp fiquem sempre consistentes.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run build` | Gera o site completo em `dist/` (páginas, `sitemap.xml`, `robots.txt`) |
| `npm run dev` | Gera e serve em http://localhost:4173 |
| `npm run images` | Reotimiza as fotos de `source-images/` para WebP (requer Python + Pillow) |

Node 18+. Deploy na Vercel: o `vercel.json` já define build, saída (`dist`), URLs limpas com barra final e cabeçalhos.

## Estrutura

```
build/                 gerador
  lib/site.mjs         ⚙ configuração (CNPJ, telefone, GTM, mensagens de WhatsApp) + ícones
  lib/layout.mjs       <head>/SEO, cabeçalho, rodapé, WhatsApp flutuante, cookies
  lib/blocks.mjs       galeria, mapa/endereço
  pages/*.mjs          conteúdo (copy) de cada página
src/assets/            css, js, fontes (self-hosted) e imagens WebP
source-images/         fotos originais
```

Para mudar **textos**, edite `build/pages/<página>.mjs`. Para mudar **telefone, GTM, endereço
ou mensagens do WhatsApp**, edite `build/lib/site.mjs`.

## Decisões de design

- **Paleta**: azul-petróleo `#244653`, branco/creme e areia como apoio. Vermelho (`--pulse`) existe
  apenas no tema `data-theme="cardio"` (linha de pulso e ponto do coração na página de Cardiologia).
  Odontologia e demais páginas não usam vermelho.
- **Assinatura visual**: a linha que começa como batimento cardíaco e termina em sorriso, e as molduras em "pétala"/arco.
- **Tipografia**: Fraunces (títulos) + Figtree (texto), hospedadas localmente (sem requisição ao Google Fonts).
- **WhatsApp**: mensagens específicas por especialidade; nas páginas de Odontologia/Cardiologia o botão do cabeçalho
  e o flutuante vão direto à especialidade; nas demais, abrem um seletor.

## SEO / LGPD

- `title`, `description`, canonical e Open Graph individuais; H1 único por página; JSON-LD (`MedicalClinic`/`Dentist`,
  `Physician`, `BreadcrumbList`); `sitemap.xml` e `robots.txt` gerados.
- **GTM/GA4 só carregam após o aceite** do banner de cookies (Consent Mode). Cliques no WhatsApp viram o evento
  `whatsapp_click` no `dataLayer` (`wa_service`, `wa_section`, `page_path`).

## Pendências para publicar

- [ ] Confirmar o container GTM em `SITE.gtm` (hoje o mesmo das LPs: `GTM-KXRMT28K`) e configurar a tag GA4 dentro dele.
- [ ] Validar o texto da **Política de Privacidade** com o jurídico (é um texto-base de LGPD).
- [ ] Inserir os **registros da clínica** e responsáveis técnicos no rodapé (comentário `TODO` em `layout.mjs`), após validação.
- [ ] Na Vercel: adicionar `coramedicinaeodontologia.com.br` (principal) e `www` (redireciona sozinho, via `vercel.json`) e apontar o DNS.
- [ ] Cadastrar o domínio no **Google Search Console** e enviar `https://coramedicinaeodontologia.com.br/sitemap.xml`.
- [ ] Conferir se o caminho `/lps/` das landing pages continua servido à parte (canonicals já são distintos).
