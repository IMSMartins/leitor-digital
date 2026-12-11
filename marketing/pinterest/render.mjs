// Gera as imagens dos pins (1000x1500 PNG) e o roteiro de publicação.
// Uso: node marketing/pinterest/render.mjs
// Requer Chrome ou Edge instalado (modo headless).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { scenes, ILLUSTRATION_LABEL } from '../illustrations.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const SITE = 'https://imsmartins.github.io/leitor-digital';
const pins = JSON.parse(readFileSync(join(here, 'pins.json'), 'utf8'));
const out = join(here, 'out');
mkdirSync(join(out, 'html'), { recursive: true });

const THEMES = {
  teal: { bg: '#0f5e50', fg: '#fffaf0', accent: '#f2b632', card: 'rgba(255,255,255,.10)' },
  cream: { bg: '#f6f0e4', fg: '#1d2327', accent: '#0f6e5c', card: '#ffffff' },
  red: { bg: '#8e2b2b', fg: '#fff7ef', accent: '#f6c453', card: 'rgba(255,255,255,.12)' },
  navy: { bg: '#1e2a44', fg: '#f4f6fb', accent: '#7fd1b9', card: 'rgba(255,255,255,.08)' },
  yellow: { bg: '#f2b632', fg: '#1d2327', accent: '#1d2327', card: 'rgba(255,255,255,.55)' },
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/R$ /g, 'R$ ');

export const pinUrl = (p) =>
  `${SITE}${p.path}?utm_source=pinterest&utm_medium=social&utm_campaign=natal2026&utm_content=${p.id}`;

