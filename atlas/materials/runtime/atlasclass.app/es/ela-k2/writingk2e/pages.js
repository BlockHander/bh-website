// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every model sentence and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Escritura", sub: "opiniones, datos y cuentos",
    body: `
      <p class="lede">Quienes escriben ponen sus ideas en oraciones.</p>
      <p>Cada oración empieza con una <b>letra mayúscula</b>. Termina con un <b>punto</b>, un signo de interrogación o un signo de exclamación.</p>
      <p>Escribimos para decir lo que pensamos, para enseñar datos y para contar cuentos.</p>`,
    cam: cam('open', 22, { dy: 0.3, el: 8 }), lit: 'write0', look: {}, scene: 'open',
    fig: "Una página de escritura",
  },
  {
    kicker: "6.1 · Kínder y 1.er grado", title: "Lo que pienso", sub: "escribir una opinión",
    body: `
      <p class="lede">Una <b>opinión</b> es lo que piensas o lo que te gusta.</p>
      <ul class="rules">${M.OPIN1.map(([r, s]) => `<li><b>${cap(r)}:</b> ${s}</li>`).join('')}</ul>
      <p>Di tu opinión. Da razones. Luego ciérrala.</p>`,
    cam: cam('opinion', 24, { dy: 0.2 }), lit: 'opinion1', look: {}, scene: 'opinion',
    fig: "Una opinión y sus razones",
  },
  {
    kicker: "6.2 · 2.º grado", title: "Palabras de enlace", sub: "because, and, also",
    body: `
      <p class="lede">Las <b>palabras de enlace</b> unen tus ideas.</p>
      <p><b>Because</b> une una opinión con su razón: ${M.LINK2[0].join(' ')}</p>
      <p><b>Also</b> agrega una razón más: ${M.LINK2[1].join(' ')}</p>`,
    cam: cam('linking', 24, { dy: 0.2 }), lit: 'link20', look: {}, scene: 'linking',
    fig: "Unir ideas",
  },
  {
    kicker: "6.3 · de Kínder a 2.º grado", title: "Escribir para enseñar", sub: "un tema y datos",
    body: `
      <p class="lede">Algunos textos enseñan. Dicen <b>datos</b> sobre un <b>tema</b>.</p>
      <p>Primero nombra el tema. Luego da datos sobre él. Termina con una oración de cierre.</p>
      <p>Aquí el tema es ${M.TOPIC3.toLowerCase()}. Hay ${M.INFO3.filter(([r]) => r === 'fact').length} datos.</p>`,
    cam: cam('inform', 27, { dx: -0.6, dy: 0 }), lit: 'topic3', look: {}, scene: 'inform',
    fig: "Un tema y sus datos",
  },
  {
    kicker: "6.4 · de Kínder a 2.º grado", title: "Contar una historia", sub: "first, next, then, last (primero, luego, después, al final)",
    body: `
      <p class="lede">Un cuento dice lo que pasó, <b>en orden</b>.</p>
      <ul class="rules">${M.STORY4.map(([w, s]) => `<li><b>${w}</b>, ${s[0].toLowerCase()}${s.slice(1)}</li>`).join('')}</ul>
      <p>Las palabras de tiempo como first, next, then y last muestran el orden.</p>`,
    cam: cam('narrate', 30, { dy: 0 }), lit: 'now4', look: {}, scene: 'narrate',
    fig: "Un cuento en cuatro pasos",
  },
  {
    kicker: "6.5 · 1.er y 2.º grado", title: "Mejóralo", sub: "agrega detalles",
    body: `
      <p class="lede">Quienes escriben bien releen su trabajo y lo mejoran.</p>
      <p>El primer intento: <b>${M.BEFORE5.join(' ')}</b></p>
      <p>¿Qué clase de perro? ¿Dónde? Agrega detalles: <b>${M.AFTER5.join(' ')}</b></p>
      <p>${M.BEFORE5.length} palabras se volvieron ${M.AFTER5.length}. Ahora quien lea puede imaginarlo.</p>`,
    cam: cam('revise', 28, { dy: 0.2 }), lit: 'added5', look: {}, scene: 'revise',
    fig: "Agregar detalles",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  page0: { text: "Una página de oraciones.", facts: () => [['sentences', `${M.PAGE0.length}`]] },
  write0: { text: "La primera oración de la página.", facts: () => [["empieza con", "una mayúscula"], ["termina con", "un punto"]] },
  ...each(M.OPIN1, ([r, s], i) => [[['opinion1', 'reason1a', 'reason1b', 'ending1'][i], { text: s, facts: () => [['part', r]] }]]),
  ...each(M.LINK2, ([a, w, b], r) => [[`chunks2${r}`, { text: `${a} ${w} ${b}`, facts: () => [["palabra de enlace", w]] }], [`link2${r}`, { text: `“${w}” une las dos partes.`, facts: () => [['word', w]] }]]),
  topic3: { text: `El tema es ${M.TOPIC3.toLowerCase()}.`, facts: () => [['topic', M.TOPIC3.toLowerCase()]] },
  facts3: { text: "Una oración del tema y luego los datos.", facts: () => M.INFO3.slice(0, -1).map(([r, s]) => [r, s]) },
  ending3: { text: "El final cierra el texto.", facts: () => [['ending', M.INFO3.at(-1)[1]]] },
  ...each(M.STORY4, ([w, s], i) => [[`panel4${i}`, { text: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, facts: () => [['step', `${i + 1} of ${M.STORY4.length}`]] }]]),
  order4: { text: "Los pasos van en orden.", facts: () => [["palabras de tiempo", M.STORY4.map(([w]) => w.toLowerCase()).join(', ')]] },
  now4: { text: "El paso que estamos contando.", facts: s => { const [w, st] = M.STORY4[Math.max(M.s4(s.c), 1) - 1]; return [[w, st]]; } },
  draft5: { text: "Las palabras del primer intento.", facts: () => [["primer intento", M.BEFORE5.join(' ')]] },
  added5: { text: "Los detalles dicen cómo es y dónde.", facts: () => [['added', `${M.ADDED5.length} words`], ['words', `${M.BEFORE5.length} → ${M.AFTER5.length}`]] },
};
