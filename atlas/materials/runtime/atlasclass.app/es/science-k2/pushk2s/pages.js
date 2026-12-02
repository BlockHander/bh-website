// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const H = M.HEIGHTS5;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Empujones y jalones", sub: "lo que hace que las cosas se muevan",
    body: `
      <p class="lede">Un carrito está quieto. No se mueve solo.</p>
      <p>Dale un <b>empujón</b>. Se aleja de ti.</p>
      <p>Dale un <b>jalón</b>. Se acerca a ti.</p>
      <p>Los empujones y los jalones hacen que las cosas se muevan. También pueden detenerlas y hacerlas girar.</p>`,
    cam: cam('open', 29, { dy: 1.4, dx: -0.8 }), lit: 'force0', look: {}, scene: 'open',
    fig: "Un empujón y un jalón",
  },
  {
    kicker: "1.1 · Kínder", title: "Inicio y final", sub: "un empujón puede hacer las dos cosas",
    body: `
      <p class="lede">La pelota está quieta. Nada la mueve.</p>
      <p>Un empujón la pone a rodar. Rueda hacia donde va el empujón.</p>
      <p>Luego un empujón en sentido contrario la detiene.</p>
      <p>Una cosa quieta sigue quieta hasta que un empujón o un jalón la mueve.</p>`,
    cam: cam('startstop', 25, { dy: 1.2, dx: 0.3 }), lit: 'push1', look: {}, scene: 'startstop',
    fig: "Poner en marcha y detener una pelota",
  },
  {
    kicker: "1.2 · Kínder", title: "Suave y fuerte", sub: "¿qué tan fuerte es el empujón?",
    body: `
      <p class="lede">Dos pelotas reciben dos empujones.</p>
      <p>La pelota de arriba recibe un empujón suave. Rueda ${M.SOFT2} pasos.</p>
      <p>La pelota de abajo recibe un empujón fuerte. Rueda ${M.HARD2} pasos.</p>
      <p>Un empujón más fuerte hace que una cosa vaya más <b>rápido</b> y más <b>lejos</b>.</p>`,
    cam: cam('strength', 32, { dy: 1.2, dx: -0.2 }), lit: 'hard2', look: {}, scene: 'strength',
    fig: "Un empujón suave y uno fuerte",
  },
  {
    kicker: "1.3 · Kínder", title: "Dar la vuelta", sub: "un empujón puede cambiar el camino",
    body: `
      <p class="lede">La pelota rueda hacia una pared.</p>
      <p>Golpea la pared. La pared la empuja de regreso. Ahora la pelota rueda en el otro sentido.</p>
      <p>Un empujón puede cambiar la <b>dirección</b> en que se mueve una cosa.</p>`,
    cam: cam('direction', 23, { dy: 1.2, dx: -0.2 }), lit: 'wall3', look: {}, scene: 'direction',
    fig: "Una pelota que una pared hace dar la vuelta",
  },
  {
    kicker: "1.4 · Kínder", title: "¡Pum!", sub: "cuando dos cosas se tocan",
    body: `
      <p class="lede">Una pelota que rueda choca con un bloque quieto.</p>
      <p>La pelota empuja el bloque. El bloque se mueve ${M.SLIDE4} pasos.</p>
      <p>El bloque también empuja la pelota. La pelota se detiene.</p>
      <p>Cuando las cosas chocan, se empujan una a la otra.</p>`,
    cam: cam('bump', 24, { dy: 1.2, dx: -0.2 }), lit: 'block4', look: {}, scene: 'bump',
    fig: "Una pelota choca con un bloque",
  },
  {
    kicker: "1.5 · Kínder a 2.º grado", title: "Prueba tu idea", sub: "¿qué rampa llega a la meta?",
    body: `
      <p class="lede">La pelota debe rodar más allá de la meta. La meta está a ${M.GOAL5} pasos.</p>
      <p>Un grupo prueba una rampa ${H.length} veces: ${H.join(', ')} bloques de altura. Cuentan los pasos cada vez.</p>
      <table class="data"><tr><th>bloques de altura</th>${H.map(h => `<td>${h}</td>`).join('')}</tr><tr><th>pasos que rodó</th>${H.map(h => `<td>${M.dist5(h)}</td>`).join('')}</tr></table>
      <p>Una rampa más alta hace que la pelota vaya más rápido y más lejos. Solo la rampa de ${H.find(M.reaches5)} bloques pasa de la meta.</p>
      <p>Pruébalo. Cuenta. Luego elige la idea que <b>funciona</b>.</p>`,
    cam: cam('ramp', 33, { dy: 1.6, dx: -1.6 }), lit: 'goal5', look: {}, scene: 'ramp',
    fig: "Una rampa probada a tres alturas",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  you0: { text: "Tú haces los empujones y los jalones.", facts: s => [['now', M.phase0(s.c)]] },
  cart0: { text: "El carrito se mueve solo cuando lo empujan o lo jalan.", facts: s => [["pasos desde la salida", `${Math.round(M.cart0(s.c))}`]] },
  force0: { text: "Un empujón lo aleja. Un jalón lo acerca a ti.", facts: s => [['now', M.phase0(s.c)]] },
  ball1: { text: "Quieta hasta que la empujan. Rodando hasta que la empujan otra vez.", facts: s => [['ball', M.moving1(s.c) ? 'rolling' : 'still']] },
  push1: { text: "Este empujón pone la pelota a rodar.", facts: () => [['push', "hacia donde rueda"]] },
  stop1: { text: "Este empujón va contra el movimiento. Detiene la pelota.", facts: () => [['push', "al revés"], ['rolled', `${M.STOP1} steps`]] },
  soft2: { text: "Un empujón suave: lento y no llega lejos.", facts: () => [['steps', `${M.SOFT2}`]] },
  hard2: { text: "Un empujón fuerte: rápido y llega lejos.", facts: () => [['steps', `${M.HARD2}`]] },
  ball3: { text: "La misma pelota, de ida y de regreso.", facts: s => [['going', M.goingOut3(s.c) ? "hacia la pared" : 'back']] },
  wall3: { text: "La pared la empuja de regreso y hace que la pelota dé la vuelta.", facts: () => [["pasos hasta la pared", `${M.WALL3}`]] },
  ball4: { text: "La pelota que rueda empuja el bloque y se detiene.", facts: () => [['rolled', `${M.GAP4} steps`]] },
  block4: { text: "El choque empuja el bloque quieto. Se mueve.", facts: () => [['slid', `${M.SLIDE4} steps`]] },
  ramp5: { text: "Rampa más alta, pelota más rápida.", facts: s => [["bloques de altura", `${H[M.trial5(s.c)]}`], ["pasos que rodó", `${M.dist5(H[M.trial5(s.c)])}`]] },
  ball5: { text: "Suéltala desde arriba cada vez. Sin empujón.", facts: s => [["pasos que rodó", `${M.dist5(H[M.trial5(s.c)])}`]] },
  goal5: { text: `La pelota debe rodar más allá de ${M.GOAL5} pasos.`, facts: () => H.map(h => [`${h} block${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`, M.reaches5(h) ? "más allá" : 'short']) },
};
