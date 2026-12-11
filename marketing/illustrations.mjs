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

  // Enviar arquivos: notebook com documentos voando até o leitor.
  enviar: () => wrap(`
    <rect x="40" y="150" width="340" height="230" rx="14" fill="#15181b"/>
    <rect x="56" y="166" width="308" height="198" rx="6" fill="#ffffff"/>
    <path d="M20 380 H 400 L 380 410 H 40 Z" fill="#9aa3ab"/>
    ${doc(90, 200, 'PDF', '#e85d4a')}${doc(170, 200, 'EPUB', '#3f86d1')}${doc(260, 200, 'DOCX', '#4caf7a')}
    <path d="M300 130 C 380 30, 520 30, 590 100" fill="none" stroke="#f2b632" stroke-width="10" stroke-dasharray="4 18" stroke-linecap="round"/>
    <path d="M572 92 L 622 92 L 604 136 Z" fill="#f2b632"/>
    ${reader({ x: 500, y: 150, w: 270, h: 390, rot: 4 })}`),

  // Colorsoft: capa de quadrinho colorida na tela.
  colorsoft: () => wrap(`
    ${reader({ x: 250, y: 10, w: 340, h: 480, rot: -3, content: `
      <rect x="270" y="30" width="300" height="430" fill="#3f86d1"/>
      <circle cx="420" cy="210" r="110" fill="#f2b632"/>
      <path d="M330 420 L 420 150 L 510 420 Z" fill="#e85d4a"/>
      <circle cx="420" cy="140" r="34" fill="#ffe0c2" stroke="${INK}" stroke-width="4"/>
      <rect x="290" y="50" width="260" height="50" rx="8" fill="#ffffff"/>
      <text x="420" y="88" text-anchor="middle" font-size="34" font-weight="900" fill="${INK}" font-family="Segoe UI">HQ</text>
      <path d="M520 300 L 560 270 L 548 318 Z" fill="#4caf7a"/>` })}
    ${tag(130, 560, 'Tela colorida', '#f2b632')}
    <circle cx="110" cy="120" r="26" fill="#e85d4a"/><circle cx="730" cy="110" r="22" fill="#3f86d1"/><circle cx="720" cy="300" r="18" fill="#4caf7a"/><circle cx="90" cy="330" r="16" fill="#f2b632"/>`),

  // Signature: leitor em pé na base de carregamento, sol/lua (luz automática).
  signature: () => wrap(`
    <rect x="220" y="520" width="400" height="44" rx="22" fill="#9aa3ab"/>
    <rect x="300" y="500" width="240" height="30" rx="10" fill="#c7cdd2"/>
    ${reader({ x: 290, y: 60, w: 260, h: 450 })}
    <g transform="translate(110 150)"><circle r="46" fill="#f2b632"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-5" y="-86" width="10" height="26" rx="5" fill="#f2b632" transform="rotate(${i * 45})"/>`).join('')}</g>
    <path d="M720 100 A 70 70 0 1 0 790 210 A 56 56 0 1 1 720 100 Z" fill="#ecebe4"/>
    <path d="M150 300 C 200 330, 230 330, 270 300" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="6 10"/>
    <path d="M690 300 C 640 330, 610 330, 570 300" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="6 10"/>
    ${tag(710, 470, '32 GB', '#ffffff')}`),

  // Kindle Unlimited: leitor + pilha de livros, contador 20.
  unlimited: () => wrap(`
    ${books(70, 560, 9)}
    ${reader({ x: 420, y: 40, w: 300, h: 430, rot: 4 })}
    <circle cx="700" cy="70" r="58" fill="#e85d4a"/>
    <text x="700" y="64" text-anchor="middle" font-size="44" font-weight="900" fill="#fff" font-family="Segoe UI">20</text>
    <text x="700" y="96" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" font-family="Segoe UI">livros</text>`),

  // Paperwhite e água: leitor com gotas e ondas.
  agua: () => wrap(`
    <path d="M0 470 C 100 430, 200 510, 300 470 S 500 430, 600 470 S 760 510, 840 470 V 600 H 0 Z" fill="#3f86d1"/>
    <path d="M0 520 C 100 490, 200 560, 300 520 S 500 490, 600 520 S 760 560, 840 520 V 600 H 0 Z" fill="#2c6cb0"/>
    <g transform="translate(140 70)"><circle r="50" fill="#f2b632"/></g>
    ${reader({ x: 290, y: 20, w: 280, h: 410, rot: -5 })}
    ${drop(640, 140, 1)}${drop(700, 250, 0.7)}${drop(230, 260, 0.8)}${drop(600, 330, 0.55)}`),

  // Estudar PDF: folha A4 grande ao lado de leitor pequeno com o mesmo layout encolhido.
  estudar: () => wrap(`
    <rect x="60" y="42" width="360" height="510" rx="6" fill="rgba(0,0,0,.15)"/><rect x="50" y="30" width="360" height="510" rx="6" fill="#ffffff" stroke="#9c998f" stroke-width="3"/>
    ${lines(90, 80, 280, 14, 30, 12)}
    <rect x="90" y="510" width="120" height="16" rx="6" fill="${LINE}"/>
    ${tag(230, 582, 'Folha A4', '#f2b632')}
    ${reader({ x: 520, y: 170, w: 220, h: 300, content: lines(560, 200, 140, 26, 9, 4) })}
    <text x="460" y="330" text-anchor="middle" font-size="64" font-weight="900" fill="#f2b632" font-family="Segoe UI">→</text>
    ${tag(630, 520, 'Tela 6–7"', '#f2b632')}`),
};

function doc(x, y, label, color) {
  return `<rect x="${x}" y="${y}" width="70" height="92" rx="6" fill="#f4f2ec" stroke="#9c998f" stroke-width="2"/>
  <path d="M${x + 48} ${y} L ${x + 70} ${y + 22} H ${x + 48} Z" fill="#d9d6cc"/>
  <rect x="${x - 6}" y="${y + 50}" width="${label.length * 13 + 14}" height="28" rx="6" fill="${color}"/>
  <text x="${x + 1}" y="${y + 71}" font-size="18" font-weight="800" fill="#fff" font-family="Segoe UI">${label}</text>`;
}

function books(x, base, n) {
  const c = ['#e85d4a', '#3f86d1', '#f2b632', '#4caf7a', '#8e6bbf', '#ecebe4'];
  let s = '';
  for (let i = 0; i < n; i++) {
    const w = 260 - (i % 3) * 22, h = 46, off = (i % 2) * 18;
    s += `<rect x="${x + off}" y="${base - (i + 1) * h}" width="${w}" height="${h - 4}" rx="6" fill="${c[i % c.length]}"/>
    <rect x="${x + off + 20}" y="${base - (i + 1) * h + 16}" width="${w * 0.5}" height="8" rx="4" fill="rgba(255,255,255,.6)"/>`;
  }
  return s;
}

function drop(cx, cy, k) {
  return `<path transform="translate(${cx} ${cy}) scale(${k})" d="M0 -60 C 20 -26, 40 -6, 40 16 A 40 40 0 0 1 -40 16 C -40 -6, -20 -26, 0 -60 Z" fill="#bfe3ff" stroke="#ffffff" stroke-width="4"/>`;
}

export const ILLUSTRATION_LABEL = 'imagem ilustrativa';
