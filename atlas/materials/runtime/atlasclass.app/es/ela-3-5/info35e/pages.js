// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The articles come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const text = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Leer textos informativos", sub: "idea principal, estructura, evidencia y relatos",
    body: `
      <p class="lede">El texto informativo enseña datos sobre el mundo real: artículos, libros de texto, sitios web, guías de instrucciones.</p>
      ${text(M.BEES.join(' '), "“The Busy Hive,” escrito para Atlas")}
      <p>Todo buen artículo se construye alrededor de una <b>idea principal</b>, sostenida por <b>detalles clave</b>, como la cubierta de una mesa sobre sus patas. Esa es la figura.</p>`,
    cam: cam('table', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'mnIdea', look: {}, scene: 'table',
    fig: "Una idea principal sobre sus detalles clave",
  },
  {
    kicker: "4.1 · Grados 3–5", title: "Idea principal y detalles clave", sub: "de qué trata sobre todo",
    body: `
      <p class="lede">La <b>idea principal</b> es el punto más importante que un texto plantea sobre su tema. Los <b>detalles clave</b> la apoyan.</p>
      <p>El tema de “The Busy Hive” son las abejas melíferas. La idea principal es: <b>${M.MAIN}</b></p>
      <ul class="rules">${M.KEY.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>No todos los detalles son clave. “${M.BEES[4]}” es interesante, pero si lo quitas la idea principal sigue en pie. En la figura se va flotando.</p>
      <p>Para encontrar la idea principal, pregunta: ¿qué me dicen la mayoría de las oraciones sobre el tema? Revisa el título, la primera oración y la última.</p>`,
    cam: cam('table', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'mnDetails', look: {}, scene: 'table',
    fig: "Los detalles clave sostienen la idea",
  },
  {
    kicker: "4.2 · Grados 3–4", title: "Elementos del texto", sub: "ayudan más allá de las palabras",
    body: `
      <p class="lede">Los <b>elementos del texto</b> son las partes de una página que te ayudan a encontrar y entender la información.</p>
      ${rows(['feature', "qué hace"], [...M.FEATURES, ...M.MORE_FEATURES])}
      <p>Antes de leer, revisa los elementos para ver qué tratará el texto. Después de leer, úsalos para encontrar un dato rápido.</p>
      <p>Las imágenes, los diagramas, los mapas y las gráficas dan información que las palabras no dan. Léelos con tanto cuidado como las oraciones.</p>`,
    cam: cam('features', 10.5, { az: -6, el: 4, dx: 1.2 }), lit: 'ftFeatures', look: {}, scene: 'features',
    fig: "Los elementos de una página",
  },
  {
    kicker: "4.3 · Grados 4–5", title: "Estructura del texto", sub: "cómo está organizado un texto",
    body: `
      <p class="lede">Los escritores organizan la información en patrones llamados <b>estructuras de texto</b>. Las <b>palabras clave de señal</b> delatan cada una.</p>
      ${rows(['structure', "muestra", "palabras de señal"], M.STRUCT)}
      <p>“The Busy Hive” es una descripción: dice datos sobre un tema. Una receta es una secuencia. Un artículo sobre por qué se desbordan los ríos es de causa y efecto.</p>
      <p>Conocer la estructura te ayuda a tomar apuntes. Una secuencia va en una lista numerada; una comparación va en un diagrama de Venn.</p>`,
    cam: cam('structure', 17, { az: 6, el: 6, dy: 0.2 }), lit: 'srShapes', look: {}, scene: 'structure',
    fig: "Cinco maneras de organizar",
  },
  {
    kicker: "4.4 · Grados 3–5", title: "Causa y efecto", sub: "explicar cómo y por qué",
    body: `
      <p class="lede">Una <b>causa</b> es por qué sucede algo. Un <b>efecto</b> es lo que sucede. A menudo cada efecto se convierte en la causa del siguiente.</p>
      ${text("The sun heats the water in a lake, so some of it evaporates and becomes vapor. The vapor rises and cools. As a result, it condenses into tiny drops that form clouds. When the drops grow too heavy, they fall as rain.", "“Where Rain Comes From,” escrito para Atlas")}
      <p>La figura va derribando los pasos como si fueran dominós:</p>
      <ul class="rules">${M.CHAIN.map((t, i) => `<li>${i + 1}. ${t}</li>`).join('')}</ul>
      <p>Cuando expliques un proceso científico o una época de la historia, usa las palabras <i>because</i>, <i>so</i> y <i>as a result</i> para mostrar qué causó qué.</p>`,
    cam: cam('domino', 12, { az: -10, el: 8, dy: 0.6 }), lit: 'dmChain', look: {}, scene: 'domino',
    fig: "Cada efecto causa el siguiente",
  },
  {
    kicker: "4.5 · Grados 3–5", title: "Razones y evidencia", sub: "cómo un autor apoya una idea",
    body: `
      <p class="lede">Los autores plantean <b>puntos</b> y los apoyan con <b>razones</b>. Las buenas razones se apoyan en <b>evidencia</b>: hechos, números, ejemplos.</p>
      <p>Punto: <b>${M.POINT}</b></p>
      ${rows(['reason', 'evidence'], M.REASONS.map(r => [r.reason, r.evidence ?? "<i>ninguna</i>"]))}
      <p>La tercera razón no tiene evidencia, así que es débil. En la figura, su pilar se tambalea.</p>
      <p>Cuando leas, pregunta: ¿qué razones da el autor y qué evidencia respalda cada una? Una razón sin hechos detrás es solo una opinión.</p>`,
    cam: cam('support', 11.5, { az: 6, el: 6, dy: 0.4 }), lit: 'spEvidence', look: {}, scene: 'support',
    fig: "Un punto con razones y evidencia",
  },
  {
    kicker: "4.6 · Grados 4–5", title: "Relatos de primera mano y de segunda mano", sub: "quién estuvo ahí",
    body: `
      <p class="lede">Un <b>relato de primera mano</b> lo escribe alguien que estuvo ahí. Un <b>relato de segunda mano</b> lo escribe alguien que se enteró después.</p>
      ${text(M.FIRST, "de primera mano: una entrada de diario, escrita para Atlas")}
      ${text(M.SECOND, "de segunda mano: un artículo de noticias, escrito para Atlas")}
      ${rows(['', 'firsthand', 'secondhand'], [['uses', "<i>I</i>, <i>we</i>", "<i>he</i>, <i>she</i>, <i>they</i>"], ['gives', "sentimientos y sentidos", "datos, números, fechas"], ['from', "recuerdo de haber estado ahí", "registros, entrevistas, investigación"]])}
      <p>Lee los dos para ver el panorama completo. Solo la niña te cuenta cómo se sintió; solo el reportero te dice cuánto costó. Juntar dos textos te permite escribir o hablar de un tema con más conocimiento.</p>`,
    cam: cam('accounts', 11, { az: 8, el: 8, dx: 1, dy: 0.4 }), lit: 'acFirst', look: {}, scene: 'accounts',
    fig: "Uno que estuvo ahí, otro que no",
  },
];

