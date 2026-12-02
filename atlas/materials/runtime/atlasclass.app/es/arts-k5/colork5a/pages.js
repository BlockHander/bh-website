// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every color name and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Color", sub: "primarios, secundarios, cálidos y fríos",
    body: `
      <p class="lede">Un <b>círculo cromático</b> pone los colores en un círculo, en el orden del arcoíris.</p>
      <p>Este círculo tiene ${M.WHEEL.length} colores: ${list(M.WHEEL)}. Después vuelve al rojo.</p>
      <p>El círculo ayuda a los artistas a mezclar pinturas y a elegir colores que combinan. Aquí, cada sección avanza por turnos.</p>`,
    cam: cam('open', 26, { el: 8 }), lit: 'w_red', look: {}, scene: 'open',
    fig: "El círculo cromático",
  },
  {
    kicker: "2.1 · Grados K–2", title: "Colores primarios", sub: "rojo, amarillo y azul",
    body: `
      <p class="lede">Los <b>colores primarios</b> de la pintura son ${list(M.PRIMARY)}.</p>
      <p>No se pueden hacer mezclando otras pinturas. Se empieza con ellos.</p>
      <p>Con estos ${M.PRIMARY.length} puedes mezclar muchos otros colores. Por eso los pintores los llaman primarios: son los primeros.</p>`,
    cam: cam('primary', 26, { dy: 0.2, el: 16 }), lit: 'drop', look: {}, scene: 'primary',
    fig: "Tres frascos de pintura",
  },
  {
    kicker: "2.2 · Grados K–2", title: "Mezclar colores secundarios", sub: "dos primarios hacen un color nuevo",
    body: `
      <p class="lede">Si mezclas dos colores primarios, obtienes un <b>color secundario</b>.</p>
      <ul class="rules">
        ${M.MIXES.map(([a, b, s]) => `<li>${a} + ${b} = <b>${s}</b></li>`).join('\n        ')}
      </ul>
      <p>En el círculo, cada secundario está entre los dos primarios que lo forman.</p>
      <p>Pruébalo con pintura: un poco más de un color cambia la mezcla. Con más amarillo sale un amarillo anaranjado.</p>`,
    cam: cam('mix', 32), lit: 'mix_green', look: {}, scene: 'mix',
    fig: "Dos primarios forman un secundario",
  },
  {
    kicker: "2.3 · Grados 1–3", title: "Colores cálidos y fríos", sub: "dos mitades del círculo",
    body: `
      <p class="lede">El círculo se divide en dos mitades.</p>
      <p>Los <b>colores cálidos</b> son ${list(M.WARM)}. Nos recuerdan el fuego y el sol.</p>
      <p>Los <b>colores fríos</b> son ${list(M.COOL)}. Nos recuerdan el agua, el cielo y las hojas.</p>
      <p>Los colores cálidos pueden hacer que una imagen se sienta caliente o emocionante. Los colores fríos pueden hacer que se sienta tranquila o fría. Además, los colores cálidos parecen acercarse y los fríos parecen alejarse.</p>`,
    cam: cam('temp', 28), lit: 'warm', look: {}, scene: 'temp',
    fig: "Cálido y frío",
  },
  {
    kicker: "2.4 · Grados 3–5", title: "Tintes y sombras", sub: "más claros y más oscuros",
    body: `
      <p class="lede">Puedes hacer un color más claro o más oscuro.</p>
      <p>Si le agregas <b>blanco</b> a un color, obtienes un <b>tinte</b>. El rosa es un tinte del rojo.</p>
      <p>Si le agregas <b>negro</b> a un color, obtienes una <b>sombra</b>. El rojo oscuro es una sombra del rojo.</p>
      <p>Qué tan claro u oscuro es un color se llama su <b>valor</b>. Aquí hay ${M.STEPS} tintes y ${M.STEPS} sombras del rojo. En cada paso se agrega un poco más de blanco o de negro.</p>`,
    cam: cam('value', 34), lit: 'pure', look: {}, scene: 'value',
    fig: "Tintes y sombras del rojo",
  },
  {
    kicker: "2.5 · Grados 3–5", title: "Colores complementarios", sub: "opuestos en el círculo",
    body: `
      <p class="lede">Los <b>colores complementarios</b> están justo uno frente al otro en el círculo.</p>
      <ul class="rules">
        ${M.PAIRS.map(([a, b]) => `<li>${a} y ${b}</li>`).join('\n        ')}
      </ul>
      <p>Uno junto al otro, los complementarios se hacen ver más brillantes entre sí. Los artistas los usan para destacar algo, como un pájaro rojo entre hojas verdes.</p>
      <p>Cada par es un primario y el secundario que se forma con los otros dos primarios.</p>`,
    cam: cam('comp', 26), lit: 'pair', look: {}, scene: 'comp',
    fig: "Justo al otro lado del círculo",
  },
];

// breakdowns, one per assembly in world.js
const hue = h => M.PRIMARY.includes(h)
  ? { text: `${h[0].toUpperCase() + h.slice(1)}: un color primario.`, facts: () => [['kind', 'primary'], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] }
  : { text: `${h[0].toUpperCase() + h.slice(1)}: un color secundario.`, facts: () => [["mezclado con", M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] };
export const PLATES = {
  ...Object.fromEntries(M.WHEEL.flatMap(h => [[`w_${h}`, hue(h)], [`c_${h}`, hue(h)]])),
  jars: { text: "Los tres colores primarios de la pintura.", facts: () => [['primaries', M.PRIMARY.join(', ')]] },
  drop: { text: "Un primario no se puede mezclar con otras pinturas.", facts: () => [["cuántos", `${M.PRIMARY.length}`]] },
  mixpage: { text: "Cada fila mezcla dos primarios.", facts: () => [['mixes', `${M.MIXES.length}`]] },
  ...Object.fromEntries(M.MIXES.map(([a, b, s]) => [`mix_${s}`, { text: `${a} + ${b} = ${s}.`, facts: () => [['mix', `${a} + ${b}`], ['makes', s]] }])),
  warm: { text: "La mitad cálida del círculo.", facts: () => [['warm', M.WARM.join(', ')]] },
  cool: { text: "La mitad fría del círculo.", facts: () => [['cool', M.COOL.join(', ')]] },
  tints: { text: "Rojo con blanco agregado.", facts: () => [['tints', `${M.STEPS}`], ["lo convierte en", 'lighter']] },
  shades: { text: "Rojo con negro agregado.", facts: () => [['shades', `${M.STEPS}`], ["lo convierte en", 'darker']] },
  pure: { text: "Rojo, sin nada agregado.", facts: () => [['hue', 'red']] },
  ring: { text: "Un paso a la vez.", facts: s => { const v = M.valueAt(s.c); return [['step', v > 0 ? `tint ${v}` : v < 0 ? `shade ${-v}` : 'red']]; } },
  pair: { text: "Los complementarios están justo uno frente al otro en el círculo.", facts: s => [['pair', M.PAIRS[M.compAt(s.c).k].join(' and ')]] },
};
