# apps/metricaas · metricaas.com.br

Site do Metricaas no Cloudflare Pages (projeto `metricaas`, prévia em https://metricaas.pages.dev). Migrado do
`strat-lps` (`lps/metricaas`, branch `master`, commit 05ca028) no WEB-36, em 17/11/2026, **sem mudar texto, layout nem
tracking**, no mesmo molde da StratAI (WEB-32). O produto (`app.` e `go.metricaas.com.br`) continua no Easypanel e a
documentação (`docs.metricaas.com.br`) no Mintlify: nada disso mora aqui.

| Página | Arquivo | Linha do catálogo | Tracking (pelo `<Tracking>` do kit) |
|---|---|---|---|
| `/` | `src/pages/index.astro` + `src/html/home.*.html` | `metricaas` | Rastro `metricaas` (consentMode `off`) e Umami |
| `/politica-de-privacidade/` | `src/pages/politica-de-privacidade/index.astro` + `src/html/politica-de-privacidade.*.html` | `metricaas-politica-de-privacidade` | Rastro `metricaas` e Umami (como no ar) |
| `/termos-de-uso/` | `src/pages/termos-de-uso/index.astro` + `src/html/termos-de-uso.*.html` | `metricaas-termos-de-uso` | Rastro `metricaas` e Umami (como no ar) |

Sem `m.js` do MetricaaS e sem formulário: o site do produto não mede os próprios leads pelo MetricaaS (o contato é o
WhatsApp). Ligar isso é outro item.

## Home nova (APP-27, 07/12/2026)
A home migrada no WEB-36 foi trocada pela LP nova (item APP-27 do app interno, prévia aprovada pelo Jhonathan; o
desenho saiu de `dev_ops/LPNova-MetricaaS` e passou pelo motor de SEO + GEO do Rankeia na Web). Política e termos não mudaram.

| O quê | Como ficou |
|---|---|
| Texto e layout | Hero "Saiba qual anúncio virou venda no seu WhatsApp.", trilha do lead, ciclo anúncio → conversa → venda → Meta/Google, painel de atribuição (dados marcados como ilustrativos), recursos, agências, Google Ads, depoimentos em vídeo (os mesmos 4 do YouTube da home anterior), 8 perguntas e CTA. Animações respeitam "reduzir movimento". |
| SEO | Título "Metricaas: atribuição de leads de WhatsApp + CRM" (48 caracteres) e descrição de 149; o kit põe canonical, robots, Open Graph e o JSON-LD da marca. |
| GEO | `index.astro` acrescenta o JSON-LD `SoftwareApplication` e o `FAQPage` montado das perguntas visíveis do corpo (o texto é sempre o mesmo; o teste compara). O llms.txt do kit pega o título e a descrição novos sozinho. |
| WhatsApp | Os 6 links `wa.me/554791658478?text=` escritos no HTML (o script só refaz a mensagem); antes do JavaScript o Google e as IAs já veem o contato. |
| Tracking | Sem mudança: Rastro `metricaas` e Umami pelo `<Tracking>` e os mesmos `data-strat-cta` (header, hero, final, footer, final-mobile). Nenhum script de terceiro novo. |
| Imagens | `public/midia/logo-wide.png` (logo do topo e do rodapé) é o único arquivo novo; `og.png` é o mesmo. As imagens antigas ficam para os 301 de `/images/*`. |
| Marca | O rodapé deixou de citar a Strat (marca aposentada para fora desde 30/11/2026); o JSON-LD da marca vem do kit, sem mudança. A frase "desde setembro de 2026" sobre o comercial saiu por não ter fonte escrita (regra 4). |

### SEO e GEO da versão local (APP-27, 08/12/2026)
O #82 levou só o título, a descrição e o JSON-LD do produto e do FAQ: o llms.txt, o robots e o JSON-LD da marca
continuaram os genéricos do kit. Este PR traz o resto da versão que o Jhonathan fechou em `dev_ops/LPNova-MetricaaS`
(90/100 no Rankeia na Web), com o endereço da Rua Aubé, 777 e sem o nome do titular no rodapé e no SEO.

| O quê | Onde mora |
|---|---|
| Resumo, painel, horário, "O que o Metricaas faz" e perguntas do llms.txt; tipo ProfessionalService, descrição, contato, CNPJ, endereço, horário (seg. a sex., 8h às 18h) e `semGrupo` do JSON-LD da marca | `packages/kit/src/marcas.js`, entrada `metricaas` |
| WebSite e WebPage (ligados a `#organizacao` e `#produto`) e o `previaAmpla` do robots | `src/pages/index.astro` |
| twitter:title, twitter:description e twitter:image | `src/html/home.head.html` |
| Rodapé com CNPJ, Rua Aubé, 777 (link do Google Maps) e o horário | `src/html/home.corpo.html` |

A razão social com o nome do titular continua na Política de Privacidade e nos Termos de Uso: é a identificação do
controlador dos dados (LGPD) e a que está cadastrada no app da Meta; mudar ali é outra decisão.

## Como as páginas migradas são montadas
- O HTML de cada página está em `src/html/<página>.head.html` (favicon, cor do tema, fonte, `<style>` ou o CSS das
  páginas legais) e `src/html/<página>.corpo.html` (o `<body>` inteiro). Para mudar texto, é editar ali.
- O `.astro` passa título, descrição e cartão de compartilhamento ao `Layout` do kit, que gera `<title>`, description,
  canonical, robots, Open Graph, JSON-LD da marca e o `<Tracking>` da linha do catálogo. Por isso o HTML não tem
  nenhuma dessas tags (o teste `test/migracao.test.js` barra se voltarem).
- Imagens em `public/midia/` (as mesmas do `strat-lps`), a imagem de compartilhamento em `public/og.png` (o mesmo
  endereço de antes, que o `marcas.js` do kit já usa) e o CSS das páginas legais em `public/css/legal.css`.

## O que mudou em relação ao strat-lps (e por quê)
| Mudança | Por quê |
|---|---|
| A tag do Rastro saiu do fim do `<body>` e entra no `<head>` pelo kit, com `defer`; o Umami, que o servidor do `strat-lps` injetava, também vem do kit | regra dura 2 (tracking só pelo `<Tracking>`). Mesmo `src` (`/sa?product=metricaas`) e mesmo website do Umami |
| `/politica-de-privacidade` e `/termos-de-uso` ganharam barra no fim; os links internos apontam para a forma com barra | padrão de URL do repositório; a forma antiga (e a `.html`) responde 301 (`public/_redirects`). A política sem barra está cadastrada no app da Meta (Tech Provider) e na aprovação da API do Google Ads: o 301 mantém a âncora (`#exclusao-de-dados`) |
| `images/` virou `/midia/` e `legal.css` virou `/css/legal.css`, com caminho absoluto | padrão de pastas do repositório; com a barra no fim, o caminho relativo deixaria de achar o arquivo. `/images/*` e `/legal.css` respondem 301 |
| O favicon (`images/icon.png`) é o mesmo arquivo do logotipo do JSON-LD (`/midia/logo/metricaas.png`, WEB-77) e passa a vir de lá | um arquivo só; `/images/icon.png` responde 301 para ele |
| O logotipo do topo e do rodapé da home era `href="#"` e virou `href="/"` | a checagem `seo` barra `href="#"`; o destino é o mesmo (o início) |
| O link "política" da resposta sobre o Google Ads (`politica-de-privacidade.html`) aponta para `/politica-de-privacidade/` | mesma página, sem passar pelo 301 |
| `<meta name="robots" content="index, follow">`, `og:locale`, `og:site_name` e o JSON-LD do Metricaas no `<head>` | o kit põe em toda página |
| `robots.txt` e `sitemap.xml` saem do kit, não do arquivo da pasta antiga | o kit é a única fonte (`docs/padroes.md`); o sitemap passa a listar as URLs com barra |

O texto citado na seção 10 da política ("Endereço permanente desta seção": `https://metricaas.com.br/politica-de-privacidade#exclusao-de-dados`)
não mudou: a regra é não mexer no texto na migração, e esse endereço continua funcionando pelo 301.

## Redirecionamentos (`public/_redirects`)
`/politica-de-privacidade` e `.html` → `/politica-de-privacidade/`; `/termos-de-uso` e `.html` → `/termos-de-uso/`;
`/images/icon.png` → `/midia/logo/metricaas.png`; `/images/*` → `/midia/:splat`; `/legal.css` → `/css/legal.css`.
Todos 301, com a query junto.

## Desempenho
As três páginas passam no orçamento do Lighthouse sem exceção desde o WEB-107 (18/11/2026). Medição no build servido
com gzip, Lighthouse em celular, 3 vezes cada, tracking bloqueado como na CI:

| | Antes (fonte do Google) | Depois |
|---|---|---|
| Home | 88 a 92, LCP 2,7 a 3,8 s | 99, LCP 2,0 s, CLS 0 |
| Política | 90, LCP 2,6 s, CLS 0,099 | 100, LCP 1,7 s, CLS 0 |
| Termos | 93 a 99, LCP 1,6 a 2,6 s | 100, LCP 1,7 s, CLS 0 |

O que mudou, sem mudar texto, layout nem tracking:
- **Inter do próprio app.** A folha do Google Fonts saiu da home e o `@import` dela saiu do `css/legal.css` (nas páginas
  legais ela só era descoberta depois do CSS). A Inter vem de `public/fontes/inter-latin.woff2`, o mesmo arquivo
  variável, subset latin, que o Google servia (um arquivo cobre os pesos 400 a 900), com `font-display: swap`, preload
  nas três páginas e a licença OFL ao lado. O CLS de 0,099 da política (índice `nav.toc`) era a troca tardia da fonte.
- **Fundo do topo (`.hero-bg`) segue pelo CSS.** Ele é o LCP da home, mas o CSS está no próprio HTML, então a imagem já
  é descoberta cedo. Preload por largura (`hero-mobile.webp` até 720 px, `hero-people.webp` acima) foi medido: com
  `fetchpriority="high"` o LCP piorou para 3,5 s (a imagem de 279 KB disputa a banda com a fonte); sem ele ficou igual
  (2,0 s). Por isso não entrou.
