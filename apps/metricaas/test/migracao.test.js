// Migração do metricaas.com.br do strat-lps para o app (WEB-36): o HTML das páginas mora em src/html/ e o kit põe o
// <head> de SEO e o <Tracking>. Estes testes garantem que nada de tracking volte colado à mão, que todo arquivo
// citado exista no app e que os 301 da casa antiga continuem (a política e os termos sem barra estão cadastrados no
// app da Meta e na aprovação da API do Google Ads). Os do dist/ rodam depois do `pnpm build` (CI e `pnpm checar`);
// sem o dist/, ficam como pulados.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP = join(dirname(fileURLToPath(import.meta.url)), '..');
const HTML = join(APP, 'src/html');
const DIST = join(APP, 'dist');
const fragmentos = readdirSync(HTML).filter((f) => f.endsWith('.html'));
const ler = (f) => readFileSync(join(HTML, f), 'utf8');
const PAGINAS = ['home', 'politica-de-privacidade', 'termos-de-uso'];

test('as três páginas migradas têm head e corpo', () => {
  for (const p of PAGINAS) {
    assert.ok(fragmentos.includes(`${p}.head.html`), `${p}.head.html`);
    assert.ok(fragmentos.includes(`${p}.corpo.html`), `${p}.corpo.html`);
  }
});

