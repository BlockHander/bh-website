// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Fonética", sub: "leer palabras sonido por sonido",
    body: `
      <p class="lede">Para leer una palabra nueva, di el sonido de cada letra.</p>
      <p>Luego junta los sonidos. Esto se llama <b>mezclar</b> los sonidos (blending).</p>
      <p>${M.BLEND0.join(', ')}. Dilos cada vez más rápido: <b>${M.BLEND0.join('')}</b>.</p>`,
    cam: cam('open', 20, { dy: 0.3, el: 8 }), lit: 'word0', look: {}, scene: 'open',
    fig: "Mezclar c, a, t",
  },
  {
    kicker: "2.1 · Kínder", title: "Vocales cortas", sub: "a, e, i, o, u",
    body: `
      <p class="lede">${list(M.VOWELS)} son las <b>vocales</b>. Las otras letras son consonantes.</p>
      <p>Aquí la primera letra es ${M.FRAME1[0]} y la última es ${M.FRAME1[1]}. Solo cambia la vocal del medio.</p>
      <p>Cada vocal nueva forma una palabra nueva: ${list(M.WORDS1)}.</p>`,
    cam: cam('vowels', 22, { dy: 0.4 }), lit: 'slot1', look: {}, scene: 'vowels',
    fig: "Un marco, cinco vocales",
  },
  {
    kicker: "2.2 · 1.er grado", title: "Dos letras, un sonido", sub: "sh, ch, ck",
    body: `
      <p class="lede">A veces dos letras hacen <b>un solo sonido</b>.</p>
      <p><b>sh</b> en ship, <b>ch</b> en chin y <b>ck</b> en duck hacen cada una un solo sonido.</p>
      <p>Así que ${M.DIG2[0].w} tiene ${M.DIG2[0].w.length} letras, pero solo ${M.DIG2[0].pieces.length} sonidos. Cuenta las fichas, no las letras.</p>`,
    cam: cam('digraphs', 22, { dy: 0.1 }), lit: 'dig20', look: {}, scene: 'digraphs',
    fig: "Dos letras en una casilla",
  },
  {
    kicker: "2.3 · 1.er grado", title: "La e muda", sub: "cap y cape",
    body: `
      <p class="lede">Agrega una <b>e</b> al final de ${M.PAIRS3[0][0]} y dice <b>${M.PAIRS3[0][1]}</b>.</p>
      <p>No se oye la e. Pero hace que la vocal de antes diga su propio <b>nombre</b>. Esa es una <b>vocal larga</b>.</p>
      <ul class="rules">${M.PAIRS3.map(([a, b]) => `<li>${a} → <b>${b}</b></li>`).join('')}</ul>`,
    cam: cam('silente', 22, { dy: 0.1 }), lit: 'e30', look: {}, scene: 'silente',
    fig: "Una e al final",
  },
  {
    kicker: "2.4 · 1.er y 2.º grado", title: "Equipos de vocales", sub: "dos vocales, un sonido largo",
    body: `
      <p class="lede">Dos vocales pueden trabajar como un <b>equipo</b>.</p>
      <p>Juntas hacen un solo sonido de vocal larga.</p>
      <ul class="rules">${M.TEAMS4.map(t => `<li><b>${t.team}</b> en ${t.w} dice ${t.says} larga</li>`).join('')}</ul>`,
    cam: cam('teams', 20, { dy: 0 }), lit: 'team40', look: {}, scene: 'teams',
    fig: "Equipos de vocales",
  },
  {
    kicker: "2.5 · 1.er y 2.º grado", title: "Palabras largas en partes", sub: "un sonido de vocal en cada parte",
    body: `
      <p class="lede">Una palabra larga es más fácil en partes.</p>
      <p>Cada parte tiene una <b>vocal</b>. Cuando hay dos consonantes en el medio, divide la palabra entre ellas.</p>
      <p>${list(M.WORDS5.map(p => `${p.join('·')}`))}. Lee cada parte y luego júntalas.</p>`,
    cam: cam('parts', 22, { dy: 0 }), lit: 'long51', look: {}, scene: 'parts',
    fig: "Dividir palabras largas",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  sounds0: { text: "Di cada sonido por separado.", facts: s => [['said', `${M.said0(s.c)} of ${M.BLEND0.length}`]] },
  word0: { text: "Los sonidos, mezclados en una palabra.", facts: () => [['word', M.BLEND0.join('')], ['sounds', `${M.BLEND0.length}`]] },
  frame1: { text: "Estas dos letras se quedan igual.", facts: () => [['first', M.FRAME1[0]], ['last', M.FRAME1[1]]] },
  slot1: { text: "La vocal corta del medio.", facts: s => [['word', M.WORDS1[Math.max(M.v1(s.c), 1) - 1]]] },
  vowels1: { text: "Las cinco vocales.", facts: () => [['vowels', M.VOWELS.join(' ')]] },
  words1: { text: "Un marco, cinco palabras.", facts: () => [['words', `${M.WORDS1.length}`]] },
  ...each(M.DIG2, ({ w, pieces }, r) => [[`dig2${r}`, { text: `${w}: dos letras hacen un solo sonido.`, facts: () => [['letters', `${w.length}`], ['sounds', `${pieces.length}`]] }],
    [`chips2${r}`, { text: "Una ficha por cada sonido.", facts: () => [['chips', `${pieces.length}`]] }]]),
  ...each(M.PAIRS3, ([a, b], r) => [[`word3${r}`, { text: `${a} tiene una vocal corta. ${b} tiene una larga.`, facts: () => [['short', a], ['long', b]] }],
    [`e3${r}`, { text: "La e es muda. Hace que la vocal diga su nombre.", facts: () => [['vowel', a[1]], ['says', `su nombre, ${a[1]}`]] }]]),
  ...each(M.TEAMS4, (t, r) => [[`team4${r}`, { text: `${t.team} es un equipo de vocales.`, facts: () => [['word', t.w], ['sound', `long ${t.says}`]] }]]),
  ...each(M.WORDS5, (p, r) => [[`long5${r}`, { text: `${p.join('·')}: una vocal en cada parte.`, facts: () => [['parts', `${p.length}`], ['vowels', `${M.vowelsIn(p.join(''))}`]] }]]),
};
