// Registro de vendas CONFIRMADAS e geração do placar.
// Fonte de verdade: data/sales.json (somente vendas confirmadas pelo painel oficial do programa).
//
// Uso:
//   node scripts/sales.mjs import <relatorio.csv> [--program amazon]
//       Importa um relatório CSV exportado do painel (ex.: Amazon Associados > Relatórios > Ganhos).
//       Detecta colunas por nome; linhas com devolução/reembolso são ignoradas; duplicatas são ignoradas.
//       ATENÇÃO: o formato exato do CSV da Amazon BR ainda não foi validado com um relatório real.
//   node scripts/sales.mjs add --date 2027-01-05 --program amazon --item "Kindle Paperwhite" --commission 109.15 --ref <id-do-painel>
//       Registro manual, copiado do painel oficial.
//   node scripts/sales.mjs report
//       Imprime o placar e atualiza a seção automática de ../METRICS.md.
// Não registrar dados pessoais de compradores: o painel não os fornece e não devem ser adicionados.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const DB = process.env.SALES_DB || join(root, 'data', 'sales.json');
const METRICS = process.env.METRICS_MD || join(root, '..', 'METRICS.md');
const GOAL = 10;

export function load() {
  return existsSync(DB) ? JSON.parse(readFileSync(DB, 'utf8')) : { sales: [] };
}
function save(db) {
  mkdirSync(dirname(DB), { recursive: true });
  writeFileSync(DB, JSON.stringify(db, null, 2) + '\n');
}

export function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', q = false;
  // separador: o mais frequente nas primeiras linhas (relatórios podem ter uma linha de título antes do cabeçalho)
  const head = text.split('\n').slice(0, 5).join('\n').replace(/"[^"]*"/g, '');
  const sep = (head.match(/;/g) || []).length > (head.match(/,/g) || []).length ? ';' : ',';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true;
    else if (c === sep) { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((c) => c.trim()));
}

const num = (s) => {
  const t = String(s ?? '').replace(/[^\d,.-]/g, '');
  // "1.234,56" (pt-BR) ou "1234.56"
  return Number(/,\d{1,2}$/.test(t) ? t.replace(/\./g, '').replace(',', '.') : t.replace(/,/g, '')) || 0;
};
const find = (headers, ...names) => headers.findIndex((h) => names.some((n) => h.toLowerCase().includes(n)));

export function importCsv(text, program = 'amazon') {
  const rows = parseCsv(text);
  // a primeira linha com >=3 colunas que contenha "data"/"date" é o cabeçalho
  const hi = rows.findIndex((r) => r.length >= 3 && r.some((c) => /data|date/i.test(c)));
  if (hi < 0) throw new Error('Cabeçalho não encontrado no CSV');
  const H = rows[hi];
  const iDate = find(H, 'data de envio', 'date shipped', 'data', 'date');
  const iItem = find(H, 'nome', 'name', 'título', 'title', 'produto', 'item');
  const iQty = find(H, 'itens enviados', 'items shipped', 'quantidade', 'qty');
  const iRet = find(H, 'devolvid', 'returned', 'reembols');
  const iFee = find(H, 'publicidade', 'ad fee', 'comiss', 'ganhos', 'earnings');
  if (iDate < 0 || iFee < 0) throw new Error(`Colunas obrigatórias ausentes. Cabeçalho: ${H.join(' | ')}`);
  const db = load();
  const seen = new Set(db.sales.map((s) => s.ref));
  let added = 0, skipped = 0;
  for (const r of rows.slice(hi + 1)) {
    const fee = num(r[iFee]);
    const returned = iRet >= 0 && num(r[iRet]) > 0;
    if (fee <= 0 || returned) { skipped++; continue; }
    const ref = createHash('sha1').update(program + '|' + r.join('|')).digest('hex').slice(0, 12);
    if (seen.has(ref)) { skipped++; continue; }
    const qty = iQty >= 0 ? Math.max(1, Math.round(num(r[iQty]))) : 1;
    db.sales.push({ ref, date: r[iDate].trim(), program, item: iItem >= 0 ? r[iItem].trim() : '', qty, commission: fee, source: 'csv' });
    seen.add(ref); added++;
  }
  save(db);
  return { added, skipped, total: count(db) };
}

export const count = (db) => db.sales.reduce((n, s) => n + (s.qty || 1), 0);

export function scoreboard(db = load()) {
  const n = count(db);
  const total = db.sales.reduce((a, s) => a + s.commission, 0);
  const lines = [
    `**VENDAS CONFIRMADAS: ${Math.min(n, GOAL)}/${GOAL}**${n > GOAL ? ` (total: ${n})` : ''}`,
    '',
    `Comissões confirmadas: R$ ${total.toFixed(2).replace('.', ',')}`,
    '',
    '| Data | Programa | Item | Qtd | Comissão (R$) | Ref |',
    '|---|---|---|---|---|---|',
    ...db.sales.map((s) => `| ${s.date} | ${s.program} | ${s.item} | ${s.qty} | ${s.commission.toFixed(2).replace('.', ',')} | ${s.ref} |`),
  ];
  if (!db.sales.length) lines.push('| — | — | nenhuma venda confirmada ainda | — | — | — |');
  return lines.join('\n');
}

function writeMetrics(text) {
  if (!existsSync(METRICS)) return;
  const md = readFileSync(METRICS, 'utf8');
  const a = '<!-- vendas:inicio -->', b = '<!-- vendas:fim -->';
  if (!md.includes(a)) return;
  writeFileSync(METRICS, md.slice(0, md.indexOf(a) + a.length) + '\n' + text + '\n' + md.slice(md.indexOf(b)));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [cmd, ...args] = process.argv.slice(2);
  const opt = (k) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : undefined; };
  if (cmd === 'import') {
    console.log(importCsv(readFileSync(args[0], 'utf8'), opt('program') || 'amazon'));
  } else if (cmd === 'add') {
    const db = load();
    const ref = opt('ref');
    if (!opt('date') || !opt('commission') || !ref) throw new Error('Obrigatórios: --date --commission --ref');
    if (db.sales.some((s) => s.ref === ref)) { console.log('Já registrada:', ref); }
    else { db.sales.push({ ref, date: opt('date'), program: opt('program') || 'amazon', item: opt('item') || '', qty: Number(opt('qty') || 1), commission: num(opt('commission')), source: 'manual' }); save(db); }
  } else if (cmd !== 'report') {
    console.log('Comandos: import <csv> | add ... | report'); process.exit(1);
  }
  const sb = scoreboard();
  writeMetrics(sb);
  console.log(sb);
}
