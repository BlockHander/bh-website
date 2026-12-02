// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every age, day and event comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [G, P, C] = M.FAMILY0;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Las familias antes y ahora", sub: "pasado, presente y líneas de tiempo",
    body: `
      <p class="lede">Toda familia tiene una historia. Una parte sucedió hace mucho tiempo.</p>
      <p>Conoce a una familia. ${G[0]} tiene ${G[1]} años. ${P[0]} tiene ${P[1]} años. ${C[0]}? Tengo ${C[1]} años.</p>
      <p>${G[0]} era niña mucho antes de que naciera mamá. Ella recuerda cómo era la vida entonces.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'me0', look: {}, scene: 'open',
    fig: "Tres personas, una familia",
  },
  {
    kicker: '2.1', title: "Generaciones", sub: "abuelos, padres, hijos",
    body: `
      <p class="lede">Una <b>generación</b> es todas las personas de una familia que nacieron más o menos en la misma época.</p>
      <ul class="rules">${M.GEN1.map(([g]) => `<li>${g}</li>`).join('')}</ul>
      <p>La generación más grande fue la primera. Mis abuelos son los padres de mis padres. Yo vengo al final, por ahora.</p>
      <p>Todas las familias son diferentes. Algunas son grandes. Algunas son pequeñas. Algunas viven con los abuelos y otras no.</p>`,
    cam: cam('tree', 32, { dy: 0.9 }), lit: 'gen1c', look: {}, scene: 'tree',
    fig: "Un árbol genealógico",
  },
  {
    kicker: '2.2', title: "Pasado, presente, futuro", sub: "ayer, hoy, mañana",
    body: `
      <p class="lede">El tiempo va en una sola dirección: del pasado, al ahora, al futuro.</p>
      <ul class="rules">
        <li>El <b>pasado</b> ya sucedió. Ayer está en el pasado.</li>
        <li>El <b>presente</b> es ahora. Hoy es el presente.</li>
        <li>El <b>futuro</b> todavía no ha sucedido. Mañana está en el futuro.</li>
      </ul>
      <p>Una semana tiene ${M.DAYS2.length} días. Mira cómo se mueve el día de hoy. Los días que quedan atrás se vuelven pasado.</p>`,
    cam: cam('week', 31, { dy: 0.4 }), lit: 'today2', look: {}, scene: 'week',
    fig: "Una semana, un día a la vez",
  },
  {
    kicker: '2.3', title: "Mi línea de tiempo", sub: "las cosas en el orden en que sucedieron",
    body: `
      <p class="lede">Una <b>línea de tiempo</b> pone las cosas en orden, de la primera a la última.</p>
      <p>Esta es la línea de tiempo de un niño, desde que nace hasta los ${M.AGE3} años:</p>
      <ul class="rules">${M.EVENTS3.map(([a, t]) => `<li><b>${a === 0 ? "Al nacer" : `${a} años`}:</b> ${t}.</li>`).join('')}</ul>
      <p>Lo que está a la izquierda sucedió primero.</p>`,
    cam: cam('line', 31, { dy: 0 }), lit: 'now3', look: {}, scene: 'line',
    fig: `Del nacimiento a los ${M.AGE3} años`,
  },
  {
    kicker: '2.4', title: "Antes y ahora", sub: "cómo ha cambiado la vida diaria",
    body: `
      <p class="lede">Hace mucho tiempo, la gente necesitaba las mismas cosas que nosotros. Las hacían de otras maneras.</p>
      <table class="data"><tr><th>para tener</th><th>hace mucho</th><th>hoy</th></tr>${M.PAIRS4.map(([w, t, n]) => `<tr><td>${w}</td><td>${t}</td><td>${n}</td></tr>`).join('')}</table>
      <p>Algunas cosas cambian. Otras siguen igual: las familias todavía comen juntas y cuentan historias.</p>`,
    cam: cam('then', 30, { dy: 0.6 }), lit: 'link4', look: {}, scene: 'then',
    fig: "Hace mucho y hoy",
  },
  {
    kicker: '2.5', title: "Pistas del pasado", sub: "cómo nos enteramos de hace mucho tiempo",
    body: `
      <p class="lede">Aprendemos sobre el pasado con <b>pistas</b>.</p>
      <ul class="rules">${M.CLUES5.map(([k, what]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}</b> ${what}.</li>`).join('')}</ul>
      <p>Observa con atención. Pregunta: ¿Quién lo hizo? ¿Cuándo? ¿Qué me dice?</p>`,
    cam: cam('clues', 23, { dy: 0.5, el: 14 }), lit: 'glass5', look: {}, scene: 'clues',
    fig: "Cuatro pistas",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  grandma0: { text: "La persona más grande de esta familia.", facts: () => [['age', `${G[1]}`]] },
  mom0: { text: "La hija de la abuela y mi mamá.", facts: () => [['age', `${P[1]}`]] },
  me0: { text: "La más pequeña: yo.", facts: () => [['age', `${C[1]}`]] },
  gen1a: { text: "La generación más grande.", facts: () => [['people', `${M.GEN1[0][1]}`]] },
  gen1b: { text: "La generación de mis padres.", facts: () => [['people', `${M.GEN1[1][1]}`]] },
  gen1c: { text: "La generación más joven: mi hermano y yo.", facts: () => [['people', `${M.GEN1[2][1]}`]] },
  links1: { text: "Cada línea une a un padre o una madre con un hijo.", facts: s => [["generaciones mostradas", `${M.gen1(s.c)}`]] },
  week2: { text: "Una semana tiene 7 días.", facts: s => [['past', `${M.day2(s.c)} days`], ['future', `${M.DAYS2.length - 1 - M.day2(s.c)} days`]] },
  today2: { text: "Hoy es el presente.", facts: s => [['today', M.DAYS2[M.day2(s.c)]]] },
  line3: { text: "La vida de un niño, en orden.", facts: () => [['from', 'birth'], ['to', `age ${M.AGE3}`]] },
  events3: { text: "Cada punto es algo que sucedió.", facts: s => [['shown', `${M.seen3(s.c)} of ${M.EVENTS3.length}`]] },
  now3: { text: "La marca muestra la edad hasta ahora.", facts: s => [['age', `${Math.floor(M.age3(s.c))}`]] },
  then4: { text: "Hace mucho tiempo.", facts: () => M.PAIRS4.map(([w, t]) => [w, t]) },
  now4: { text: "Hoy.", facts: () => M.PAIRS4.map(([w, , n]) => [w, n]) },
  link4: { text: "La misma necesidad, antes y ahora.", facts: s => [['need', M.PAIRS4[M.pair4(s.c)][0]]] },
  table5: { text: "Las pistas nos ayudan a saber de hace mucho tiempo.", facts: () => [['clues', `${M.CLUES5.length}`]] },
  clues5: { text: "Cada pista cuenta una parte distinta de la historia.", facts: () => M.CLUES5.map(([k]) => [k, "una pista"]) },
  glass5: { text: "Observa con atención cada pista.", facts: s => [["observando", M.CLUES5[M.clue5(s.c)][0]]] },
};
export const PRACTICE = {};   // the paid questions are in problems/familyk2h.mjs
