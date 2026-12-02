// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Fonética", sub: "separar os sons das palavras",
    body: `
      <p class="lede">Para ler uma palavra nova, diga o som de cada letra.</p>
      <p>Depois junte os sons. Isso se chama <b>juntar os sons</b>.</p>
      <p>${M.BLEND0.join(', ')}. Diga os sons cada vez mais rápido: <b>${M.BLEND0.join('')}</b>!</p>`,
    cam: cam('open', 20, { dy: 0.3, el: 8 }), lit: 'word0', look: {}, scene: 'open',
    fig: "Juntando c, a, t",
  },
  {
    kicker: "2.1 · Educação Infantil", title: "Vogais curtas", sub: "a, e, i, o, u",
    body: `
      <p class="lede">${list(M.VOWELS)} são as <b>vogais</b>. As outras letras são consoantes.</p>
      <p>Aqui a primeira letra é ${M.FRAME1[0]} e a última é ${M.FRAME1[1]}. Só a vogal do meio muda.</p>
      <p>Cada vogal nova forma uma palavra nova: ${list(M.WORDS1)}.</p>`,
    cam: cam('vowels', 22, { dy: 0.4 }), lit: 'slot1', look: {}, scene: 'vowels',
    fig: "Uma moldura, cinco vogais",
  },
  {
    kicker: "2.2 · 1º ano", title: "Duas letras, um som", sub: "sh, ch, ck",
    body: `
      <p class="lede">Às vezes duas letras fazem <b>um só som</b>.</p>
      <p><b>sh</b> em ship, <b>ch</b> em chin e <b>ck</b> em duck fazem, cada um, um só som.</p>
      <p>Então ${M.DIG2[0].w} tem ${M.DIG2[0].w.length} letras, mas só ${M.DIG2[0].pieces.length} sons. Conte as fichas, não as letras.</p>`,
    cam: cam('digraphs', 22, { dy: 0.1 }), lit: 'dig20', look: {}, scene: 'digraphs',
    fig: "Duas letras em uma caixa",
  },
  {
    kicker: "2.3 · 1º ano", title: "O e mudo", sub: "cap and cape",
    body: `
      <p class="lede">Acrescente um <b>e</b> no fim de ${M.PAIRS3[0][0]} e ele diz <b>${M.PAIRS3[0][1]}</b>.</p>
      <p>Você não ouve o e. Mas ele faz a vogal antes dele dizer o seu próprio <b>nome</b>. Essa é uma <b>vogal longa</b>.</p>
      <ul class="rules">${M.PAIRS3.map(([a, b]) => `<li>${a} → <b>${b}</b></li>`).join('')}</ul>`,
    cam: cam('silente', 22, { dy: 0.1 }), lit: 'e30', look: {}, scene: 'silente',
    fig: "Um e no fim",
  },
  {
    kicker: "2.4 · 1º e 2º anos", title: "Duplas de vogais", sub: "duas vogais, um som longo",
    body: `
      <p class="lede">Duas vogais podem trabalhar como uma <b>dupla</b>.</p>
      <p>Juntas, elas fazem um só som de vogal longa.</p>
      <ul class="rules">${M.TEAMS4.map(t => `<li><b>${t.team}</b> em ${t.w} diz o ${t.says} longo</li>`).join('')}</ul>`,
    cam: cam('teams', 20, { dy: 0 }), lit: 'team40', look: {}, scene: 'teams',
    fig: "Duplas de vogais",
  },
  {
    kicker: "2.5 · 1º e 2º anos", title: "Palavras longas em partes", sub: "um som de vogal em cada parte",
    body: `
      <p class="lede">Uma palavra longa fica mais fácil em partes.</p>
      <p>Cada parte tem uma <b>vogal</b>. Quando duas consoantes ficam no meio, separe a palavra entre elas.</p>
      <p>${list(M.WORDS5.map(p => `${p.join('·')}`))}. Leia cada parte e depois junte as partes.</p>`,
    cam: cam('parts', 22, { dy: 0 }), lit: 'long51', look: {}, scene: 'parts',
    fig: "Separando palavras longas",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  sounds0: { text: "Diga cada som sozinho.", facts: s => [['said', `${M.said0(s.c)} of ${M.BLEND0.length}`]] },
  word0: { text: "Os sons, juntados numa palavra.", facts: () => [['word', M.BLEND0.join('')], ['sounds', `${M.BLEND0.length}`]] },
  frame1: { text: "Estas duas letras ficam iguais.", facts: () => [['first', M.FRAME1[0]], ['last', M.FRAME1[1]]] },
  slot1: { text: "A vogal curta no meio.", facts: s => [['word', M.WORDS1[Math.max(M.v1(s.c), 1) - 1]]] },
  vowels1: { text: "As cinco vogais.", facts: () => [['vowels', M.VOWELS.join(' ')]] },
  words1: { text: "Uma moldura, cinco palavras.", facts: () => [['words', `${M.WORDS1.length}`]] },
  ...each(M.DIG2, ({ w, pieces }, r) => [[`dig2${r}`, { text: `${w}: duas letras fazem um só som.`, facts: () => [['letters', `${w.length}`], ['sounds', `${pieces.length}`]] }],
    [`chips2${r}`, { text: "Uma ficha para cada som.", facts: () => [['chips', `${pieces.length}`]] }]]),
  ...each(M.PAIRS3, ([a, b], r) => [[`word3${r}`, { text: `${a} tem uma vogal curta. ${b} tem uma longa.`, facts: () => [['short', a], ['long', b]] }],
    [`e3${r}`, { text: "O e é mudo. Ele faz a vogal dizer o seu nome.", facts: () => [['vowel', a[1]], ['says', `o nome dela, ${a[1]}`]] }]]),
  ...each(M.TEAMS4, (t, r) => [[`team4${r}`, { text: `${t.team} é uma dupla de vogais.`, facts: () => [['word', t.w], ['sound', `long ${t.says}`]] }]]),
  ...each(M.WORDS5, (p, r) => [[`long5${r}`, { text: `${p.join('·')}: uma vogal em cada parte.`, facts: () => [['parts', `${p.length}`], ['vowels', `${M.vowelsIn(p.join(''))}`]] }]]),
};