export const PLATES = {
  mnIdea: { text: "La idea principal: de qué trata sobre todo el texto completo.", facts: () => [["idea principal", M.MAIN]] },
  mnDetails: { text: "Los detalles clave que sostienen la idea principal.", facts: () => M.KEY.map((k, i) => [`detail ${i + 1}`, k]) },
  mnExtra: { text: "Interesante, pero la idea principal se sostiene sin él.", facts: () => [['detail', M.EXTRA]] },
  ftPage: { text: "Una página de un artículo: las líneas son su texto.", facts: () => [['features', String(M.FEATURES.length)]] },
  ftFeatures: { text: "Las partes de la página, iluminadas una por una.", facts: s => [['feature', M.FEATURES[M.feat2(s.c)][0]], ['does', M.FEATURES[M.feat2(s.c)][1]]] },
  srShapes: { text: "Cinco estructuras, cada una con su forma: descripción, secuencia, comparación y contraste, causa y efecto, problema y solución.", facts: s => [['structure', M.STRUCT[M.struct3(s.c)][0]], ["palabras de señal", M.STRUCT[M.struct3(s.c)][2]]] },
  dmChain: { text: "Cada dominó es un paso; cada caída provoca la siguiente.", facts: () => M.CHAIN.map((t, i) => [`step ${i + 1}`, t]) },
  spPoint: { text: "La idea del autor.", facts: () => [['point', M.POINT]] },
  spReasons: { text: "Las razones que apoyan la idea.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  spEvidence: { text: "Los datos que sostienen las razones.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ?? "sin evidencias"]) },
  acEvent: { text: "Lo que pasó: se abrió el puente.", facts: () => [['event', "the Riverside Bridge opens"]] },
  acFirst: { text: "La testigo: ella estuvo ahí.", facts: () => [['account', 'firsthand'], ['writer', M.ACCOUNTS.first]] },
  acSecond: { text: "El reportero: se enteró después.", facts: () => [['account', 'secondhand'], ['writer', M.ACCOUNTS.second]] },
};
