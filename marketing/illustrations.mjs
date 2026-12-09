// Ilustrações próprias (SVG) de leitores digitais, para pins e Shorts.
// Desenhos genéricos: sem logotipos, fotos ou arte da Amazon. Sempre exibir o rótulo "imagem ilustrativa".
// Cada cena devolve um <svg> de 840×600.

const INK = '#22272b', BEZEL = '#2b2f33', PAPER = '#ecebe4', LINE = '#b9b7ad';

function lines(x, y, w, n, gap = 22, h = 10) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const lw = i % 4 === 3 ? w * 0.6 : i % 3 === 2 ? w * 0.82 : w;
    s += `<rect x="${x}" y="${y + i * gap}" width="${lw}" height="${h}" rx="${h / 2}" fill="${LINE}"/>`;
  }
  return s;
}

// Leitor genérico: moldura escura, tela de tinta eletrônica. content = SVG desenhado dentro da tela.
function reader({ x, y, w, h, rot = 0, content = '', label = '' }) {
  const pad = w * 0.07, bottom = w * 0.07;
  const sx = x + pad, sy = y + pad, sw = w - 2 * pad, sh = h - pad - bottom;
  const inner = content || lines(sx + sw * 0.1, sy + sh * 0.08, sw * 0.8, Math.floor((sh * 0.84) / 22));
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
  <rect x="${x + 10}" y="${y + 16}" width="${w}" height="${h}" rx="${w * 0.09}" fill="rgba(0,0,0,.22)"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.09}" fill="${BEZEL}"/>
  <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="6" fill="${PAPER}"/>
  <svg x="${sx}" y="${sy}" width="${sw}" height="${sh}" viewBox="0 0 ${sw} ${sh}" overflow="hidden"><g transform="translate(${-sx} ${-sy})">${inner}</g></svg>
  </g>${label ? tag(x + w / 2, y + h + 46, label) : ''}`;
}

function tag(cx, y, text, fill = '#ffffff', color = INK) {
  const w = text.length * 17 + 40;
  return `<rect x="${cx - w / 2}" y="${y - 30}" width="${w}" height="46" rx="23" fill="${fill}"/>
  <text x="${cx}" y="${y + 1}" text-anchor="middle" font-size="26" font-weight="700" fill="${color}" font-family="Segoe UI,sans-serif">${text}</text>`;
}

function mangaPanels(x, y, w, h, color) {
  const c = color ? ['#e85d4a', '#3f86d1', '#f2b632', '#4caf7a'] : ['#555', '#888', '#333', '#777'];
  const g = 8, hw = (w - g) / 2, hh = (h - 2 * g) / 3;
  return `
  <rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c[0]}" opacity=".85"/>
  <rect x="${x}" y="${y + hh + g}" width="${hw}" height="${hh}" fill="${c[1]}" opacity=".85"/>
  <rect x="${x + hw + g}" y="${y + hh + g}" width="${hw}" height="${hh}" fill="${c[2]}" opacity=".85"/>
  <rect x="${x}" y="${y + 2 * (hh + g)}" width="${w}" height="${hh}" fill="${c[3]}" opacity=".85"/>
  <ellipse cx="${x + w * 0.7}" cy="${y + hh * 0.45}" rx="${w * 0.18}" ry="${hh * 0.28}" fill="#fff" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="${x + hw * 0.5}" cy="${y + hh + g + hh * 0.4}" rx="${hw * 0.32}" ry="${hh * 0.22}" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
}

function phone({ x, y, w, h, rot = 0, label = '' }) {
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
  <rect x="${x + 8}" y="${y + 14}" width="${w}" height="${h}" rx="${w * 0.16}" fill="rgba(0,0,0,.22)"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.16}" fill="#15181b"/>
  <rect x="${x + 10}" y="${y + 14}" width="${w - 20}" height="${h - 28}" rx="${w * 0.1}" fill="#ffffff"/>
  ${lines(x + 26, y + 70, w - 52, 9, 20, 8)}
  <rect x="${x + 16}" y="${y + 22}" width="${w - 32}" height="34" rx="10" fill="#3f86d1"/>
  <circle cx="${x + w - 14}" cy="${y + 16}" r="17" fill="#e85d4a"/><text x="${x + w - 14}" y="${y + 24}" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Segoe UI">9</text>
  </g>${label ? tag(x + w / 2, y + h + 46, label) : ''}`;
}

const wrap = (body, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="600" viewBox="0 0 840 600">${extra}${body}</svg>`;

