// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The fact text and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const text = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.HEADING}</b></p><p>${M.TEXT.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Leer para aprender", sub: "libros que dan datos",
    body: `
      <p class="lede">Algunos libros cuentan historias. Otros libros enseñan <b>datos</b> sobre cosas reales.</p>
      ${text}
      <p>Este capítulo muestra cómo aprender de un libro así.</p>`,
    cam: cam('open', 22, { dy: 0.2, el: 8 }), lit: 'book0', look: {}, scene: 'open',
    fig: "Libros que enseñan",
  },
  {
    kicker: "5.1 · Kínder a 2.º grado", title: "Preguntar y responder", sub: "who, what, when, where (quién, qué, cuándo, dónde)",
    body: `
      <p class="lede">Haz preguntas mientras lees. Luego busca las respuestas en las palabras.</p>
      <p><b>${M.SENT1.join(' ')}</b></p>
      <ul class="rules">${M.ASK1.map(a => `<li>${a[0]} <b>${M.answer1(a)}</b></li>`).join('')}</ul>`,
    cam: cam('ask', 28, { dy: 0.4 }), lit: 'answer1', look: {}, scene: 'ask',
    fig: "Preguntas y respuestas",
  },
  {
    kicker: "5.2 · Kínder y 1.er grado", title: "El tema principal", sub: "y los detalles clave",
    body: `
      <p class="lede">El <b>tema principal</b> es de lo que trata sobre todo un texto.</p>
      <p>Aquí el tema principal es <b>${M.TOPIC2.toLowerCase()}</b>.</p>
      <p>Los <b>detalles clave</b> son datos que cuentan más sobre el tema:</p>
      <ul class="rules">${M.DETAILS2.map(d => `<li>${d}</li>`).join('')}</ul>`,
    cam: cam('topic', 27, { dy: 0 }), lit: 'topic2', look: {}, scene: 'topic',
    fig: "Un tema y sus detalles",
  },
  {
    kicker: "5.3 · 1.er y 2.º grado", title: "Partes de una página", sub: "características del texto",
    body: `
      <p class="lede">Los libros que enseñan tienen partes que te ayudan.</p>
      <ul class="rules">${M.FEATURES3.map(([n, d]) => `<li><b>${n}</b>: ${d}.</li>`).join('')}</ul>
      <p>Mira estas partes antes de leer.</p>`,
    cam: cam('features', 24, { dy: 0.3 }), lit: 'now3', look: {}, scene: 'features',
    fig: "Título, imagen, pie de foto, palabra en negrita",
  },
  {
    kicker: "5.4 · 1.er y 2.º grado", title: "Imágenes que enseñan", sub: "un diagrama",
    body: `
      <p class="lede">Un <b>diagrama</b> es una imagen con etiquetas. Puede mostrar lo que las palabras solas no pueden.</p>
      <p>Este diagrama muestra cómo crece una rana: ${M.CYCLE4.map(s => s[0]).join(', ')}.</p>
      <p>Las flechas muestran el orden. Van en círculo, porque la rana vuelve a poner huevos.</p>`,
    cam: cam('cycle', 24, { dy: 0 }), lit: 'now4', look: {}, scene: 'cycle',
    fig: "El ciclo de vida de una rana",
  },
  {
    kicker: "5.5 · 2.º grado", title: "Pasos en orden", sub: "first, next, then, last (primero, luego, después, al final)",
    body: `
      <p class="lede">Algunos textos dicen cómo hacer algo. Los pasos van en orden.</p>
      <ul class="rules">${M.STEPS5.map(([w, s]) => `<li><b>${w}:</b> ${s}</li>`).join('')}</ul>
      <p>Palabras como first, next, then y last muestran el orden.</p>`,
    cam: cam('steps', 30, { dy: 0 }), lit: 'now5', look: {}, scene: 'steps',
    fig: "Plantar una semilla",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  shelf0: { text: "Libros que enseñan datos.", facts: () => [['books', M.BOOKS0.join(', ')]] },
  book0: { text: `El libro que leemos: ${M.HEADING}.`, facts: () => [['topic', M.BOOKS0[0].toLowerCase()]] },
  sent1: { text: "Una oración del libro.", facts: () => [['words', `${M.SENT1.length}`]] },
  asks1: { text: "Preguntas para hacer mientras lees.", facts: () => M.ASK1.map(a => [a[0], M.answer1(a)]) },
  answer1: { text: "Las palabras que responden la pregunta.", facts: s => { const a = M.ASK1[Math.max(M.q1(s.c), 1) - 1]; return [[a[0], M.answer1(a)]]; } },
  topic2: { text: "De qué trata sobre todo el texto.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  details2: { text: "Datos sobre el tema.", facts: () => [['details', `${M.DETAILS2.length}`]] },
  links2: { text: "Cada detalle cuenta algo sobre el tema.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  page3: { text: "Una página de un libro que enseña.", facts: () => [['parts', `${M.FEATURES3.length}`]] },
  heading3: { text: "El título dice de qué trata la página.", facts: () => [['heading', M.HEADING]] },
  picture3: { text: "La imagen muestra un renacuajo.", facts: () => [['shows', "a tadpole"]] },
  caption3: { text: "El pie de foto cuenta sobre la imagen.", facts: () => [['caption', M.CAPTION3]] },
  print3: { text: "Las palabras de la página.", facts: () => [['lines', '4']] },
  bold3: { text: "Una palabra en negrita es importante.", facts: () => [['word', M.BOLD3]] },
  now3: { text: "La parte de la página que estamos mirando.", facts: s => { const [n, d] = M.FEATURES3[Math.max(M.f3(s.c), 1) - 1]; return [[n, d]]; } },
  ...each(M.CYCLE4, ([n, d], i) => [[`stage4${i}`, { text: `El ${n}: ${d}.`, facts: () => [['stage', `${i + 1} of ${M.CYCLE4.length}`]] }]]),
  arrows4: { text: "Las flechas muestran el orden.", facts: () => [['stages', `${M.CYCLE4.length}`]] },
  now4: { text: "La etapa que estamos mirando.", facts: s => [['stage', M.CYCLE4[Math.max(M.s4(s.c), 1) - 1][0]]] },
  ...each(M.STEPS5, ([w, st], i) => [[`step5${i}`, { text: `${w}: ${st}`, facts: () => [['step', `${i + 1} of ${M.STEPS5.length}`]] }]]),
  now5: { text: "El paso en el que vamos.", facts: s => { const [w, st] = M.STEPS5[Math.max(M.s5(s.c), 1) - 1]; return [[w, st]]; } },
};
