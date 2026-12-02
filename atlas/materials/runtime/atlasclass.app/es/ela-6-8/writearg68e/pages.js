// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Escribir argumentos", sub: "una afirmación, su apoyo y el otro lado",
    body: `
      <p class="lede">En el capítulo 5 pusiste a prueba los argumentos de otras personas. Ahora construyes uno.</p>
      <p>Un ensayo argumentativo enuncia una <b>afirmación</b>, la apoya con <b>razones</b> y <b>evidencia</b>, responde al otro lado y termina recordando al lector por qué importa la afirmación. Este capítulo escribe uno, sobre una pregunta en la que todo estudiante tiene una opinión: ¿a qué hora debería empezar la escuela?</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: 0, el: 8, dist: 57 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "Un tema, acotado hasta una afirmación",
  },
  {
    kicker: "6.1 · 6.º grado", title: "Una afirmación que se pueda discutir", sub: "de un tema a una tesis",
    body: `
      <p class="lede">Una afirmación sólida es <b>discutible</b> (alguien podría no estar de acuerdo), <b>específica</b> y viene con una <b>razón</b>.</p>
      <p>Empieza con un tema y acótalo: ${M.FUNNEL.slice(0, 3).join(' → ')} → una afirmación:</p>
      ${q(M.CLAIM)}
      <p>Algunas oraciones parecen afirmaciones, pero no lo son. ${M.TESTS.map(t => `“${t.not}” es ${t.why}.`).join(' ')}</p>
      <p>Tu afirmación suele ir al final de tu introducción, después de una o dos oraciones que le muestran al lector por qué importa la pregunta.</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: -8, el: 8, dist: 55 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "Acotar hasta una afirmación",
  },
  {
    kicker: "6.2 · 6.º grado", title: "Párrafos de desarrollo", sub: "una idea, evidencia y una explicación",
    body: `
      <p class="lede">Cada párrafo de desarrollo prueba una razón. Un patrón confiable: haz una <b>afirmación puntual</b>, da <b>evidencia</b> y luego <b>explica</b> cómo la evidencia prueba esa idea.</p>
      ${M.BODY.map(b => q(`<b>${b.part}:</b> ${b.text}`)).join('')}
      <p>La explicación es la parte que los escritores más suelen saltarse, y es la que más importa: la evidencia no habla por sí sola. Di qué muestra y cómo se conecta con tu afirmación. Da crédito a tus fuentes (“The American Academy of Pediatrics recommended…”) para que los lectores puedan confiar en ellas.</p>`,
    cam: { target: [ST.body, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'writing', look: {}, scene: 'body',
    fig: "Idea, evidencia, explicación",
  },
  {
    kicker: "6.3 · 7.º grado", title: "Contraargumentos y refutaciones", sub: "responder al otro lado",
    body: `
      <p class="lede">Un <b>contraargumento</b> es el punto más fuerte del otro lado. Una <b>refutación</b> le responde.</p>
      ${q(M.COUNTER)}${q(M.REBUT)}
      <p>Nombrar el otro lado no debilita tu argumento; lo fortalece. Muestra que has pensado a fondo la pregunta y responde a las dudas del lector antes de que se endurezcan. Enuncia el contraargumento con justicia y luego muestra por qué tu afirmación sigue en pie.</p>`,
    cam: { target: [ST.counter, -0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'rebuttal', look: {}, scene: 'counter',
    fig: "Un empujón y otro de vuelta",
  },
  {
    kicker: "6.4 · 6.º grado", title: "Transiciones", sub: "palabras que unen las partes",
    body: `
      <p class="lede">Las <b>transiciones</b> muestran cómo se conecta cada parte de un ensayo con la siguiente.</p>
      <table class="data"><tr><th>transición</th><th>señala</th></tr>${M.JOINS.map((j, i) => `<tr><td><i>${j}</i></td><td>${M.JOIN_KIND[i]}</td></tr>`).join('')}</table>
      <p>Sin ellas, un ensayo se lee como una lista de ideas separadas. Con ellas, el lector siempre sabe hacia dónde va el argumento. Elige la transición que nombre la relación real: <i>however</i> para un contraste, <i>as a result</i> para un efecto, <i>for example</i> para un ejemplo.</p>`,
    cam: { target: [ST.transitions, -0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'joins', look: {}, scene: 'transitions',
    fig: "Seis partes, cinco uniones",
  },
  {
    kicker: "6.5 · 7.º grado", title: "Estilo formal y la conclusión", sub: "sonar como alguien a quien tomar en serio",
    body: `
      <p class="lede">Los argumentos usan un <b>estilo formal</b>: sin jerga, con palabras exactas, un tono tranquilo y sin “you know what I mean”.</p>
      ${M.STYLES.map(s => q(`<b>${s.level}:</b> ${s.text}`)).join('')}
      <p>La <b>conclusión</b> se desprende del argumento. Vuelve a enunciar la afirmación con palabras nuevas, resume las razones y deja al lector con la razón por la que importa: “A later start would let students arrive rested and ready to learn, which is the whole point of school.”</p>`,
    cam: { target: [ST.style, -1, 0], az: 0, el: 8, dist: 52 }, lit: 'version', look: {}, scene: 'style',
    fig: "De casual a formal",
  },
];

export const PLATES = {
  topics: { text: "El tema, acotado paso a paso.", facts: () => M.FUNNEL.slice(0, 3).map((t, i) => [`step ${i + 1}`, t]) },
  claim: { text: "La afirmación: discutible, específica, con una razón.", facts: () => [['claim', M.CLAIM]] },
  idea: { text: "La idea del escritor, que se acota al caer.", facts: s => [['step', `${Math.min(4, Math.floor(M.funnelAt(M.U(s, 'funnel'))) + 1)} de 4`]] },
  paragraph: { text: "Un párrafo de desarrollo en tres partes.", facts: () => M.BODY.map(b => [b.part, b.text]) },
  writing: { text: "La parte que se escribe ahora.", facts: s => [['part', M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part]] },
  link: { text: "La explicación vuelve a atar la evidencia con la idea.", facts: () => [] },
  own: { text: "Tu afirmación, que se mantiene firme.", facts: () => [] },
  counterclaim: { text: "El contraargumento: el punto más fuerte del otro lado.", facts: () => [['counterclaim', M.COUNTER]] },
  rebuttal: { text: "La refutación: tu respuesta al contraargumento.", facts: () => [['rebuttal', M.REBUT]] },
  parts: { text: "Las partes de un ensayo argumentativo, en orden.", facts: () => M.PARTS.map((p, i) => [`${i + 1}`, p]) },
  joins: { text: "Transiciones que unen cada parte con la siguiente.", facts: () => M.JOINS.map((j, i) => [j, M.JOIN_KIND[i]]) },
  steps: { text: "La misma idea, de casual a formal.", facts: () => M.STYLES.map(s => [s.level, s.text]) },
  version: { text: "Tu oración, subiendo hacia un estilo formal.", facts: s => [['now', M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level]] },
};
