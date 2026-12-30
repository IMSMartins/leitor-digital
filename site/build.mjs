// Gerador estático sem dependências: src/pages/*.html -> dist/
// Uso: node build.mjs            (dev: aceita tag de afiliado vazia)
//      node build.mjs --prod     (falha se faltar tag, siteUrl ou contact)
//      node build.mjs --prod --allow-untagged   (publica antes da afiliação: links sem tag, com aviso)
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fingerprint, resolveLastmod, todayBR } from './lastmod.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const prod = process.argv.includes('--prod');
const allowUntagged = process.argv.includes('--allow-untagged');
const cfg = JSON.parse(readFileSync(join(root, 'config.json'), 'utf8'));
// Variáveis de ambiente têm prioridade (para CI): AMAZON_TAG, SITE_URL, GOATCOUNTER
cfg.amazonTag = process.env.AMAZON_TAG ?? cfg.amazonTag;
cfg.siteUrl = (process.env.SITE_URL ?? cfg.siteUrl).replace(/\/$/, '');
cfg.goatcounter = process.env.GOATCOUNTER ?? cfg.goatcounter;
cfg.contact = process.env.CONTACT ?? cfg.contact;
cfg.googleVerification = process.env.GOOGLE_VERIFICATION ?? cfg.googleVerification;
// Tags da Amazon por origem do visitante (utm_source), ex.: {"pinterest":"imsmartins-pin-20"}.
// Só incluir IDs de rastreamento que JÁ EXISTEM no painel da Amazon.
cfg.tagsBySource = process.env.TAGS_BY_SOURCE ? JSON.parse(process.env.TAGS_BY_SOURCE) : (cfg.tagsBySource || {});

if (prod && ((!cfg.amazonTag && !allowUntagged) || !cfg.siteUrl || !cfg.contact)) {
  console.error('ERRO: build --prod exige amazonTag, siteUrl e contact em config.json (ou AMAZON_TAG / SITE_URL).');
  process.exit(1);
}

export function amazonUrl(query, tag) {
  const u = new URL('https://www.amazon.com.br/s');
  u.searchParams.set('k', query);
  if (tag) u.searchParams.set('tag', tag);
  return u.toString();
}

function parsePage(raw) {
  const m = raw.match(/^<!--\s*([\s\S]*?)-->\s*/);
  const meta = {};
  if (m) for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: m ? raw.slice(m[0].length) : raw };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const layout = readFileSync(join(root, 'src', 'layout.html'), 'utf8');
const pagesDir = join(root, 'src', 'pages');
const dist = join(root, 'dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, 'src', 'assets'), join(dist, 'assets'), { recursive: true });

const analytics = cfg.goatcounter
  ? `<script data-goatcounter="https://${esc(cfg.goatcounter)}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`
  : '';

// Sites em subpasta (ex.: usuario.github.io/repo) precisam de prefixo nos caminhos absolutos
const basePath = cfg.siteUrl ? new URL(cfg.siteUrl).pathname.replace(/\/$/, '') : '';
const withBase = (s) => basePath ? s.replace(/(href|src)="\/(?!\/)/g, `$1="${basePath}/`) : s;

const verification = cfg.googleVerification
  ? `<meta name="google-site-verification" content="${esc(cfg.googleVerification)}">`
  : '';

const tagMeta = Object.keys(cfg.tagsBySource).length
  ? `<meta name="aff-tags" content="${esc(JSON.stringify(cfg.tagsBySource))}">`
  : '';

const lastmodFile = join(root, 'lastmod.json');
const known = existsSync(lastmodFile) ? JSON.parse(readFileSync(lastmodFile, 'utf8')) : {};
const lastmod = {};
const today = todayBR();

// Os botões abrem uma busca, que pode misturar modelos de anos diferentes
const AVISO = '<p class="note">A busca da Amazon pode mostrar gerações diferentes. Confira a geração na ficha do produto e a disponibilidade no Brasil.</p>';

const urls = [];
const pins = new Set();
for (const file of readdirSync(pagesDir).filter((f) => f.endsWith('.html')).sort()) {
  const { meta, body: source } = parsePage(readFileSync(join(pagesDir, file), 'utf8'));
  const body = source.replaceAll('{{aviso}}', AVISO);
  const slug = file === 'index.html' ? '' : file.replace(/\.html$/, '');
  const path = slug ? `/${slug}/` : '/';
  const canonical = cfg.siteUrl + path;
  const key = slug || 'index';
  lastmod[key] = resolveLastmod(known[key], fingerprint({ ...meta, body }), today);
  const updated = lastmod[key].date;
  let html = body.replace(/\{\{amz:([^}]+)\}\}/g, (_, q) => esc(amazonUrl(q.trim(), cfg.amazonTag)));
  const contactHtml = /^https?:\/\//.test(cfg.contact || '')
    ? `<a href="${esc(cfg.contact)}" rel="noopener">${esc(cfg.contact.replace(/^https?:\/\//, ''))}</a>`
    : esc(cfg.contact || '[contato a definir]');
  html = html.replaceAll('{{contact}}', contactHtml);
  // Imagem do pin: og:image + bloco visível (permite salvar no Pinterest a partir da página)
  const ogImage = meta.pin ? `<meta property="og:image" content="${esc(cfg.siteUrl)}/assets/pins/${esc(meta.pin)}.png">` : '';
  if (meta.pin) pins.add(`${meta.pin}.png`);
  if (meta.pin) html += `
<figure class="pin"><img src="/assets/pins/${esc(meta.pin)}.png" alt="${esc(meta.pinAlt || '')}" width="1000" height="1500" loading="lazy"><figcaption>Gostou? Salve este guia no Pinterest para consultar depois.</figcaption></figure>
`;
  const page = layout
    .replaceAll('{{title}}', esc(meta.title || cfg.siteName))
    .replaceAll('{{description}}', esc(meta.description || ''))
    .replaceAll('{{canonical}}', esc(canonical))
    .replaceAll('{{siteName}}', esc(cfg.siteName))
    .replaceAll('{{updated}}', updated.split('-').reverse().join('/'))
    .replaceAll('{{analytics}}', analytics)
    .replaceAll('{{verification}}', verification + tagMeta)
    .replaceAll('{{ogImage}}', ogImage)
    .replaceAll('{{contact}}', esc(cfg.contact || '[contato a definir]'))
    .replace('{{content}}', () => html);
  const outDir = slug ? join(dist, slug) : dist;
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), withBase(page));
  if (meta.noindex !== 'true') urls.push({ loc: canonical, lastmod: updated });
}

writeFileSync(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n') +
  `\n</urlset>\n`);
// Só vão para o site as imagens que alguma página usa
for (const f of readdirSync(join(dist, 'assets', 'pins'))) if (!pins.has(f)) rmSync(join(dist, 'assets', 'pins', f));

const registry = JSON.stringify(lastmod, null, 2) + '\n';
if (JSON.stringify(known, null, 2) + '\n' !== registry) writeFileSync(lastmodFile, registry);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${cfg.siteUrl}/sitemap.xml\n`);
writeFileSync(join(dist, '.nojekyll'), '');
if (existsSync(join(root, 'src', '404.html'))) cpSync(join(root, 'src', '404.html'), join(dist, '404.html'));

console.log(`OK: ${urls.length} páginas em dist/ (${prod ? 'prod' : 'dev'}; tag ${cfg.amazonTag ? 'definida' : 'AUSENTE'})`);
