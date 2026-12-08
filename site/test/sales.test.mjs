import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'sales-'));
process.env.SALES_DB = join(dir, 'sales.json');
process.env.METRICS_MD = join(dir, 'none.md');
const { importCsv, load, count, scoreboard, parseCsv } = await import('../scripts/sales.mjs');

// CSV sintético no formato provável do relatório de ganhos (a validar com relatório real)
const CSV = `Relatório de ganhos 01/12/2026 - 31/12/2026
Nome;ASIN;Data de envio;Itens enviados;Devolvidos;Receita (R$);Taxas de publicidade (R$)
"Kindle Paperwhite 16 GB";B0TEST1;2026-12-20;1;0;"1.149,00";"109,15"
Capa para Kindle;B0TEST2;2026-12-21;2;0;"79,80";"7,98"
Kindle básico;B0TEST3;2026-12-22;1;1;"899,00";"0,00"
`;

test('parseCsv lida com aspas e ponto-e-vírgula', () => {
  const r = parseCsv('a;b\n"x;y";"1,5"\n');
  assert.deepEqual(r[1], ['x;y', '1,5']);
});

test('importa só vendas confirmadas, sem devolvidas, e soma quantidades', () => {
  const res = importCsv(CSV);
  assert.equal(res.added, 2);
  assert.equal(count(load()), 3);
  assert.equal(load().sales[0].commission, 109.15);
});

test('reimportar o mesmo relatório não duplica', () => {
  const res = importCsv(CSV);
  assert.equal(res.added, 0);
  assert.equal(count(load()), 3);
});

test('placar no formato X/10', () => {
  assert.match(scoreboard(), /\*\*VENDAS CONFIRMADAS: 3\/10\*\*/);
  rmSync(dir, { recursive: true, force: true });
});
