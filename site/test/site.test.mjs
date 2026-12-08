// Testes do site gerado. Rode: npm test  (gera build com tag/URL de teste e valida dist/)
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const TAG = 'teste-20';
const SITE = 'https://exemplo.github.io/leitor';

function pages(dir = dist) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f === 'assets' ? [] : pages(p);
    return f === 'index.html' ? [p] : [];
  });
}

before(() => {
  execFileSync(process.execPath, ['build.mjs', '--prod'], {
    cwd: root, env: { ...process.env, AMAZON_TAG: TAG, SITE_URL: SITE, CONTACT: 'contato@exemplo.com' }, stdio: 'pipe',
  });
});

test('build --prod falha sem tag de afiliado', () => {
  assert.throws(() => execFileSync(process.execPath, ['build.mjs', '--prod'], {
    cwd: root, env: { ...process.env, AMAZON_TAG: '', SITE_URL: SITE, CONTACT: 'x' }, stdio: 'pipe',
  }));
  // reconstrói o build válido para os demais testes
  execFileSync(process.execPath, ['build.mjs', '--prod'], {
    cwd: root, env: { ...process.env, AMAZON_TAG: TAG, SITE_URL: SITE, CONTACT: 'contato@exemplo.com' }, stdio: 'pipe',
  });
});

test('gera todas as páginas esperadas', () => {
  const expected = ['', 'qual-kindle-comprar', 'kindle-vs-kindle-paperwhite', 'kindle-colorsoft-vale-a-pena',
    'kindle-para-estudar-pdf', 'kindle-de-presente', 'sobre', 'divulgacao', 'privacidade',
    'kindle-unlimited-vale-a-pena', 'como-enviar-pdf-epub-para-kindle', 'kindle-paperwhite-signature-vale-a-pena',
    'kindle-ou-celular-tablet', 'kindle-scribe-vale-a-pena',
    'kindle-antigo-parou-loja', 'kindle-para-manga-e-quadrinhos', 'kindle-para-idosos-vista-cansada'];
  for (const s of expected) assert.ok(existsSync(join(dist, s, 'index.html')), `falta /${s}`);
});

