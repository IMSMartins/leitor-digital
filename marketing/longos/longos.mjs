// Gera vídeos longos horizontais (1920x1080, WebM com narração e capítulos) com o mesmo método dos Shorts.
// Uso: node marketing/longos/longos.mjs [id ...]. Saída: longos/out/<id>.webm e <id>-capitulos.txt
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { scenes as ART, ILLUSTRATION_LABEL } from '../illustrations.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, 'out');
const audioDir = join(outDir, 'audio');
const only = process.argv.slice(2);
const shorts = JSON.parse(readFileSync(join(here, 'longos.json'), 'utf8')).filter((s) => !only.length || only.includes(s.id));
mkdirSync(audioDir, { recursive: true });

execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', join(here, '..', 'shorts', 'tts.ps1'), '-Json', join(here, 'longos.json'), '-Out', audioDir, '-Only', only.join(',')], { stdio: 'inherit' });

const page = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;background:#000">
<canvas id="c" width="1920" height="1080"></canvas>
<script>
const shorts = ${JSON.stringify(shorts.map((s) => ({ id: s.id, scenes: s.scenes.map(({ kicker, text, art, chapter }) => ({ kicker, text, art, chapter })) })))};
const ARTSVG = ${JSON.stringify(Object.fromEntries(Object.entries(ART).map(([k, f]) => [k, f()])))};
const IMG = {};
const artReady = Promise.all(Object.entries(ARTSVG).map(([k, svg]) => new Promise((res) => { const im = new Image(); im.onload = res; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); IMG[k] = im; })));
const c = document.getElementById('c'), g = c.getContext('2d');
function wrap(text, max, font) { g.font = font; const words = text.split(' '); const lines = []; let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > max && line) { lines.push(line); line = w; } else line = t; }
  lines.push(line); return lines; }
function draw(sc, idx, total, p) {
  const gr = g.createLinearGradient(0, 0, 1920, 1080); gr.addColorStop(0, "#11806b"); gr.addColorStop(1, "#0a4a3e");
  g.fillStyle = gr; g.fillRect(0, 0, 1920, 1080);
  g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(80, 60, 1760, 8);
  g.fillStyle = "#e8a317"; g.fillRect(80, 60, 1760 * ((idx + p) / total), 8);
  const art = sc.art && IMG[sc.art];
  if (art) { g.fillStyle = "rgba(255,255,255,.10)"; g.beginPath(); g.roundRect(70, 120, 900, 680, 32); g.fill(); g.drawImage(art, 85, 132, 870, 621); g.fillStyle = "rgba(255,255,255,.7)"; g.font = "400 24px Segoe UI, sans-serif"; g.textAlign = "right"; g.fillText("${ILLUSTRATION_LABEL}", 955, 785); g.textAlign = "left"; }
  const x = art ? 1030 : 80, w = art ? 810 : 1760;
  g.fillStyle = "#ffcf7a"; g.font = "800 40px Segoe UI, sans-serif"; g.fillText(sc.kicker, x, 220);
  const font = "900 72px Segoe UI, sans-serif", lh = 88; const lines = wrap(sc.text, w, font);
  const y0 = 470 - (lines.length * lh) / 2; g.fillStyle = "#fff"; g.font = font;
  g.globalAlpha = Math.min(1, p * 6); lines.forEach((l, i) => g.fillText(l, x, y0 + i * lh + lh * 0.8)); g.globalAlpha = 1;
  g.fillStyle = "#ffcf7a"; g.fillRect(80, 870, 1760, 4);
  g.fillStyle = "#fff"; g.font = "700 44px Segoe UI, sans-serif"; g.fillText("Guia completo e links: na descrição do vídeo", 80, 950);
  g.font = "400 32px Segoe UI, sans-serif"; g.globalAlpha = .85; g.fillText("Leitor Digital · @dica.achadoscasa · links de afiliado", 80, 1010); g.globalAlpha = 1;
}
async function make(s) {
  const ac = new AudioContext(); await ac.resume();
  const bufs = [];
  for (let i = 0; i < s.scenes.length; i++) { const r = await fetch('/audio/' + s.id + '-' + i + '.wav'); bufs.push(await ac.decodeAudioData(await r.arrayBuffer())); }
  const pad = 0.45; const durs = bufs.map((b) => b.duration + pad); const total = durs.reduce((a, b) => a + b, 0) + 0.6;
  const dest = ac.createMediaStreamDestination();
  const stream = new MediaStream([...c.captureStream(30).getVideoTracks(), ...dest.stream.getAudioTracks()]);
  const rec = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9,opus', videoBitsPerSecond: 220000, audioBitsPerSecond: 48000 });
  const chunks = []; rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  draw(s.scenes[0], 0, s.scenes.length, 0);
  rec.start(500);
  const t0 = ac.currentTime + 0.3; let t = t0; const starts = [];
  bufs.forEach((b, i) => { const src = ac.createBufferSource(); src.buffer = b; src.connect(dest); src.start(t); starts.push(t); t += durs[i]; });
  await new Promise((res) => { (function frame() {
    const now = ac.currentTime; let i = starts.findLastIndex((st) => now >= st); if (i < 0) i = 0;
    const p = Math.min(1, (now - starts[i]) / durs[i]); draw(s.scenes[i], i, s.scenes.length, Math.max(0, p));
    if (now - t0 >= total) return res(); requestAnimationFrame(frame); })(); });
  rec.stop(); await new Promise((r) => (rec.onstop = r));
  const caps = s.scenes.map((sc, i) => sc.chapter ? [starts[i] - t0, sc.chapter] : null).filter(Boolean);
  await fetch('/chapters/' + s.id, { method: 'POST', body: JSON.stringify(caps) });
  await fetch('/save/' + s.id, { method: 'POST', body: new Blob(chunks, { type: 'video/webm' }) });
  await ac.close();
}
(async () => { try { await artReady; for (const s of shorts) await make(s); await fetch('/done', { method: 'POST' }); }
  catch (e) { await fetch('/error', { method: 'POST', body: String(e && e.stack || e) }); } })();
