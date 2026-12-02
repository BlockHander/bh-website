// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = w => `“${w}”`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Palabras de uso frecuente y fluidez", sub: "palabras que sabes de memoria y leer con fluidez",
    body: `
      <p class="lede">Algunas palabras aparecen una y otra vez.</p>
      <p>${M.CARDS0.slice(0, 4).map(q).join(', ')} y ${q(M.CARDS0[4])} están en casi todos los libros.</p>
      <p>Apréndelas de memoria. Así podrás leerlas de un vistazo, sin separar los sonidos.</p>`,
    cam: cam('open', 23, { dy: 0.2, el: 8 }), lit: 'top0', look: {}, scene: 'open',
    fig: "Tarjetas de palabras",
  },
  {
    kicker: "3.1 · Kínder", title: "Palabras de uso frecuente", sub: "encuéntralas rápido",
    body: `
      <p class="lede">${q(M.TARGET1)} es la palabra que más vemos.</p>
      <p>Mira esta oración: <b>${M.WORDS1.join(' ')}</b></p>
      <p>${q(M.TARGET1)} está ${M.COUNT1} veces. La primera empieza con T mayúscula. Sigue siendo la misma palabra.</p>`,
    cam: cam('sight', 23, { dy: -0.3 }), lit: 'found1', look: {}, scene: 'sight',
    fig: `Encontrar ${q(M.TARGET1)}`,
  },
  {
    kicker: "3.2 · 1.er y 2.º grado", title: "Palabras difíciles", sub: "aprende una parte de memoria",
    body: `
      <p class="lede">La mayoría de las palabras dicen lo que dicen sus letras. Unas pocas tienen una parte difícil.</p>
      <ul class="rules">${M.HEART2.map(h => `<li>En <b>${h.w}</b>, ${h.pieces[h.odd]} dice /${h.says}/.</li>`).join('')}</ul>
      <p>Lee el resto de la palabra sonido por sonido. Aprende de memoria la parte roja.</p>`,
    cam: cam('tricky', 21, { dy: 0 }), lit: 'heart20', look: {}, scene: 'tricky',
    fig: "Partes difíciles",
  },
  {
    kicker: "3.3 · 1.er y 2.º grado", title: "Leer con fluidez", sub: "palabras en grupos",
    body: `
      <p class="lede">Leer bien suena como hablar.</p>
      <p>No te detengas después de cada palabra. Lee juntas las palabras que van juntas, como un solo grupo.</p>
      <p>${M.PHR3.map(p => p.join(' ')).join(' / ')}</p>
      <p>Son ${M.PHR3.length} grupos, no ${M.PHR3.flat().length} paradas.</p>`,
    cam: cam('phrases', 33, { dy: 0.2 }), lit: 'phrase3', look: {}, scene: 'phrases',
    fig: "Palabras en grupos",
  },
  {
    kicker: "3.4 · 1.er y 2.º grado", title: "Leer con emoción", sub: "el signo final le dice a tu voz qué hacer",
    body: `
      <p class="lede">Mira el signo del final. Le dice a tu voz qué hacer.</p>
      <ul class="rules">
        <li>Un <b>punto</b> (.): tu voz baja y se detiene.</li>
        <li>Un <b>signo de interrogación</b> (?): tu voz sube.</li>
        <li>Un <b>signo de exclamación</b> (!): dilo con fuerza.</li>
      </ul>`,
    cam: cam('expression', 22, { dy: 0.4 }), lit: 'voice41', look: {}, scene: 'expression',
    fig: "Tres signos finales",
  },
  {
    kicker: "3.5 · 1.er y 2.º grado", title: "Revisa y corrige", sub: "¿tiene sentido?",
    body: `
      <p class="lede">Los buenos lectores revisan. ¿Tiene sentido?</p>
      <p>Aquí un lector dice “${M.SENT5.slice(0, M.AT5).join(' ')} ${M.MISS5}.” Eso no tiene sentido.</p>
      <p>Entonces el lector se detiene, mira la palabra otra vez y lee de nuevo: <b>${M.SENT5.join(' ')}</b></p>`,
    cam: cam('fix', 22, { dy: 0.5 }), lit: 'fix5', look: {}, scene: 'fix',
    fig: "Leer otra vez para corregir una palabra",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  cards0: { text: "Palabras para saber de memoria.", facts: () => [['cards', `${M.CARDS0.length}`]] },
  top0: { text: "La palabra que se lee ahora.", facts: s => [['word', M.CARDS0[Math.max(M.card0(s.c), 1) - 1]]] },
  sent1: { text: "Una oración con palabras de uso frecuente.", facts: () => [['words', `${M.WORDS1.length}`]] },
  scan1: { text: "La palabra que leemos ahora.", facts: s => [['word', M.WORDS1[Math.max(M.scan1(s.c), 1) - 1]]] },
  found1: { text: `Cada ${q(M.TARGET1)} que encontramos.`, facts: s => [['found', `${M.found1(s.c)} of ${M.COUNT1}`]] },
  ...each(M.HEART2, (h, r) => [[`heart2${r}`, { text: `${h.w}: ${h.pieces[h.odd]} es la parte difícil.`, facts: () => [['sounds', `${h.pieces.length}`], ["parte difícil", `${h.pieces[h.odd]} dice /${h.says}/`]] }]]),
  words3: { text: "Las palabras de la oración.", facts: () => [['words', `${M.PHR3.flat().length}`]] },
  phrase3: { text: "Un grupo de palabras que se leen juntas.", facts: s => [['group', `${Math.max(M.p3(s.c), 1)} of ${M.PHR3.length}`], ['words', M.PHR3[Math.max(M.p3(s.c), 1) - 1].join(' ')]] },
  ...each(M.SENT4, (t, r) => [[`sent4${r}`, { text: `${t.words.join(' ')}${t.end}`, facts: () => [["signo final", t.end]] }],
    [`voice4${r}`, { text: `La voz ${t.voice}.`, facts: () => [["signo final", t.end]] }]]),
  sent5: { text: "La oración para leer.", facts: () => [['words', `${M.SENT5.length}`]] },
  fix5: { text: `${q(M.MISS5)} no tiene sentido. ${q(M.RIGHT5)} sí.`, facts: () => [['misread', M.MISS5], ['fixed', M.RIGHT5]] },
  read5: { text: "Dónde está el lector.", facts: s => [['word', `${Math.max(M.read5(s.c), 1)} of ${M.SENT5.length}`]] },
};
