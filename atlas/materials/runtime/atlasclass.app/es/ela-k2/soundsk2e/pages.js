// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');
const snd = xs => xs.map(s => `/${s}/`).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Letras y sonidos", sub: "el alfabeto, la letra impresa y los sonidos de las palabras",
    body: `
      <p class="lede">El alfabeto tiene ${M.ABC.length} letras.</p>
      <p>Cada letra tiene un <b>nombre</b>. Cada letra también representa un <b>sonido</b>. Juntamos los sonidos para formar palabras.</p>
      <p>Di las letras con la ficha roja: a, b, c, hasta la z.</p>`,
    cam: cam('open', 31, { el: 8 }), lit: 'said', look: {}, scene: 'open',
    fig: "El alfabeto",
  },
  {
    kicker: "1.1 · Kínder", title: "Cómo leemos una página", sub: "de izquierda a derecha, de arriba hacia abajo",
    body: `
      <p class="lede">Leemos de <b>izquierda a derecha</b>.</p>
      <p>Al final de una línea, <b>bajamos</b> a la línea siguiente. Luego empezamos otra vez por la izquierda.</p>
      <p>Entre dos palabras hay un <b>espacio</b>. Esta página tiene ${M.LINES1.length} líneas y ${M.WORDS1} palabras.</p>
      <p>La línea roja muestra en qué palabra estamos.</p>`,
    cam: cam('print', 27, { dy: 0.3 }), lit: 'finger1', look: {}, scene: 'print',
    fig: "Leer una página",
  },
  {
    kicker: "1.2 · Kínder", title: "Letras mayúsculas y minúsculas", sub: "letras mayúsculas y letras minúsculas",
    body: `
      <p class="lede">Cada letra tiene dos formas: una letra <b>mayúscula</b> y una letra <b>minúscula</b>.</p>
      <p>${list(M.PAIRS2.map(([C, s]) => `${C} and ${s}`))} son pares. Cada par tiene el mismo nombre y el mismo sonido.</p>
      <p>Mira cómo cada minúscula se mueve bajo su mayúscula.</p>`,
    cam: cam('cases', 20, { dy: -0.3 }), lit: 'match2', look: {}, scene: 'cases',
    fig: "Unir mayúsculas y minúsculas",
  },
  {
    kicker: "1.3 · Kínder", title: "Palabras que riman", sub: "los mismos sonidos al final",
    body: `
      <p class="lede">Las palabras <b>riman</b> cuando terminan con los mismos sonidos.</p>
      <p>Las fichas azules dicen -at. Se quedan quietas. Solo cambia la primera letra.</p>
      <p>${list(M.RHYMES3)}: todas riman.</p>`,
    cam: cam('rhyme', 23, { dy: 0.1 }), lit: 'onset3', look: {}, scene: 'rhyme',
    fig: "Palabras que terminan en -at",
  },
  {
    kicker: "1.4 · Kínder", title: "Aplaude las partes", sub: 'syllables',
    body: `
      <p class="lede">Algunas palabras tienen una parte. Otras tienen más. Las partes se llaman <b>sílabas</b>.</p>
      <p>Aplaude una vez por cada parte.</p>
      <ul class="rules">${M.WORDS4.map(p => `<li><b>${p.join('·')}</b>: ${p.length} ${p.length === 1 ? 'clap' : 'claps'}</li>`).join('')}</ul>`,
    cam: cam('syllables', 21, { dy: 0 }), lit: 'butterfly4', look: {}, scene: 'syllables',
    fig: "Aplaudir las sílabas",
  },
  {
    kicker: "1.5 · Kínder y 1.er grado", title: "Los sonidos de una palabra", sub: "una ficha por cada sonido",
    body: `
      <p class="lede">Di una palabra despacio. Escucha cada sonido.</p>
      <p>Empuja una ficha a una caja por cada sonido que oigas.</p>
      <p><b>${M.WORDS5[0].w}</b> tiene ${M.WORDS5[0].sounds.length} sonidos: ${snd(M.WORDS5[0].sounds)}.</p>
      <p><b>${M.WORDS5[1].w}</b> tiene ${M.WORDS5[1].sounds.length} sonidos: ${snd(M.WORDS5[1].sounds)}.</p>`,
    cam: cam('sounds', 21, { dy: 0.2 }), lit: 'chips50', look: {}, scene: 'sounds',
    fig: "Cajas de sonidos",
  },
];

// breakdowns, one per assembly in world.js
const parts4 = Object.fromEntries(M.WORDS4.map((p, i) => [['dog4', 'rabbit4', 'picnic4', 'butterfly4'][i], { text: `${p.join('·')}: ${p.length} ${p.length === 1 ? 'part' : 'parts'}.`, facts: () => [['claps', `${p.length}`]] }]));
export const PLATES = {
  abc: { text: "Las 26 letras del alfabeto, en orden.", facts: () => [['letters', `${M.ABC.length}`], ['first', 'a'], ['last', 'z']] },
  said: { text: "La letra que decimos ahora.", facts: s => [['letter', M.ABC[Math.max(M.said0(s.c), 1) - 1]], ['number', `${Math.max(M.said0(s.c), 1)} of ${M.ABC.length}`]] },
  page1: { text: "Una página con tres líneas de palabras.", facts: () => [['lines', `${M.LINES1.length}`], ['words', `${M.WORDS1}`]] },
  finger1: { text: "La palabra que leemos ahora.", facts: s => { const [l, k] = M.where1(Math.max(M.read1(s.c), 1)); return [['line', `${l + 1}`], ['word', M.LINES1[l][k]]]; } },
  caps2: { text: "Letras mayúsculas, en la fila de arriba.", facts: () => [['capitals', M.PAIRS2.map(p => p[0]).join(' ')]] },
  small2: { text: "Letras minúsculas, subiendo hacia sus mayúsculas.", facts: () => [['small', M.PAIRS2.map(p => p[1]).join(' ')]] },
  match2: { text: "Una mayúscula y su minúscula.", facts: s => { const n = Math.max(M.matched2(s.c), 1); return [['pair', M.PAIRS2[n - 1].join(' and ')]]; } },
  rime3: { text: "La terminación -at no cambia.", facts: () => [['ending', '-at']] },
  onset3: { text: "La primera letra cambia la palabra.", facts: s => [['word', M.RHYMES3[Math.max(M.on3(s.c), 1) - 1]]] },
  list3: { text: "Todas estas palabras riman.", facts: () => [['words', `${M.RHYMES3.length}`]] },
  ...parts4,
  word50: { text: `${M.WORDS5[0].w}: una letra por cada sonido.`, facts: () => [['letters', `${M.WORDS5[0].w.length}`], ['sounds', `${M.WORDS5[0].sounds.length}`]] },
  chips50: { text: "Una ficha por cada sonido.", facts: () => [['sounds', snd(M.WORDS5[0].sounds)]] },
  word51: { text: `${M.WORDS5[1].w}: una letra por cada sonido.`, facts: () => [['letters', `${M.WORDS5[1].w.length}`], ['sounds', `${M.WORDS5[1].sounds.length}`]] },
  chips51: { text: "Una ficha por cada sonido.", facts: () => [['sounds', snd(M.WORDS5[1].sounds)]] },
};