</script></body></html>`;

let finish;
const done = new Promise((r) => (finish = r));
const server = createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); return res.end(page); }
  if (req.method === 'GET' && req.url.startsWith('/audio/')) {
    const f = join(audioDir, req.url.slice(7).replace(/[^\w.-]/g, ''));
    if (!existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': 'audio/wav' }); return res.end(readFileSync(f));
  }
  const body = []; req.on('data', (d) => body.push(d)); req.on('end', () => {
    const buf = Buffer.concat(body);
    if (req.url.startsWith('/save/')) { const id = req.url.slice(6).replace(/[^\w-]/g, ''); writeFileSync(join(outDir, `${id}.webm`), buf); console.log('salvo', id, (buf.length / 1e6).toFixed(1) + ' MB'); }
    if (req.url.startsWith('/chapters/')) { const id = req.url.slice(10).replace(/[^\w-]/g, ''); const caps = JSON.parse(buf.toString()); const fmt = (t) => { t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }; writeFileSync(join(outDir, `${id}-capitulos.txt`), caps.map(([t, n], i) => (i ? fmt(t) : '0:00') + ' ' + n).join('\n') + '\n'); console.log('capítulos', id); }
    if (req.url === '/error') { console.error('ERRO no navegador:', buf.toString()); finish(1); }
    if (req.url === '/done') finish(0);
    res.writeHead(200); res.end('ok');
  });
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const port = server.address().port;

const bin = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
const browser = spawn(bin, ['--headless=new', '--autoplay-policy=no-user-gesture-required', '--no-first-run', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', `--user-data-dir=${join(tmpdir(), 'leitor-longos-' + Date.now())}`, '--window-size=1920,1080', `http://127.0.0.1:${port}/`], { stdio: 'ignore' });
const timer = setTimeout(() => { console.error('tempo esgotado'); finish(2); }, 20 * 60 * 1000);
const code = await done;
clearTimeout(timer); browser.kill(); server.close();
process.exit(code);
