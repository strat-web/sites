// Dados públicos de cada marca, usados no JSON-LD (<JsonLd marca>) e no Open Graph (<Seo>).
// A chave é a mesma do campo `marca` do catalogo/sites.json.
// Fonte de cada dado (regra 4 do CLAUDE.md: nada sem fonte):
// - nome, telefone e endereço: docs/seo-geo.md ("Nome, endereço e telefone iguais em todo lugar");
// - redes, e-mail e imagem: o HTML no ar em 2026-11-11 (stratai.com.br, agencia.stratai.com.br, stratacademy.com.br e
//   metricaas.com.br); o YouTube @stratacademy vem de um link da stratai.com.br.
// - privacidade: a política no ar em 2026-11-11 (link do banner de cookies do <Tracking>).
// - logo (o `logo` do JSON-LD, WEB-77): arquivo baixado em 2026-11-12 do site no ar da marca para o public/ do app, no
//   mesmo caminho da URL abaixo (fonte de cada um no PR do WEB-77 e em docs/decisoes.md). A URL fica no domínio final:
//   o arquivo sai junto das páginas deste repositório. Nunca a imagem de compartilhamento (`imagem`, og.png).
// - resumo (vai no llms.txt, WEB-18): o llms.txt no ar em 2026-11-11 (stratai.com.br, agencia.stratai.com.br e
//   stratacademy.com.br); o do Metricaas, que não tem llms.txt, é a promessa da ficha 02-empresas/metricaas/overview.md
//   do contexto-strat.
// Rede nova entra aqui com a fonte no PR. Telefone dos contratos não entra (docs/seo-geo.md).
// - Metricaas (APP-27, 08/12/2026): resumo, descrição, contato, CNPJ e as seções do llms.txt vêm da versão de SEO e
//   GEO que o Jhonathan fechou para a home nova (dev_ops/LPNova-MetricaaS, 90/100 no Rankeia na Web). O endereço é o
//   da Rua Aubé, 777 (Jhonathan, 08/12/2026). Campos opcionais que só o Metricaas usa hoje:
//   `semGrupo` (o JSON-LD sai sem parentOrganization e o llms.txt sem "Outras marcas"; a marca Strat não aparece
//   para fora desde 30/11/2026), `descricao`, `cnpj`, `areaServed` e `contato` (vão para o Organization),
//   `llmsLinhas` (linhas logo depois de "Site:") e `llmsSecoes` (Markdown antes de "## Páginas"). `horario`
//   (openingHoursSpecification do JSON-LD) e `horarioTexto` (linha "Horário:" do llms.txt): seg. a sex., 8h às 18h
//   (Jhonathan, 08/12/2026).

export const grupo = { '@type': 'Organization', name: 'Grupo Strat' };

const joinville = {
  '@type': 'PostalAddress',
  streetAddress: 'Rua Aubé, 777, Boa Vista',
  addressLocality: 'Joinville',
  addressRegion: 'SC',
  postalCode: '89205-000',
  addressCountry: 'BR',
};

