// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\\\times 10^{${e}}`; };
const us = x => (x * 1e6).toFixed(2);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Tiempo y longitud", sub: "qué les hacen los relojes y las reglas en movimiento",
    body: `
      <p class="lede">Se construyen dos relojes iguales: un pulso de luz que rebota entre dos espejos, con un tic por cada viaje de ida y vuelta. Uno está quieto. El otro pasa a ${M.LC.beta}<i>c</i>. Visto desde tierra, el pulso del reloj en movimiento tiene más camino que recorrer en cada tic, con la misma rapidez, así que el reloj en movimiento anda lento.</p>
      <p>En la figura, cuando el reloj en reposo ha marcado ${M.LC.run / M.LC.P} tics, el que se mueve ha marcado ${M.LC.run / M.LC_PM}. No tiene nada malo: cualquier reloj que se mueva con él, incluido el latido del corazón de un pasajero, se retrasa en el mismo factor, ${f(M.LC_G, 2)}.</p>
      <p>Este capítulo parte de dos postulados y los sigue hasta tres resultados que alguna vez parecieron imposibles: los relojes en movimiento andan lentos, los objetos en movimiento son más cortos, y dos eventos simultáneos para un observador pueden ocurrir en momentos distintos para otro.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'moveclock', look: {}, scene: 'clock',
    fig: "Un reloj de luz en reposo y otro que se mueve a 0.6c",
  },
  {
    kicker: '1.1', title: "Los dos postulados", sub: "las leyes de la física, y la rapidez de la luz, son las mismas para todos",
    body: `
      <p class="lede">Antes de 1905 se pensaba que la luz era una onda en un medio invisible, el <b>éter</b>, igual que el sonido es una onda en el aire. La Tierra se mueve por el espacio a unos 30 km/s, así que la luz debería moverse más rápido o más lento a través del laboratorio según su dirección, como el sonido con el viento.</p>
      <p>En 1887, Michelson y Morley lo pusieron a prueba. Su interferómetro dividía un haz de luz en dos brazos en ángulo recto y lo volvía a juntar en un patrón de franjas claras y oscuras. Al girar el aparato cambiaría cuál brazo daba cara al viento del éter, y las franjas se correrían. Con unos ${M.MM.L} m de trayecto de luz en cada brazo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta N &\approx \frac{2L}{\lambda}\,\frac{v^2}{c^2} \\ &= \frac{2(${M.MM.L})}{${ts(M.MM.lam, 1)}}\,(10^{-8}) \\ &= ${M.MM_SHIFT.toFixed(2)}\ \text{fringe}\end{aligned}`)}</div>
      <p>Vieron menos de una veinteava parte de eso: ningún viento del éter. Einstein tomó el resultado como una ley y construyó una teoría sobre dos <b>postulados</b>:</p>
      <ol>
        <li>Las leyes de la física son las mismas en todo <b>sistema de referencia inercial</b>, es decir, para todo observador que se mueve a velocidad constante. Ningún experimento puede decir cuál está “realmente” en reposo.</li>
        <li>La rapidez de la luz en el vacío es la misma, <i>c</i> = ${sci(M.C, 3)} m/s, en todo sistema inercial, sin importar el movimiento de su fuente o del observador.</li>
      </ol>
      <p>El segundo parece inofensivo, pero significa que dos observadores que se mueven uno respecto al otro miden la misma rapidez para el mismo destello de luz. Como la rapidez es distancia entre tiempo, deben discrepar en distancias y tiempos. El resto del capítulo calcula cuánto.</p>`,
    cam: { target: [ST.mm + 0.2, 0.4, 0], az: 0, el: 30, dist: 33 }, lit: 'interferometer', look: {}, scene: 'mm',
    fig: "El interferómetro gira; las franjas no se desplazan",
  },
  {
    kicker: '1.2', title: "Dilatación del tiempo", sub: "un reloj en movimiento anda lento por un factor γ",
    body: `
      <p class="lede">En el reloj de luz, los espejos están separados una distancia <i>L</i>. En el sistema del propio reloj, un tic dura Δ<i>t</i><sub>0</sub> = 2<i>L</i>/<i>c</i>. Este es el <b>tiempo propio</b>: el tiempo entre dos eventos medido por un reloj presente en ambos.</p>
      <p>Visto desde tierra, el reloj se mueve a <i>v</i>, y en medio tic el pulso sube mientras el reloj avanza <i>v</i>Δ<i>t</i>/2. El pulso recorre la diagonal de un triángulo rectángulo, a <i>c</i> por el segundo postulado:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\left(\frac{c\,\Delta t}{2}\right)^2 &= L^2 + \left(\frac{v\,\Delta t}{2}\right)^2 \\ \Delta t &= \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} = \gamma\,\Delta t_0\end{aligned}`)}</div>
      <p>γ, el <b>factor de Lorentz</b>, vale 1 en reposo y crece sin límite cuando <i>v</i> se acerca a <i>c</i>:</p>
      <table class="data">
        <tr><th><i>v</i>/<i>c</i></th>${M.GTAB.map(([b]) => `<td>${b}</td>`).join('')}</tr>
        <tr><th>γ</th>${M.GTAB.map(([, g]) => `<td>${f(g, g < 10 ? 3 : 1)}</td>`).join('')}</tr>
      </table>
      <p><b>Ejemplo.</b> Una nave viaja a ${M.EX1.beta}<i>c</i>, así que γ = 1/√(1 − ${M.EX1.beta}<sup>2</sup>) = ${f(M.EX1_G, 2)}. Mientras pasan ${f(M.EX1.ship, 2)} años en el reloj de la nave, en la Tierra pasan ${f(M.EX1.ship, 2)} × ${f(M.EX1_G, 2)} = ${f(M.EX1_EARTH, 2)} años.</p>
      <p>El efecto es simétrico: cada observador encuentra que el reloj del otro anda lento. Eso no es una contradicción, porque comparar dos relojes separados exige una regla sobre qué ocurre “al mismo tiempo” allí, y la sección 1.5 muestra que los observadores discrepan justamente en eso.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'path', look: {}, scene: 'clock',
    fig: "El pulso en movimiento recorre una diagonal más larga",
  },
  {
    kicker: '1.3', title: "Muones: la dilatación del tiempo, medida", sub: "partículas que viven demasiado",
    body: `
      <p class="lede">Los rayos cósmicos que chocan con la parte alta de la atmósfera producen <b>muones</b>, primos pesados del electrón. Un muón en reposo decae con una vida media de τ = ${f(M.MU.tau * 1e6, 3)} μs.</p>
      <p>Los muones producidos a ${f(M.MU.H / 1000, 0)} km de altura y ${M.MU.beta}<i>c</i> tardan, según los relojes de tierra,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${ts(M.MU.H, 2)}\ \text{m}}{(${M.MU.beta})(${ts(M.C, 3)}\ \text{m/s})} \\ &= ${us(M.MU_T)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>en llegar al suelo: ${f(M.MU_LIVES, 1)} vidas medias. Sin dilatación del tiempo, la fracción que sobreviviría sería <i>e</i><sup>−${f(M.MU_LIVES, 1)}</sup> = ${sci(M.MU_SURV0)}, esencialmente ninguno. En realidad llegan muchos. El reloj del propio muón anda lento por γ = ${f(M.MU_G, 1)}, así que solo experimenta</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t_0 &= \frac{t}{\gamma} = \frac{${us(M.MU_T)}\ \mu\text{s}}{${f(M.MU_G, 2)}} = ${us(M.MU_TP)}\ \mu\text{s} \\ e^{-\Delta t_0/\tau} &= ${M.MU_SURV.toFixed(3)}\end{aligned}`)}</div>
      <p>Sobrevive cerca de una quinta parte. En la figura, ${M.MU.n} muones comienzan a descender. A la izquierda, cada uno vive su propia vida media según el reloj de tierra; a la derecha, γ veces más. Llegan al suelo ${M.MU_REACH} de los ${M.MU.n}.</p>
      <p>Frisch y Smith hicieron este experimento en 1963, contando muones en la cima del Monte Washington y al nivel del mar. Sobrevivieron al descenso muchos más de los que permite la vida del muón, en el factor que predice la dilatación del tiempo. Los aceleradores de partículas ven lo mismo todos los días: las partículas inestables rápidas viven γ veces más.</p>`,
    cam: { target: [ST.muon - 0.6, 0.6, 0], az: 0, el: 4, dist: 37 }, lit: 'dilated', look: {}, scene: 'muon',
    fig: "Muones a través de 10 km de aire, con y sin dilatación del tiempo",
  },
  {
    kicker: '1.4', title: "Contracción de la longitud", sub: "un objeto en movimiento es más corto en la dirección de su movimiento",
    body: `
      <p class="lede">Desde el punto de vista del muón, él está en reposo y el suelo se le echa encima a ${M.MU.beta}<i>c</i>. Vive sus ${f(M.MU.tau * 1e6, 2)} μs normales. Para que aun así llegue al suelo, la atmósfera debe ser más delgada en su sistema: ${f(M.MU.H / 1000, 0)} km ÷ ${f(M.MU_G, 2)} = ${f(M.MU_LC, 0)} m, que recorre en ${us(M.MU_TP)} μs.</p>
      <p>En general, un objeto de <b>longitud propia</b> <i>L</i><sub>0</sub>, su longitud en el sistema donde está en reposo, tiene una longitud menor en un sistema donde se mueve a <i>v</i>:</p>
      <div class="eq">${tex(String.raw`L = \frac{L_0}{\gamma} = L_0\sqrt{1 - \frac{v^2}{c^2}}`)}</div>
      <p>Solo se contrae la longitud en la dirección del movimiento. Las longitudes transversales son iguales para ambos observadores; de lo contrario, los dos podrían saber quién se mueve, contra el primer postulado.</p>
      <p><b>Ejemplo.</b> Una nave de ${M.LEN.L0} m de largo en reposo pasa a ${M.EX4.beta}<i>c</i> (γ = ${f(M.gamma(M.EX4.beta), 3)}). Medida desde tierra, mide ${M.LEN.L0} × √(1 − ${M.EX4.beta}<sup>2</sup>) = ${f(M.EX4_L, 1)} m de largo.</p>
      <p>Medir la longitud de un objeto en movimiento significa marcar ambos extremos al mismo tiempo. En la figura, la rapidez de la nave sube hasta ${M.LEN.bmax}<i>c</i> y vuelve a bajar, y su longitud sobre la regla en tierra se reduce y se recupera con γ.</p>`,
    cam: { target: [ST.rod + 0.2, -0.8, 0], az: 0, el: 6, dist: 32 }, lit: 'ship', look: {}, scene: 'rod',
    fig: "Una nave de 100 m, contraída en la dirección de su movimiento",
  },
  {
    kicker: '1.5', title: "La relatividad de la simultaneidad", sub: "“al mismo tiempo” depende del sistema de referencia",
    body: `
      <p class="lede">Un rayo cae en ambos extremos de un tren en movimiento. Un observador en tierra, parado a la mitad, ve llegar los dos destellos juntos, y como la luz de cada uno recorrió la misma distancia con la misma rapidez, concluye que los rayos fueron <b>simultáneos</b>.</p>
      <p>Una pasajera en medio del tren se mueve hacia el destello delantero y se aleja del trasero. Se encuentra primero con el destello delantero. En su sistema, ella también está a la mitad entre los rayos, y la luz de cada uno se mueve a <i>c</i>, así que concluye, con igual validez, que el rayo delantero cayó primero.</p>
      <p>Los dos tienen razón. Dos eventos en lugares distintos que son simultáneos en un sistema no lo son en un sistema que se mueve a lo largo de la línea que los une. El evento delantero (hacia el cual se mueve ese sistema) ocurre primero, con una anticipación de</p>
      <div class="eq">${tex(String.raw`\Delta t' = \frac{\gamma\, v\, \Delta x}{c^2}`)}</div>
      <p>donde Δ<i>x</i> es la distancia entre los eventos en el sistema donde son simultáneos.</p>
      <p><b>Ejemplo.</b> Los rayos caen a ${M.EX5.L} m uno de otro en tierra y el tren se mueve a ${M.EX5.beta}<i>c</i> (γ = ${f(M.EX5_G, 2)}). En el sistema del tren, el rayo delantero cae primero por</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t' &= \frac{(${f(M.EX5_G, 2)})(${M.EX5.beta}c)(${M.EX5.L}\ \text{m})}{c^2} \\ &= ${f(M.EX5_DT * 1e6, 3)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>Esto disuelve el enigma de la sección 1.2. Cuando cada observador afirma que los relojes del otro andan lentos, está leyendo dos relojes “al mismo tiempo”, y ellos discrepan sobre cuáles son esos momentos.</p>`,
    cam: { target: [ST.train + 0.8, 0.0, 0], az: 0, el: 8, dist: 36 }, lit: 'flashes', look: {}, scene: 'train',
    fig: "Simultáneos para el suelo, no para el tren",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  restclock: { text: "Un reloj de luz en reposo: un pulso de luz que rebota entre dos espejos. Cada viaje de ida y vuelta es un tic, de tiempo propio 2L/c.", facts: s => [["tics en este ciclo", `${M.restTicks(M.phase(s.c, M.LC.run))}`], ["tic, en la figura", `${f(M.LC.P, 1)} s`]] },
  moveclock: { text: "El mismo reloj moviéndose a 0.6c. Visto desde tierra, su pulso recorre una diagonal más larga con la misma rapidez, así que cada tic dura γ veces más.", facts: s => [['γ', f(M.LC_G, 2)], ["tic, en la figura", `${f(M.LC_PM, 1)} s`], ["tics en este ciclo", `${M.moveTicks(M.phase(s.c, M.LC.run))}`]] },
  path: { text: "La trayectoria del pulso en movimiento, como la ve el suelo. Medio tic es un triángulo rectángulo: L hacia arriba, vΔt/2 hacia un lado, cΔt/2 en la diagonal.", facts: () => [['v', `${M.LC.beta}c`], ["Δt/Δt₀ = γ", f(M.LC_G, 2)]] },
  interferometer: { text: "El interferómetro de Michelson y Morley (1887) sobre una losa de piedra que flotaba en mercurio, para poder girarla suavemente mientras se observaban las franjas.", facts: s => [['turned', `${M.mmAngle(s.c).toFixed(0)}°`], ["trayecto de luz por brazo", `unos ${M.MM.L} m`]] },
  wind: { text: "La velocidad orbital de la Tierra. Si la luz viajara por un éter, esto sería un viento de éter a través del aparato.", facts: () => [['v', "30 km/s"], ['(v/c)²', '10⁻⁸']] },
  fringes: { text: "El corrimiento de franjas que daría un viento de éter al girar el aparato (gris), y lo que se vio (rojo): ninguno.", facts: s => [["esperado, de pico a pico", `${M.MM_SHIFT.toFixed(2)} fringe`], ['observed', "menos de 0.02"], ['angle', `${M.mmAngle(s.c).toFixed(0)}°`]] },
  classic: { text: "Si el tiempo no se dilatara, cada muón viviría unos 2.2 μs según el reloj de tierra y recorrería solo unos 660 m: casi ninguno llegaría al suelo.", facts: s => [['left', `${M.muLeft(M.muT(s.c), false)} of ${M.MU.n}`], ["lo que recorre en una vida media", `${f(M.MU_RANGE, 0)} m`]] },
  dilated: { text: "Lo que se mide: el reloj de cada muón anda lento por γ ≈ 10, así que en el sistema de tierra vive diez veces más y cerca de una quinta parte llega al suelo.", facts: s => [['left', `${M.muLeft(M.muT(s.c), true)} of ${M.MU.n}`], ['γ', f(M.MU_G, 2)], ["se espera que lleguen", `${(M.MU_SURV * 100).toFixed(1)}%`]] },
  ship: { text: "Una nave de longitud en reposo 100 m, como la mide el suelo: más corta en la dirección de su movimiento por 1/γ, sin cambio en la transversal.", facts: s => { const b = M.lenBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['γ', f(M.gamma(b), 3)], ['length', `${M.lenL(b).toFixed(1)} m`]]; } },
  restlen: { text: "La longitud propia de la nave: su longitud en el sistema donde está en reposo. Todo otro observador la mide más corta.", facts: () => [['L₀', `${M.LEN.L0} m`]] },
  gamma: { text: "El factor de Lorentz γ = 1/√(1 − v²/c²). Por debajo de 0.1c está a menos de medio por ciento de 1, y por eso la vida diaria nunca muestra estos efectos.", facts: s => { const b = M.lenBeta(s.c); return [['v/c', b.toFixed(2)], ['γ', f(M.gamma(b), 3)]]; } },
  ground: { text: "Una observadora parada en tierra a la mitad entre los puntos donde cayeron los rayos. Ambos destellos le llegan juntos, así que para ella los rayos fueron simultáneos.", facts: () => [["los destellos llegan", `ambos ${f(M.TR_MID, 2)} s después (figura)`]] },
  train: { text: "El tren y una pasajera en su centro, moviéndose a la derecha a 0.6c. Ella se topa con el destello delantero antes de que el trasero la alcance.", facts: () => [["destello delantero después de", `${f(M.TR_FRONT, 2)} s (figura)`], ["destello trasero después de", `${f(M.TR_BACK, 2)} s (figura)`]] },
  flashes: { text: "La luz de cada rayo, viajando a c en todo sistema. Para el tren, el rayo delantero cayó primero.", facts: () => [["Δt′ en el ejemplo", `${f(M.EX5_DT * 1e6, 3)} μs`]] },
};
