// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sample essay comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Escritura de opinión", sub: "una opinión, razones y hechos",
    body: `
      <p class="lede">En un texto de <b>opinión</b> dices lo que piensas e intentas que los lectores estén de acuerdo. La buena escritura de opinión se construye como un edificio.</p>
      ${essay(M.OPINION)}
      <p>En la figura, primero van los hechos, las razones se apoyan en los hechos y la opinión descansa arriba. Si quitas los hechos, todo se tambalea.</p>`,
    cam: cam('pillars', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'plOpinion', look: {}, scene: 'pillars',
    fig: "Una opinión, construida sobre razones",
  },
  {
    kicker: "5.1 · Grados 3–4", title: "Hecho u opinión", sub: "lo que se puede comprobar y lo que alguien piensa",
    body: `
      <p class="lede">Un <b>hecho</b> se puede probar como verdadero o falso. Una <b>opinión</b> es lo que alguien piensa o siente. La gente puede estar en desacuerdo con ella.</p>
      ${rows(['statement', "hecho u opinión"], M.SORT)}
      <p>Palabras como <i>${M.OPINION_WORDS.join('</i>, <i>')}</i> suelen indicar una opinión.</p>
      <p>Un texto de opinión empieza con una <b>declaración de opinión</b>: una oración clara que dice lo que piensas. “${M.OPINION}”</p>`,
    cam: cam('sort', 11, { az: 6, el: 6, dy: 0.2 }), lit: 'srStatements', look: {}, scene: 'sort',
    fig: "Hechos y opiniones, clasificados",
  },
  {
    kicker: "5.2 · Grados 3–5", title: "Razones y hechos", sub: "por qué lo piensas y cómo lo sabes",
    body: `
      <p class="lede">Una <b>razón</b> dice <i>por qué</i> tienes tu opinión. Cada razón necesita <b>hechos y detalles</b> que la apoyen.</p>
      ${rows(['reason', "hechos y detalles"], M.REASONS.map(r => [r.reason, r.fact]))}
      <p>Dos o tres razones fuertes son mejores que muchas débiles. Ponlas en un orden lógico, por ejemplo, dejando la más fuerte para el final.</p>
      <p>Los hechos pueden venir de libros, artículos, entrevistas o de lo que tú mismo mediste. (Los números de aquí son de una escuela inventada.)</p>`,
    cam: cam('pillars', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'plFacts', look: {}, scene: 'pillars',
    fig: "Hechos bajo las razones",
  },
  {
    kicker: "5.3 · Grados 3–4", title: "Introducción, desarrollo y conclusión", sub: "la forma de un ensayo de opinión",
    body: `
      <p class="lede">Un ensayo de opinión tiene un principio, un medio y un final.</p>
      ${rows(['part', "qué hace"], M.PARTS)}
      <p>La <b>introducción</b> atrapa al lector con un gancho y luego dice la opinión:</p>
      ${essay(`${M.HOOK} ${M.OPINION}`)}
      <p>Cada párrafo de <b>desarrollo</b> da una razón con sus hechos. La <b>conclusión</b> repite la opinión con otras palabras:</p>
      ${essay(M.CONCLUSION)}`,
    cam: cam('stack', 11, { az: -6, el: 4, dx: 1.6 }), lit: 'skParts', look: {}, scene: 'stack',
    fig: "Las partes, en orden",
  },
  {
    kicker: "5.4 · Grados 3–5", title: "Palabras de enlace", sub: "unir una opinión con sus razones",
    body: `
      <p class="lede">Las <b>palabras de enlace</b> unen tu opinión, tus razones y tus ejemplos, para que el lector pueda seguir lo que piensas.</p>
      ${essay("Our school should start a recycling club <b>because</b> it would cut our trash. <b>For example</b>, the cafeteria fills six bags a day.")}
      ${rows(["palabras de enlace", 'job'], M.LINKS.map(([w, j]) => [w, j]))}
      <p>Los escritores de 3.er grado usan <i>because</i>, <i>therefore</i>, <i>since</i> y <i>for example</i>. En 4.º se suman <i>for instance</i>, <i>in order to</i> e <i>in addition</i>; en 5.º, <i>consequently</i> y <i>specifically</i>.</p>`,
    cam: cam('links', 20, { az: 6, el: 6, dy: 0.6 }), lit: 'lkWords', look: {}, scene: 'links',
    fig: "Palabras de enlace que unen ideas",
  },
  {
    kicker: "5.5 · Grados 3–5", title: "Revisar y corregir", sub: "mejorar un borrador",
    body: `
      <p class="lede">Un primer borrador es solo el comienzo. <b>Revisar</b> hace las ideas más claras y más fuertes. <b>Corregir</b> arregla los errores.</p>
      <p>Para revisar, pregúntate: ¿Mi opinión es clara? ¿Cada razón tiene un dato? ¿Usé palabras vagas como <i>good</i>, <i>stuff</i> y <i>fun</i>?</p>
      ${rows(['draft', 'revised'], M.DRAFT.map((d, i) => [d, M.REVISED[i]]).slice(1))}
      <p>Después corrige con <b>CUPS</b>:</p>
      ${rows(['', 'check'], M.CUPS)}
      <p>Lee tu trabajo en voz alta o intercámbialo con un compañero. Los errores se oyen mejor de lo que se ven.</p>`,
    cam: cam('revise', 11, { az: -6, el: 4 }), lit: 'rvLines', look: {}, scene: 'revise',
    fig: "Oraciones débiles cambiadas por oraciones fuertes",
  },
];

export const PLATES = {
  plFacts: { text: "Hechos y detalles: los cimientos.", facts: () => M.REASONS.map((r, i) => [`fact ${i + 1}`, r.fact]) },
  plReasons: { text: "Las razones, cada una sobre sus hechos.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  plOpinion: { text: "La opinión, apoyada en las razones.", facts: () => [['opinion', M.OPINION]] },
  srBins: { text: "Un hecho se puede comprobar; una opinión es lo que alguien piensa.", facts: () => [['facts', String(M.SORT.filter(s => s[1] === 'fact').length)], ['opinions', String(M.SORT.filter(s => s[1] === 'opinion').length)]] },
  srStatements: { text: "Cada enunciado cae en su caja.", facts: () => M.SORT.map(([t, k]) => [k, t]) },
  skParts: { text: "Un ensayo de opinión, parte por parte.", facts: () => M.PARTS },
  lkIdeas: { text: "Las ideas que unen las palabras de enlace.", facts: () => [['opinion', M.LINKED[0]], ['reason', M.LINKED[2]], ['example', M.LINKED[4]]] },
  lkWords: { text: "Palabras de enlace.", facts: () => [['because', "da una razón"], ["por ejemplo", "da un ejemplo"]] },
  rvPage: { text: "El primer borrador.", facts: () => M.DRAFT.map((d, i) => [`line ${i + 1}`, d]) },
  rvLines: { text: "Las oraciones revisadas: concretas, con hechos.", facts: () => M.REVISED.slice(1).map((d, i) => [`line ${i + 2}`, d]) },
};