export const marcas = {
  stratai: {
    tipo: 'ProfessionalService',
    nome: 'StratAI',
    resumo:
      'Empresa do Grupo Strat, de Joinville/SC (Brasil). A StratAI mapeia onde a operação de uma empresa perde tempo e dinheiro e constrói os agentes de IA que assumem esse trabalho: no WhatsApp, no CRM e nas rotinas do time.',
    url: 'https://stratai.com.br/',
    imagem: 'https://stratai.com.br/midia/og.png',
    // O ícone do site (stratai.com.br/midia/favicon/favicon-192.png): o logotipo do topo é branco sem fundo e some no
    // fundo branco em que o Google mostra o logo.
    logo: 'https://stratai.com.br/midia/logo/stratai.png',
    telefone: '+55 47 99165-8478',
    endereco: joinville,
    sameAs: ['https://www.instagram.com/strat.ai/', 'https://www.linkedin.com/company/strataibr/'],
  },
  agencia: {
    tipo: 'ProfessionalService',
    nome: 'Agência Strat',
    resumo:
      'Agência de marketing em Joinville/SC (Brasil) que junta tráfego pago, social media, conteúdo e inteligência artificial em um time só, com tudo medido no número que importa para o cliente: cliente novo. Google Partner e membro do programa Meta Business Partner.',
    url: 'https://agenciastrat.com.br/',
    imagem: 'https://agenciastrat.com.br/midia/og.png',
    // O logotipo do topo de agencia.stratai.com.br (midia/logo/strat-ag.png), no mesmo caminho.
    logo: 'https://agenciastrat.com.br/midia/logo/strat-ag.png',
    telefone: '+55 48 3199-4338',
    email: 'comercial@stratai.com.br',
    privacidade: 'https://agenciastrat.com.br/politica-de-privacidade/',
    endereco: joinville,
    sameAs: ['https://www.instagram.com/agencia.strat/'],
  },
  academy: {
    tipo: 'EducationalOrganization',
    nome: 'Strat Academy',
    resumo:
      'Tutoriais e estratégias de automação, inteligência artificial e N8N para escalar operações sem aumentar o time.',
    url: 'https://stratacademy.com.br/',
    imagem: 'https://stratacademy.com.br/og-default.png',
    // stratacademy.com.br não tem arquivo de logo (o topo é texto): o logotipo vem da LP no ar
    // mentoria.stratacademy.com.br (images/strat-logo.webp).
    logo: 'https://stratacademy.com.br/midia/logo/strat-academy.webp',
    sameAs: ['https://www.youtube.com/@stratacademy'],
  },
  metricaas: {
    // ProfessionalService, como StratAI e Agência: é o tipo de negócio local que o Google e as IAs leem para o endereço
    // da Rua Aubé (Rankeia na Web, ponto 9). O produto continua no SoftwareApplication da home.
    tipo: 'ProfessionalService',
    nome: 'Metricaas',
    resumo:
      'Plataforma de atribuição de leads de WhatsApp + CRM para gestores de tráfego e agências. O Metricaas mostra qual anúncio, conjunto e criativo do Meta ou do Google Ads trouxe cada conversa no WhatsApp, organiza os leads num CRM com funil e devolve a venda para o Meta (API de Conversões) e para o Google Ads (conversão offline), para as campanhas otimizarem por quem compra, não por quem clica.',
    descricao: 'Plataforma de atribuição de leads de WhatsApp + CRM para gestores de tráfego e agências.',
    url: 'https://metricaas.com.br/',
    imagem: 'https://metricaas.com.br/og.png',
    // O ícone do site (metricaas.com.br/images/icon.png): o logo.png do topo tem o nome em branco sem fundo.
    logo: 'https://metricaas.com.br/midia/logo/metricaas.png',
    telefone: '+55 47 9165-8478',
    endereco: joinville,
    cnpj: '54.740.945/0001-79',
    horario: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    horarioTexto: 'seg. a sex., 8h às 18h',
    areaServed: { '@type': 'Country', name: 'Brasil' },
    contato: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+55 47 9165-8478',
      url: 'https://wa.me/554791658478',
      availableLanguage: 'pt-BR',
      areaServed: 'BR',
    },
    semGrupo: true,
    sameAs: [],
    llmsLinhas: ['Painel: https://app.metricaas.com.br/'],
    llmsSecoes: [
      '## O que o Metricaas faz',
      '',
      '- Atribuição de leads de WhatsApp: guarda campanha, conjunto e criativo no instante do clique (anúncio de clique pro WhatsApp, Google Ads, link na bio ou LP) e cola essa origem na conversa. O que não veio de anúncio nem de link fica como orgânico.',
      '- CRM com funil: o lead chega com nome, origem e custo; cada venda fica ligada ao anúncio que a trouxe.',
      '- Venda de volta para o Meta: pela API de Conversões (CAPI), quando o lead avança ou fecha.',
      '- Venda de volta para o Google Ads: como conversão offline, identificada pelo gclid capturado na página. O Metricaas só lê os relatórios da conta e importa a conversão; não cria, não edita e não pausa campanhas.',
      '- WhatsApp pela API oficial (WhatsApp Cloud API): sem trocar de número e sem risco de banimento por gambiarra.',
      '- Multi-cliente para agências: cada empresa no seu espaço, a equipe com acesso por cliente.',
      '',
      '## Perguntas frequentes',
      '',
      '- O Metricaas já está disponível? Sim, em produção em app.metricaas.com.br.',
      '- Preciso trocar o número do WhatsApp? Não; conecta o número que já usa.',
      '- Quanto custa? Assinatura mensal, em real; os planos são passados na conversa pelo WhatsApp.',
    ].join('\n'),
  },
};

export function marca(chave) {
  const m = marcas[chave];
  if (!m) throw new Error(`[kit] marca desconhecida: "${chave}". Use uma de: ${Object.keys(marcas).join(', ')}`);
  return m;
}
