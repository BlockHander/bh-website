// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const best = M.DESIGNS.find(d => d[0] === M.BEST);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Energía", sub: "movimiento, choques, circuitos y recursos",
    body: `
      <p class="lede">La <b>energía</b> es lo que hace que las cosas se muevan, se iluminen, se calienten y hagan sonido. Nunca se acaba: pasa de un lugar a otro y cambia de forma.</p>
      <p>En la figura, dos pelotas ruedan por dos rampas y golpean dos vasos de papel. La pelota que se suelta desde más arriba se mueve más rápido al llegar abajo, así que empuja su vaso más lejos.</p>`,
    cam: { target: [ST.ramp - 3, 1.2, 0], az: -22, el: 18, dist: 34 }, lit: 'high1', look: {}, scene: 'ramp',
    fig: "Dos pelotas, dos rampas",
  },
  {
    kicker: "4.1 · 4.º grado", title: "Rapidez y energía", sub: "cuanto más rápido se mueve, más energía tiene",
    body: `
      <p class="lede">Un objeto en movimiento tiene <b>energía de movimiento</b>. Cuanto más rápido se mueve, más energía tiene.</p>
      <p>Una pelota que se suelta más arriba en una rampa se mueve más rápido al llegar abajo. Tiene más energía para dar, así que empuja el vaso más lejos. Un grupo hizo la prueba (resultados inventados):</p>
      ${rows(["se suelta desde", "el vaso se deslizó"], M.RAMP_TEST.map(([h, d]) => [`${h} cm de altura`, `${d} cm`]))}
      <p>Mira el patrón: por cada ${M.RAMP_TEST[1][0] - M.RAMP_TEST[0][0]} cm más de altura, el vaso se desliza ${M.PER10} cm más lejos.</p>`,
    cam: { target: [ST.ramp - 3, 1, 0], az: 0, el: 26, dist: 32 }, lit: 'cupHigh1', look: {}, scene: 'ramp',
    fig: "Soltada desde 30 cm y desde 10 cm",
  },
  {
    kicker: "4.2 · 4.º grado", title: "Energía en un choque", sub: "cuando los objetos chocan, la energía se mueve y cambia",
    body: `
      <p class="lede">Cuando dos objetos <b>chocan</b>, la energía pasa de uno al otro.</p>
      <p>La pelota roja rueda y golpea a la pelota azul. La pelota roja se detiene. La pelota azul sale rodando: la energía pasó a ella.</p>
      <p>También se oye un “clac”. Una parte de la energía se convirtió en <b>sonido</b>, y un poco en <b>calor</b>. Las barras la cuentan en unidades inventadas: la pelota roja tenía ${M.E_BEFORE}. Después del golpe, la pelota azul tiene ${M.E_AFTER}, y ${M.E_LOST} se fueron en sonido y calor. Nada desaparece.</p>`,
    cam: { target: [ST.crash - 1, 1, -1.2], az: -10, el: 22, dist: 30 }, lit: 'sound2', look: {}, scene: 'crash',
    fig: "Una pelota golpea a una pelota quieta",
  },
  {
    kicker: "4.3 · 4.º grado", title: "Energía en movimiento", sub: "sonido, luz, calor y corriente eléctrica",
    body: `
      <p class="lede">La energía se mueve de un lugar a otro. Puede viajar como <b>sonido</b>, <b>luz</b>, <b>calor</b> y <b>corriente eléctrica</b>.</p>
      <p>La figura es un <b>circuito</b>: una pila, cables, un interruptor y un foco en un solo lazo. Cuando el interruptor está cerrado, el lazo está completo. La corriente lleva energía de la pila al foco, y el foco da luz y calor.</p>
      <p>Cuando el interruptor está abierto, el lazo está roto. La corriente se detiene y el foco se apaga.</p>
      <p>Los cables llevan energía de las plantas de energía a las casas de la misma manera.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -14, el: 46, dist: 22 }, lit: 'current3', look: {}, scene: 'circuit',
    fig: "Una pila, un interruptor y un foco",
  },
  {
    kicker: "4.4 · 4.º grado", title: "Cambiar la energía", sub: "diseñar un aparato que convierte energía",
    body: `
      <p class="lede">Muchos aparatos cambian la energía de una forma a otra. Un ventilador cambia energía eléctrica en movimiento. Una lámpara la cambia en luz.</p>
      <p>Un grupo diseña un ventilador que funciona con luz solar. El <b>panel solar</b> cambia la luz en energía eléctrica, y el <b>motor</b> la cambia en movimiento. Sus criterios y su restricción (números inventados):</p>
      <ul class="rules">
        <li>Criterio: el ventilador da al menos ${M.NEED.turns} vueltas por minuto con luz solar.</li>
        <li>Restricción: el panel cuesta no más de $${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'panel', "vueltas por minuto", 'cost'], M.DESIGNS.map(([n, p, t, c]) => [n, p, String(t), `$${c}`]))}
      <p>Solo el diseño ${M.BEST} cumple el criterio y la restricción.</p>`,
    cam: { target: [ST.device - 1, 2, 0], az: -12, el: 12, dist: 24 }, lit: 'fan4', look: {}, scene: 'device',
    fig: "Un panel solar mueve un ventilador",
  },
  {
    kicker: '4.5 · Grade 4', title: "Recursos de energía", sub: "renovables y no renovables",
    body: `
      <p class="lede">La energía que usamos viene de los <b>recursos naturales</b>.</p>
      <ul class="rules">
        <li>Los recursos <b>no renovables</b> se acaban. El petróleo, el gas natural y el carbón son <b>combustibles fósiles</b>: se formaron de plantas y animales antiguos a lo largo de millones de años. El combustible de las plantas nucleares se extrae de las rocas.</li>
        <li>Los recursos <b>renovables</b> se reponen de forma natural: la luz del Sol, el viento, el agua en movimiento, y la leña y otras plantas.</li>
      </ul>
      ${rows(['source', "porcentaje de la energía de EE. UU., 2023"], M.SOURCES.map(S => [S.name, `${S.pct}%`]))}
      <p>Los combustibles fósiles dieron cerca de ${M.FOSSIL}% de la energía que usó el país. Al quemarlos salen humo y gases al aire, y sacarlos de la tierra cambia el paisaje. La energía renovable contamina menos, pero también cambia el terreno donde se construye.</p>
      <p class="small">Porcentajes de la Administración de Información Energética de EE. UU., redondeados, por eso no suman exactamente 100%.</p>`,
    cam: { target: [ST.sources, 3, 0], az: 0, el: 8, dist: 32 }, lit: 'renew5', look: {}, scene: 'sources',
    fig: "De dónde vino la energía de EE. UU., 2023",
  },
];

export const PLATES = {
  floor1: { text: "Un piso plano. Los vasos se deslizan por él después de recibir el golpe.", facts: () => [] },
  high1: { text: `La pelota soltada desde ${M.HIGH[0]} cm de altura. Al llegar abajo se mueve más rápido.`, facts: s => [["rapidez ahora", `${M.lane(s.c, M.HIGH[0] / 10, M.HIGH[1] / 5).v.toFixed(1)} (unidades de la figura)`]] },
  low1: { text: `La pelota soltada desde ${M.LOW[0]} cm de altura. Al llegar abajo se mueve más despacio.`, facts: s => [["rapidez ahora", `${M.lane(s.c, M.LOW[0] / 10, M.LOW[1] / 5).v.toFixed(1)} (unidades de la figura)`]] },
  cupHigh1: { text: "El vaso golpeado por la pelota más rápida. Más energía lo empuja más lejos.", facts: () => [['slid', `${M.HIGH[1]} cm`]] },
  cupLow1: { text: "El vaso golpeado por la pelota más lenta. Se desliza una distancia más corta.", facts: () => [['slid', `${M.LOW[1]} cm`]] },
  floor2: { text: "Un piso liso. Las pelotas ruedan en línea recta.", facts: () => [] },
  ballA2: { text: "La pelota que rueda. Tiene energía de movimiento hasta que golpea.", facts: s => [['energy', `${M.bars2(s.c)[0]} units`]] },
  ballB2: { text: "La pelota que recibe el golpe. La energía pasa a ella y sale rodando.", facts: s => [['energy', `${M.bars2(s.c)[1]} units`]] },
  sound2: { text: "El “clac”. Una parte de la energía se volvió sonido, y un poco se volvió calor.", facts: () => [["sonido y calor", `${M.E_LOST} unit`]] },
  bars2: { text: "Energía en unidades inventadas. El total es igual antes y después.", facts: s => { const [a, b, l] = M.bars2(s.c); return [["pelota que rueda", String(a)], ["pelota golpeada", String(b)], ["sonido y calor", String(l)], ['total', String(a + b + l)]]; } },
  board3: { text: "Una tabla que sostiene el circuito.", facts: () => [] },
  battery3: { text: "La pila almacena energía y empuja la corriente por el lazo.", facts: () => [] },
  wires3: { text: "Los cables: un camino para la corriente, todo alrededor.", facts: () => [] },
  switch3: { text: "El interruptor cierra el lazo o lo rompe.", facts: s => [['switch', M.isOn(s.c) ? 'closed' : 'open']] },
  bulb3: { text: "El foco. La corriente calienta su alambre delgado hasta que brilla.", facts: s => [['bulb', M.isOn(s.c) ? 'on' : 'off']] },
  light3: { text: "Luz y calor: la energía que sale del foco.", facts: () => [] },
  current3: { text: "La corriente fluye solo cuando el lazo está cerrado.", facts: s => [['current', M.isOn(s.c) ? 'flowing' : 'stopped']] },
  table4: { text: "La mesa donde el grupo prueba su ventilador.", facts: () => [] },
  sun4: { text: "El Sol, la fuente de la energía de la luz.", facts: () => [] },
  rays4: { text: "La luz del Sol lleva energía al panel.", facts: () => [] },
  panel4: { text: "El panel solar cambia la energía de la luz en energía eléctrica.", facts: () => [['design', `${M.BEST}, ${best[1]}`]] },
  wire4: { text: "El cable lleva la corriente al motor.", facts: () => [] },
  motor4: { text: "El motor cambia la energía eléctrica en movimiento.", facts: () => [] },
  fan4: { text: `El ventilador, girando. El diseño ${M.BEST} da ${best[2]} vueltas por minuto.`, facts: () => [["vueltas por minuto", String(best[2])], ['cost', `$${best[3]}`]] },
  base5: { text: "Cada barra es la parte de toda la energía que usó EE. UU. en 2023 que viene de una fuente.", facts: () => [["de combustibles fósiles", `${M.FOSSIL}%`]] },
  ...Object.fromEntries(M.SOURCES.map(S => [`${S.key}5`, { text: `${S.name[0].toUpperCase() + S.name.slice(1)}: ${S.kind}.`, facts: () => [['share', `${S.pct}%`]] }])),
};