test('nenhum script de tracking colado no HTML: tudo vem do <Tracking> do kit', () => {
  const proibidos = [/tracking\.stratacademy\.com\.br\/sa/, /t\.metricaas\.com\.br\/m\.js/, /connect\.facebook\.net/, /googletagmanager/, /\bfbq\s*\(/, /\bgtag\s*\(/, /\/u\/script\.js/];
  for (const f of fragmentos) for (const re of proibidos) assert.doesNotMatch(ler(f), re, `${f}: ${re}`);
});

test('as tags que o kit gera não se repetem no head da página', () => {
  const doKit = [/<title>/, /name="description"/, /rel="canonical"/, /property="og:/, /name="twitter:card"/, /name="viewport"/, /charset=/];
  for (const f of fragmentos.filter((f) => f.endsWith('.head.html'))) for (const re of doKit) assert.doesNotMatch(ler(f), re, `${f}: ${re}`);
});

test('nenhum link sem destino (href="#") e o WhatsApp escrito no HTML', () => {
  for (const f of fragmentos) assert.doesNotMatch(ler(f), /href="#"/, f);
  const was = [...ler('home.corpo.html').matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)].map((m) => m[1]);
  assert.equal(was.length, 6);
  for (const href of was) assert.match(href, /^https:\/\/wa\.me\/554791658478\?text=/);
});

test('todo arquivo do próprio site citado nas páginas existe em public/', () => {
  for (const f of fragmentos) {
    const html = ler(f);
    const caminhos = [...html.matchAll(/(?:src|href)="\/((?:midia|css)\/[^"?#]+)|url\('\/((?:midia|css)\/[^')?#]+)/g)].map((m) => m[1] ?? m[2]);
    assert.ok(caminhos.length > 0 || !f.startsWith('home'), `${f}: nenhum arquivo citado`);
    for (const c of caminhos) assert.ok(existsSync(join(APP, 'public', c)), `${f}: ${c} não existe em public/`);
  }
});

test('nenhum caminho relativo da casa antiga (images/, legal.css, política e termos sem barra)', () => {
  for (const f of fragmentos) {
    const html = ler(f);
    assert.doesNotMatch(html, /(?:src|href)="images\/|url\('images\//, `${f}: images/`);
    assert.doesNotMatch(html, /href="legal\.css"/, `${f}: legal.css`);
    assert.doesNotMatch(html, /href="\/?(?:politica-de-privacidade|termos-de-uso)(?:\.html)?(?:#[^"]*)?"/, `${f}: link sem barra`);
  }
});

test('_redirects: 301 da política e dos termos sem barra, das imagens e do CSS', () => {
  const regras = readFileSync(join(APP, 'public/_redirects'), 'utf8')
    .split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.trim().split(/\s+/));
  const tem = (de, para) => assert.ok(regras.some(([a, b, c]) => a === de && b === para && c === '301'), `${de} → ${para}`);
  tem('/politica-de-privacidade', '/politica-de-privacidade/');
  tem('/politica-de-privacidade.html', '/politica-de-privacidade/');
  tem('/termos-de-uso', '/termos-de-uso/');
  tem('/termos-de-uso.html', '/termos-de-uso/');
  tem('/images/icon.png', '/midia/logo/metricaas.png');
  tem('/images/*', '/midia/:splat');
  tem('/legal.css', '/css/legal.css');
  // a regra do ícone vem antes da genérica (no Pages vale a primeira que casa)
  assert.ok(regras.findIndex(([a]) => a === '/images/icon.png') < regras.findIndex(([a]) => a === '/images/*'));
  for (const [a, b] of regras) assert.notEqual(a, b);
  // todo destino /midia/ do splat existe para as imagens que a casa antiga servia
  for (const img of ['logo.png', 'ctafinal.webp', 'hero-people.webp', 'hero-mobile.webp']) {
    assert.ok(existsSync(join(APP, 'public/midia', img)), img);
  }
});

const pagina = (c) => readFileSync(join(DIST, c, 'index.html'), 'utf8');
const semDist = !existsSync(join(DIST, 'index.html')) && 'sem dist/: rode pnpm build antes';

test('dist: título e cartão de compartilhamento da home nova (APP-27) e os das páginas legais', { skip: semDist }, () => {
  const home = pagina('');
  assert.match(home, /<title>Metricaas: atribuição de leads de WhatsApp \+ CRM<\/title>/);
  assert.match(home, /<meta property="og:title" content="Metricaas: saiba qual anúncio virou venda no seu WhatsApp">/);
  assert.match(home, /<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">/);
  assert.match(home, /<meta name="twitter:title" content="Metricaas: saiba qual anúncio virou venda no seu WhatsApp"/);
  assert.match(home, /<meta name="twitter:image" content="https:\/\/metricaas\.com\.br\/og\.png"/);
  assert.match(home, /<meta property="og:image" content="https:\/\/metricaas\.com\.br\/og\.png">/);
  assert.match(home, /<link rel="canonical" href="https:\/\/metricaas\.com\.br\/">/);
  const pol = pagina('politica-de-privacidade');
  assert.match(pol, /<title>Política de Privacidade — Metricaas<\/title>/);
  assert.match(pol, /<link rel="canonical" href="https:\/\/metricaas\.com\.br\/politica-de-privacidade\/">/);
  assert.match(pol, /id="exclusao-de-dados"/);
  const termos = pagina('termos-de-uso');
  assert.match(termos, /<link rel="canonical" href="https:\/\/metricaas\.com\.br\/termos-de-uso\/">/);
});

// Como no ar em 17/11/2026: Rastro metricaas e Umami (proxy /u/) nas três páginas; sem m.js (o site não tem workspace).
test('dist: os scripts de tracking são os mesmos da produção', { skip: semDist }, () => {
  const scripts = (html) => [...html.matchAll(/<script[^>]*\bsrc="([^"]+)"[^>]*>/g)].map((m) => m[0]);
  const esperado = [
    '<script defer src="https://tracking.stratacademy.com.br/sa?product=metricaas">',
    '<script defer src="/u/script.js" data-website-id="0cb0209b-6da9-4492-82a7-615b112f1f31">',
  ];
  for (const c of ['', 'politica-de-privacidade', 'termos-de-uso']) assert.deepEqual(scripts(pagina(c)), esperado, c || 'home');
});

// Home nova (APP-27): o FAQPage sai das perguntas visíveis e o produto entra como SoftwareApplication.
test('dist: FAQPage igual às perguntas visíveis e JSON-LD do produto', { skip: semDist }, () => {
  const home = pagina('');
  const blocos = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((b) => JSON.parse(b[1]));
  const tipos = blocos.map((b) => b['@type']);
  for (const t of ['ProfessionalService', 'WebSite', 'WebPage', 'SoftwareApplication', 'FAQPage']) assert.ok(tipos.includes(t), t);
  // Versão de SEO e GEO do Jhonathan (APP-27, 08/12/2026): a marca sem o Grupo Strat, com contato, CNPJ e o endereço
  // da Rua Aubé, 777, e nenhum nome de pessoa na home.
  const org = blocos.find((b) => b['@type'] === 'ProfessionalService');
  assert.equal(org.parentOrganization, undefined);
  assert.equal(org.address.streetAddress, 'Rua Aubé, 777, Boa Vista');
  assert.equal(org.taxID, '54.740.945/0001-79');
  assert.equal(org.openingHoursSpecification[0].opens, '08:00');
  assert.match(home, /atendimento seg\. a sex\., 8h às 18h/);
  assert.equal(org.contactPoint.url, 'https://wa.me/554791658478');
  assert.doesNotMatch(home, /GABRIEL|Bocardo|Grupo Strat|Expedicion/i);
  assert.match(home, /href="https:\/\/www\.google\.com\/maps\/search\/\?api=1&amp;query=Rua%20Aub/);
  const limpa = (h) => h.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const visiveis = [...ler('home.corpo.html').matchAll(/<details><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)]
    .map(([, q, a]) => [limpa(q), limpa(a)]);
  const faq = blocos.find((b) => b['@type'] === 'FAQPage').mainEntity.map((q) => [q.name, q.acceptedAnswer.text]);
  assert.ok(visiveis.length >= 5);
  assert.deepEqual(faq, visiveis);
  assert.equal((home.match(/<h1[\s>]/g) || []).length, 1);
  for (const img of home.match(/<img\b[^>]*>/g) || []) assert.match(img, /\balt="[^"]+"/, img);
});

// llms.txt da versão de SEO e GEO do Jhonathan (APP-27, 08/12/2026): o kit monta com o resumo, o painel, o que o
// Metricaas faz e as perguntas do cadastro da marca, sem "Outras marcas do Grupo Strat".
test('dist: llms.txt com o resumo, as seções e o endereço do Metricaas, sem o Grupo Strat', { skip: semDist }, () => {
  const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  assert.match(llms, /^# Metricaas\n\n> Plataforma de atribuição de leads de WhatsApp \+ CRM/);
  assert.match(llms, /\nPainel: https:\/\/app\.metricaas\.com\.br\/\n/);
  assert.match(llms, /\nEndereço: Rua Aubé, 777, Boa Vista, Joinville\/SC, 89205-000\nHorário: seg\. a sex\., 8h às 18h\n/);
  assert.match(llms, /\n## O que o Metricaas faz\n\n- Atribuição de leads de WhatsApp/);
  assert.match(llms, /\n## Perguntas frequentes\n\n- O Metricaas já está disponível\?/);
  assert.ok(llms.indexOf('## Perguntas frequentes') < llms.indexOf('## Páginas'));
  assert.doesNotMatch(llms, /Grupo Strat|StratAI|Strat Academy|GABRIEL/i);
});
