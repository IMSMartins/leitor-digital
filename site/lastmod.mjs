// Data de atualização por página. O build compara a impressão digital do conteúdo com a
// registrada em lastmod.json: igual, mantém a data; diferente, grava a data do dia.
import { createHash } from 'node:crypto';

// Recebe o miolo como está em src/pages, antes de aplicar tag, endereço e contato: assim o
// resultado é o mesmo no computador, nos testes e no GitHub. Classes e espaços não contam.
export function fingerprint({ title, description, pin, pinAlt, body }) {
  const refs = [...body.matchAll(/\s(?:href|src|alt)="([^"]*)"/g)].map((m) => m[1]);
  const text = body.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return createHash('sha256').update(JSON.stringify([title, description, pin || '', pinAlt || '', text, refs])).digest('hex').slice(0, 16);
}

export function resolveLastmod(previous, hash, today) {
  return previous?.hash === hash ? previous : { date: today, hash };
}

// AAAA-MM-DD no horário de Brasília, para o build remoto (UTC) não adiantar o dia.
export function todayBR(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}