export const scenes = {
  presente: () => wrap(`
    <rect x="170" y="330" width="500" height="250" rx="18" fill="#c0392b"/>
    <rect x="150" y="300" width="540" height="70" rx="14" fill="#e74c3c"/>
    <rect x="390" y="300" width="60" height="280" fill="#f6c453"/>
    <path d="M420 300 C 340 220, 290 290, 420 300 C 550 290, 500 220, 420 300 Z" fill="none" stroke="#f6c453" stroke-width="22"/>
    ${reader({ x: 300, y: 40, w: 240, h: 340, rot: -8 })}
    <circle cx="120" cy="120" r="10" fill="#f6c453"/><circle cx="720" cy="90" r="14" fill="#f6c453"/><circle cx="760" cy="230" r="8" fill="#fff"/><circle cx="90" cy="260" r="7" fill="#fff"/>`),

  manga: () => wrap(`
    ${reader({ x: 90, y: 30, w: 300, h: 420, rot: -4, content: mangaPanels(130, 62, 220, 330, false), label: 'Preto e branco' })}
    ${reader({ x: 450, y: 30, w: 300, h: 420, rot: 4, content: mangaPanels(490, 62, 220, 330, true), label: 'Tela colorida' })}`),

  letra: () => wrap(`
    ${reader({ x: 330, y: 20, w: 340, h: 470, content: `
      <text x="500" y="190" text-anchor="middle" font-size="150" font-weight="700" fill="${INK}" font-family="Georgia,serif">Aa</text>
      ${lines(390, 230, 220, 5, 30, 14)}
      <rect x="380" y="410" width="240" height="8" rx="4" fill="${LINE}"/><circle cx="580" cy="414" r="16" fill="${INK}"/>
      <text x="380" y="398" font-size="22" fill="${INK}" font-family="Segoe UI">A</text><text x="602" y="398" font-size="34" font-weight="700" fill="${INK}" font-family="Segoe UI">A</text>` })}
    <g fill="none" stroke="#f2b632" stroke-width="12"><circle cx="110" cy="500" r="56"/><circle cx="240" cy="500" r="56"/><path d="M166 496 Q 175 482 184 496"/><path d="M54 490 L 20 450"/></g>`),

  celular: () => wrap(`
    ${phone({ x: 120, y: 90, w: 200, h: 380, rot: -6, label: 'Celular' })}
    ${reader({ x: 440, y: 40, w: 300, h: 430, rot: 5, label: 'Leitor digital' })}
    <text x="400" y="300" text-anchor="middle" font-size="64" font-weight="900" fill="#ffffff" font-family="Segoe UI">×</text>`),

  antigo: () => wrap(`
    <g>
      <rect x="230" y="20" width="380" height="560" rx="26" fill="#d9d6cc"/>
      <rect x="265" y="55" width="310" height="300" rx="6" fill="${PAPER}" stroke="#9c998f" stroke-width="3"/>
      <circle cx="420" cy="165" r="56" fill="#e85d4a"/>
      <text x="420" y="196" text-anchor="middle" font-size="90" font-weight="900" fill="#fff" font-family="Segoe UI">!</text>
      <text x="420" y="270" text-anchor="middle" font-size="30" font-weight="700" fill="${INK}" font-family="Segoe UI">Loja indisponível</text>
      ${lines(300, 300, 240, 2, 22, 9)}
      ${Array.from({ length: 30 }, (_, i) => `<rect x="${262 + (i % 10) * 32}" y="${400 + Math.floor(i / 10) * 40}" width="26" height="30" rx="6" fill="#f4f2ec" stroke="#9c998f" stroke-width="2"/>`).join('')}
      <rect x="330" y="525" width="180" height="28" rx="8" fill="#f4f2ec" stroke="#9c998f" stroke-width="2"/>
    </g>`),

  scribe: () => wrap(`
    ${reader({ x: 170, y: 10, w: 470, h: 580, content: `
      ${lines(240, 70, 330, 5, 28, 11)}
      <path d="M240 260 C 280 220, 320 300, 360 250 S 440 230, 470 270 S 540 300, 570 250" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
      <path d="M240 320 C 270 300, 300 350, 340 320 S 400 300, 430 330" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
      <rect x="240" y="370" width="330" height="140" rx="6" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="12 10"/>
      <text x="405" y="452" text-anchor="middle" font-size="34" font-weight="700" fill="${INK}" font-family="Segoe UI">PDF A4</text>` })}
    <g transform="rotate(32 690 330)"><rect x="672" y="110" width="30" height="420" rx="14" fill="#9aa3ab"/><path d="M672 530 L 687 585 L 702 530 Z" fill="#5d666e"/></g>`),
};

export const ILLUSTRATION_LABEL = 'imagem ilustrativa';