test('toda página tem divulgação de afiliado, título, descrição e canonical', () => {
  for (const p of pages()) {
    const h = readFileSync(p, 'utf8');
    assert.match(h, /Programa de Associados da Amazon/, p);
    assert.match(h, /Como Associado da Amazon, ganhamos com compras qualificadas/, p);
    assert.match(h, /<title>[^<]{10,}<\/title>/, p);
    assert.match(h, /<meta name="description" content="[^"]{20,}">/, p);
    assert.match(h, new RegExp(`<link rel="canonical" href="${SITE}/`), p);
    assert.doesNotMatch(h, /\{\{/, `placeholder não substituído em ${p}`);
  }
});

test('todo link para a Amazon tem tag, rel sponsored e data-aff', () => {
  let count = 0;
  for (const p of pages()) {
    const h = readFileSync(p, 'utf8');
    for (const m of h.matchAll(/<a\b[^>]*href="(https:\/\/www\.amazon\.com\.br[^"]*)"[^>]*>/g)) {
      count++;
      const url = new URL(m[1].replaceAll('&amp;', '&'));
      assert.equal(url.searchParams.get('tag'), TAG, `sem tag: ${m[0]}`);
      assert.match(m[0], /rel="sponsored nofollow noopener"/, m[0]);
      assert.match(m[0], /data-aff="[a-z0-9-]+"/, m[0]);
    }
  }
  assert.ok(count >= 15, `esperava >=15 links de afiliado, achei ${count}`);
});

test('links internos apontam para páginas existentes (com basePath)', () => {
  for (const p of pages()) {
    const h = readFileSync(p, 'utf8');
    for (const m of h.matchAll(/href="(\/leitor\/[^"#]*)"/g)) {
      const rel = m[1].replace(/^\/leitor\//, '');
      const target = rel.endsWith('/') || rel === '' ? join(dist, rel, 'index.html') : join(dist, rel);
      assert.ok(existsSync(target), `link quebrado ${m[1]} em ${p}`);
    }
    assert.doesNotMatch(h, /(href|src)="\/(?!leitor\/|\/)/, `caminho sem basePath em ${p}`);
  }
});

test('sitemap e robots corretos', () => {
  const sm = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
  assert.equal((sm.match(/<loc>/g) || []).length, pages().length);
  assert.match(readFileSync(join(dist, 'robots.txt'), 'utf8'), new RegExp(`Sitemap: ${SITE}/sitemap.xml`));
});

test('quiz tem um template para cada resultado possível do app.js', () => {
  const quiz = readFileSync(join(dist, 'qual-kindle-comprar', 'index.html'), 'utf8');
  const js = readFileSync(join(dist, 'assets', 'app.js'), 'utf8');
  // valores atribuídos a `pick`, inclusive nos dois ramos de um ternário
  const picks = new Set(js.split('\n').filter((l) => /pick = /.test(l))
    .flatMap((l) => [...l.split('pick = ')[1].matchAll(/'([a-z]+)'/g)].map((m) => m[1])
      .filter((v) => !['baixo'].includes(v))));
  assert.ok(picks.size >= 5);
  for (const k of picks) assert.match(quiz, new RegExp(`<template id="r-${k}">`), k);
});

test('sem depoimentos, notas ou escassez inventados', () => {
  for (const p of pages()) {
    if (p.includes('sobre')) continue; // a página de metodologia cita a palavra ao negá-la
    const h = readFileSync(p, 'utf8').toLowerCase();
    for (const bad of ['últimas unidades', 'só hoje', 'estrelas', 'depoimento', 'desconto de', 'oferta relâmpago']) {
      assert.ok(!h.includes(bad), `"${bad}" em ${p}`);
    }
  }
});

test('--allow-untagged publica sem tag, mas ainda exige siteUrl e contato', () => {
  const env = { ...process.env, AMAZON_TAG: '', SITE_URL: SITE, CONTACT: 'https://exemplo.com/contato' };
  execFileSync(process.execPath, ['build.mjs', '--prod', '--allow-untagged'], { cwd: root, env, stdio: 'pipe' });
  const h = readFileSync(join(dist, 'sobre', 'index.html'), 'utf8');
  assert.match(h, /<a href="https:\/\/exemplo.com\/contato" rel="noopener">exemplo.com\/contato<\/a>/);
  assert.throws(() => execFileSync(process.execPath, ['build.mjs', '--prod', '--allow-untagged'],
    { cwd: root, env: { ...env, CONTACT: '' }, stdio: 'pipe' }));
});

test('tags por canal: meta só aparece quando configurado', () => {
  const env = { ...process.env, AMAZON_TAG: TAG, SITE_URL: SITE, CONTACT: 'x', TAGS_BY_SOURCE: '{"pinterest":"teste-pin-20"}' };
  execFileSync(process.execPath, ['build.mjs', '--prod'], { cwd: root, env, stdio: 'pipe' });
  assert.match(readFileSync(join(dist, 'index.html'), 'utf8'), /<meta name="aff-tags" content="\{&quot;pinterest&quot;:&quot;teste-pin-20&quot;\}">/);
  execFileSync(process.execPath, ['build.mjs', '--prod'], { cwd: root, env: { ...env, TAGS_BY_SOURCE: '' }, stdio: 'pipe' });
  assert.doesNotMatch(readFileSync(join(dist, 'index.html'), 'utf8'), /aff-tags/);
});

test('páginas com pin têm og:image absoluta e imagem existente', () => {
  execFileSync(process.execPath, ['build.mjs', '--prod'], { cwd: root, env: { ...process.env, AMAZON_TAG: TAG, SITE_URL: SITE, CONTACT: 'x' }, stdio: 'pipe' });
  let n = 0;
  for (const p of pages()) {
    const h = readFileSync(p, 'utf8');
    const m = h.match(/<meta property="og:image" content="([^"]+)">/);
    if (!m) continue;
    n++;
    assert.ok(m[1].startsWith(SITE + '/assets/pins/'), m[1]);
    assert.ok(existsSync(join(dist, m[1].slice(SITE.length + 1))), m[1]);
    assert.match(h, /<figure class="pin"><img src="\/leitor\/assets\/pins\/[a-z0-9-]+\.png" alt="[^"]{10,}"/);
  }
  assert.equal(n, 6);
});
