// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The report and the story come from model.js. Kickers name the Common Core standards.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sample = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Escritura informativa y narrativa", sub: "datos en grupos y cuentos en orden",
    body: `
      <p class="lede">La escritura informativa enseña al lector sobre un tema. La escritura narrativa cuenta un cuento. Las dos necesitan un plan.</p>
      <p>Antes de escribir un informe sobre ${M.TOPIC.toLowerCase()}, clasifica tus datos. En la figura, cada dato cae en la caja de su subtema: ${M.GROUPS.join(', ')}.</p>
      <p>Cada caja se convierte en un párrafo. Ese solo paso convierte un montón de notas en un informe.</p>`,
    cam: cam('sortbox', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'gbFacts', look: {}, scene: 'sortbox',
    fig: "Datos clasificados en subtemas",
  },
  {
    kicker: "6.1 · Grados 3–5", title: "Presentar y agrupar", sub: "la forma de un informe",
    body: `
      <p class="lede">Un texto informativo empieza <b>presentando el tema</b> y luego <b>agrupa la información relacionada</b>.</p>
      ${rows(['subtopic', 'facts'], M.GROUPS.map((g, i) => [g, M.FACTS.filter(f => f[1] === i).map(f => f[0]).join('; ')]))}
      <p>Cada grupo tiene su propio párrafo y, muchas veces, su propio <b>título</b> (heading). Las imágenes, los diagramas y las gráficas también pueden ayudar a explicar.</p>
      ${sample("Octopuses are some of the strangest animals in the sea. They have amazing bodies, clever ways to catch food, and even cleverer ways to hide.")}
      <p>Esta introducción nombra el tema y anticipa los tres grupos.</p>`,
    cam: cam('sortbox', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'gbBoxes', look: {}, scene: 'sortbox',
    fig: "Tres subtemas, tres párrafos",
  },
  {
    kicker: "6.2 · Grados 4–5", title: "Desarrollar el tema", sub: "datos, definiciones, ejemplos y citas",
    body: `
      <p class="lede">Un párrafo se hace fuerte cuando <b>desarrollas</b> su idea con distintas clases de información.</p>
      ${rows(['kind', 'example'], M.KINDS)}
      <p>Mezcla las clases. Una definición ayuda al lector con una palabra nueva; un ejemplo hace fácil imaginar un dato; una cita de un experto le da peso.</p>
      <p>Termina con una <b>oración final</b> (concluding statement) que resuma el tema: “Octopuses survive by being clever.”</p>`,
    cam: cam('develop', 9.5, { az: -6, el: 6, dx: -0.6, dy: 0.6 }), lit: 'dvPieces', look: {}, scene: 'develop',
    fig: "Un tema, desarrollado",
  },
  {
    kicker: "6.3 · Grados 4–5", title: "Palabras precisas", sub: "la palabra exacta, no la casi correcta",
    body: `
      <p class="lede">Las palabras <b>precisas</b> dicen exactamente lo que quieres decir. Ayudan al lector a ver, oír y entender.</p>
      ${rows(['vague', 'precise'], M.PRECISE)}
      <p>La escritura informativa también usa <b>vocabulario específico del tema</b> (domain-specific vocabulary), las palabras de la materia: ${M.DOMAIN.map(w => `<i>${w}</i>`).join(', ')}. Explica cada una la primera vez que la uses.</p>
      <p>En los cuentos, los verbos fuertes y las palabras de los sentidos hacen el mismo trabajo: no “the dog went”, sino “the dog bolted”.</p>`,
    cam: cam('precise', 9.5, { az: 6, el: 4, dx: -1.2, dy: 0 }), lit: 'prPrecise', look: {}, scene: 'precise',
    fig: "Palabras vagas, cambiadas",
  },
  {
    kicker: "6.4 · Grados 3–5", title: "Escribir un cuento", sub: "un narrador, personajes y sucesos en orden",
    body: `
      <p class="lede">Una <b>narración</b> (narrative) cuenta sucesos reales o imaginados. Empieza planteando la <b>situación</b>: quién, dónde y qué está pasando.</p>
      ${rows(['part', 'event'], M.STORY)}
      <p>Presenta pronto al narrador y a los personajes. Luego deja que los sucesos se desarrollen en un orden que tenga sentido, de modo que cada uno lleve al siguiente.</p>
      <p>Los mejores cuentos giran en torno a un <b>problema</b>. Aquí es el miedo de Maya al trampolín alto.</p>`,
    cam: cam('timeline', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'tlMaya', look: {}, scene: 'timeline',
    fig: "Un cuento, suceso por suceso",
  },
  {
    kicker: "6.5 · Grados 3–5", title: "Muestra, no cuentes", sub: "diálogo y descripción",
    body: `
      <p class="lede">En lugar de decirle al lector cómo se siente un personaje, <b>muéstralo</b> con acciones, diálogo y detalles.</p>
      ${sample(M.TELL)}
      <p>Eso cuenta. Esto muestra:</p>
      ${sample("Maya’s knees shook on the ladder. She counted the steps out loud. At the top, her toes curled over the edge. “Is it always this high?” she whispered.")}
      <p>El lector deduce que Maya está nerviosa y lo siente con ella. El <b>diálogo</b> (dialogue, lo que dicen los personajes) y la <b>descripción</b> (description, lo que hacen y lo que podrías ver, oír o sentir) son los que muestran.</p>`,
    cam: cam('show', 10, { az: 6, el: 4, dy: 0.4 }), lit: 'swShow', look: {}, scene: 'show',
    fig: "Detalles que muestran, alrededor de un personaje",
  },
  {
    kicker: "6.6 · Grados 3–5", title: "Transiciones y finales", sub: "avanzar en el tiempo y terminar bien",
    body: `
      <p class="lede">Las <b>transiciones</b> (transitions) le dicen al lector cuándo pasan las cosas y ayudan a que un cuento se mueva entre lugares y personas.</p>
      ${rows(["para mostrar", 'transitions'], M.TRANSITIONS)}
      <p>En la figura, la historia de Maya va en una línea y la de su papá en otra. <i>Meanwhile</i> y <i>at the same moment</i> saltan de una a otra.</p>
      <p>Termina con una <b>conclusión</b> que se desprenda de los sucesos y dé sensación de cierre:</p>
      ${sample(M.ENDING)}`,
    cam: cam('tracks', 11, { az: -6, el: 6 }), lit: 'trToken', look: {}, scene: 'tracks',
    fig: "Dos líneas de sucesos, unidas por transiciones",
  },
];

export const PLATES = {
  gbBoxes: { text: "Una caja para cada subtema: cada una se convierte en un párrafo.", facts: () => M.GROUPS.map((g, i) => [g, `${M.FACTS.filter(f => f[1] === i).length} facts`]) },
  gbFacts: { text: "Los datos, cada uno clasificado en su subtema.", facts: () => M.FACTS.map(([t, g]) => [M.GROUPS[g], t]) },
  dvTopic: { text: "El tema que desarrolla el párrafo.", facts: () => [['topic', "cómo se esconden los pulpos"]] },
  dvPieces: { text: "Cada clase de información suma al tema.", facts: () => M.KINDS.map(([k]) => [k, 'added']) },
  prVague: { text: "Palabras vagas: casi correctas.", facts: () => M.PRECISE.map(p => [p[0], '→ ' + p[1]]) },
  prPrecise: { text: "Palabras precisas: exactamente correctas.", facts: () => M.PRECISE.map(p => [p[1], "en lugar de " + p[0]]) },
  tlEvents: { text: "Los sucesos, en orden.", facts: () => M.STORY.map(([p, t]) => [p, t]) },
  tlMaya: { text: "Maya avanza por el cuento.", facts: s => [['now', M.STORY[Math.round(M.walk4(s.c))][1]]] },
  swTell: { text: "Una oración que cuenta.", facts: () => [['telling', M.TELL]] },
  swMaya: { text: "Maya, en lo alto de la escalera.", facts: () => [['feeling', "nerviosa (mostrado, no contado)"]] },
  swShow: { text: "Detalles que muestran cómo se siente.", facts: () => M.SHOW.map((t, i) => [`detail ${i + 1}`, t]) },
  trTracks: { text: "Dos líneas de sucesos que ocurren a la vez.", facts: () => M.TRACKS.map((t, r) => [r ? "Dad" : "Mayas", t.join(' → ')]) },
  trToken: { text: "Dónde está ahora el cuento y la transición que lo llevó ahí.", facts: s => [['transition', M.HOPS[M.hop6(s.c)][0]]] },
};