function html(p) {
  if (p.scene) return illustrated(p);
  const t = THEMES[p.theme];
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
html,body{width:1000px;height:1500px;overflow:hidden}
body{background:${t.bg};color:${t.fg};font-family:"Segoe UI",system-ui,sans-serif;padding:80px 76px;display:flex;flex-direction:column}
.kicker{display:inline-block;align-self:flex-start;background:${t.accent};color:${t.bg};font-weight:800;font-size:34px;letter-spacing:.06em;text-transform:uppercase;padding:10px 22px;border-radius:12px}
h1{font-size:${p.headline.length > 26 ? 92 : 108}px;line-height:1.02;font-weight:900;margin:36px 0 40px;letter-spacing:-.02em}
.row{display:flex;gap:44px;align-items:flex-start}
.reader{flex:0 0 240px;height:380px;border-radius:26px;background:#2b2f33;padding:18px 18px 46px;box-shadow:0 18px 40px rgba(0,0,0,.25)}
.screen{width:100%;height:100%;border-radius:8px;background:#ecebe4;padding:22px 18px;overflow:hidden}
.screen i{display:block;height:9px;border-radius:5px;background:#b9b7ad;margin-bottom:13px}
.screen i:nth-child(3n){width:70%}.screen i:nth-child(4n){width:85%}
ul{list-style:none;flex:1;display:flex;flex-direction:column;gap:24px}
li{background:${t.card};border-radius:18px;padding:26px 28px;font-size:41px;line-height:1.2;font-weight:600}
.note{font-size:24px;opacity:.75;margin-top:18px}
.spacer{flex:1}
.cta{background:${t.accent};color:${t.bg};font-size:46px;font-weight:900;text-align:center;padding:30px;border-radius:20px}
.foot{margin-top:28px;display:flex;justify-content:space-between;font-size:28px;opacity:.85;font-weight:600}
</style></head><body>
<span class="kicker">${esc(p.kicker)}</span>
<h1>${esc(p.headline)}</h1>
<div class="row">
  <div class="reader"><div class="screen">${'<i></i>'.repeat(13)}</div></div>
  <ul>${p.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
</div>
${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}
<div class="spacer"></div>
<div class="cta">${esc(p.cta)} →</div>
<div class="foot"><span>Leitor Digital</span><span>guia independente</span></div>
</body></html>`;
}

// Layout ilustrado: desenho grande no topo, título, 3 itens curtos e chamada.
function illustrated(p) {
  const t = THEMES[p.theme];
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
html,body{width:1000px;height:1500px;overflow:hidden}
body{background:${t.bg};color:${t.fg};font-family:"Segoe UI",system-ui,sans-serif;padding:64px 76px;display:flex;flex-direction:column}
.kicker{display:inline-block;align-self:flex-start;background:${t.accent};color:${t.bg};font-weight:800;font-size:32px;letter-spacing:.06em;text-transform:uppercase;padding:10px 22px;border-radius:12px}
.art{position:relative;margin:26px -36px 10px;height:600px;border-radius:30px;background:${t.card};display:flex;justify-content:center}
.art small{position:absolute;right:22px;bottom:14px;font-size:20px;opacity:.7}
h1{font-size:${p.headline.length > 30 ? 80 : 92}px;line-height:1.03;font-weight:900;margin:18px 0 26px;letter-spacing:-.02em}
ul{list-style:none;display:flex;flex-direction:column;gap:16px}
li{font-size:38px;line-height:1.2;font-weight:600;padding-left:44px;position:relative}
li:before{content:"";position:absolute;left:0;top:14px;width:22px;height:22px;border-radius:50%;background:${t.accent}}
.note{font-size:24px;opacity:.75;margin-top:18px}
.spacer{flex:1}
.cta{background:${t.accent};color:${t.bg};font-size:44px;font-weight:900;text-align:center;padding:28px;border-radius:20px}
.foot{margin-top:22px;display:flex;justify-content:space-between;font-size:26px;opacity:.85;font-weight:600}
</style></head><body>
<span class="kicker">${esc(p.kicker)}</span>
<div class="art">${scenes[p.scene]()}<small>${ILLUSTRATION_LABEL}</small></div>
<h1>${esc(p.headline)}</h1>
<ul>${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
<div class="spacer"></div>
<div class="cta">${esc(p.cta)} →</div>
<div class="foot"><span>Leitor Digital</span><span>guia independente · links de afiliado</span></div>
</body></html>`;
}

const browsers = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
];
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error('Chrome/Edge não encontrado');

for (const p of pins) {
  const file = join(out, 'html', `${p.id}.html`);
  writeFileSync(file, html(p));
  const png = join(out, `${p.id}.png`);
  execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--window-size=1000,1500`, `--screenshot=${png}`, pathToFileURL(file).href], { stdio: 'pipe' });
  console.log('ok', p.id);
}

// Roteiro de publicação com textos prontos para copiar
const md = [
  '# Pins do Pinterest: roteiro de publicação',
  '',
  'Gerado por `render.mjs`. Imagens em `out/` (1000×1500 PNG). O que já foi agendado está em `AGENDADOS.md`: não reagendar.',
  '',
  '## Configuração (uma vez, ~10 min)',
  '1. Crie uma **conta comercial gratuita** em https://business.pinterest.com/pt-br. Se já tiver conta pessoal, dá para convertê-la em comercial.',
  '2. Nome do perfil: **Leitor Digital: guia de Kindle e leitura**. Na bio: "Guias independentes para escolher seu Kindle e ler mais. Links de afiliado da Amazon." No site do perfil: https://imsmartins.github.io/leitor-digital/',
  '3. Crie 2 pastas: **Kindle e leitura digital** e **Presentes para quem ama ler**.',
  '4. (Recomendado) Na Amazon Associados, em *Gerenciar IDs de rastreamento*, crie o ID **imsmartins-pin-20** e me avise. Com ele, as vendas vindas do Pinterest aparecem separadas no relatório oficial.',
  '',
  '## Como publicar cada pin',
  '1. Clique em **Criar → Pin**, envie a imagem e cole título, descrição, link e texto alternativo, nessa ordem.',
  '2. Em vez de publicar na hora, use **Publicar mais tarde** para agendar. O Pinterest permite agendar com antecedência, então dá para programar todos de uma vez, um por dia.',
  '3. Ligue **Marcar como modificado por IA** em todo pin (decisão de 11/12/2026).',
  '4. Não altere o link: o final `?utm_source=pinterest...` é o que identifica as visitas vindas do Pinterest no GoatCounter.',
  '',
  'Ritmo sugerido: **1 a 2 pins por dia**, na ordem abaixo. Não publique todos no mesmo dia. Depois do pin 6, peça novas variações.',
  '',
  ...pins.flatMap((p, i) => [
    `## ${i + 1}. ${p.id}.png`,
    '',
    `- **Pasta:** ${p.board}`,
    `- **Título:** ${p.title}`,
    `- **Descrição:** ${p.description}`,
    `- **Link de destino:** ${pinUrl(p)}`,
    `- **Texto alternativo:** ${p.alt}`,
    '',
  ]),
].join('\n');
writeFileSync(join(here, 'PUBLICAR.md'), md);
console.log('PUBLICAR.md gerado');
