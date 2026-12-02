// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const [SP, DI, HO] = M.SHAPES;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Cinética plana de un cuerpo rígido", sub: "fuerzas, momentos y el movimiento que causan",
    body: `
      <p class="lede">Deja que una esfera sólida, un disco sólido y un aro partan juntos desde lo alto de una pendiente. Sean cuales sean sus masas y tamaños, llegan abajo siempre en el mismo orden: la esfera, luego el disco, luego el aro.</p>
      <p>El capítulo 2 diría que los tres aceleran a <i>g</i> sen θ. Eso es cierto para un bloque que se desliza sin fricción, pero un cuerpo que rueda también debe ponerse a girar, y qué tan difícil es eso depende de dónde está su masa. El <b>momento de inercia de masa</b> <i>I</i> lo mide: el aro tiene toda su masa en el borde, así que con la misma masa y radio es el más difícil de poner a girar.</p>
      <p>Este capítulo agrega una ecuación de momentos a ΣF = <i>ma</i>. Para una pendiente de ${M.RACE.deg}° y ${M.RACE.L} m, un cuerpo con ${tex.inline(String.raw`I = k\,mr^2`)} rueda con ${tex.inline(String.raw`a = \dfrac{g\sin\theta}{1 + k}`)} (la página 6.4 muestra por qué). Las aceleraciones y los tiempos hasta abajo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{sphere, } k = \tfrac25&: \ ${n(SP.a, 2)}\text{ m/s}^2,\ ${n(SP.t, 2)}\text{ s} \\ \text{disk, } k = \tfrac12&: \ ${n(DI.a, 2)}\text{ m/s}^2,\ ${n(DI.t, 2)}\text{ s} \\ \text{hoop, } k = 1&: \ ${n(HO.a, 2)}\text{ m/s}^2,\ ${n(HO.t, 2)}\text{ s} \end{aligned}`)}</div>
      <p>La masa y el radio se cancelan; solo cuenta la forma. Un bloque que se deslizara sin fricción ganaría a los tres, en ${n(M.T_SLIDE, 2)} s.</p>`,
    cam: cam('open', 21, { az: -3, el: 4 }), lit: 'oHoop', look: {}, scene: 'open',
    fig: "El aro siempre pierde",
  },
  {
    kicker: '6.1', title: "Momento de inercia de masa", sub: "cómo la masa se resiste a girar",
    body: `
      <p class="lede">Para el giro, el momento de inercia hace el papel que la masa hace en el movimiento en línea recta. Cada pedazo de masa cuenta por el cuadrado de su distancia al eje:</p>
      <div class="eq">${tex(String.raw`I = \int r^2\,dm`)}</div>
      <p>medido en kg·m². Algunos que aparecen una y otra vez, cada uno respecto a un eje que pasa por el centro de masa G: una barra delgada, ${tex.inline(String.raw`\tfrac1{12}mL^2`)}; un disco o cilindro sólido, ${tex.inline(String.raw`\tfrac12 mr^2`)}; un aro o anillo delgado, ${tex.inline(String.raw`mr^2`)}; una esfera sólida, ${tex.inline(String.raw`\tfrac25 mr^2`)}.</p>
      <p>Respecto a cualquier eje paralelo a una distancia <i>d</i> de G, el <b>teorema de los ejes paralelos</b> da</p>
      <div class="eq">${tex(String.raw`I = I_G + md^2`)}</div>
      <p>Una barra de ${M.ROD.m} kg y ${M.ROD.L} m de longitud tiene ${tex.inline(String.raw`I_G = \tfrac1{12}(${M.ROD.m})(${M.ROD.L})^2 = ${n(M.I_G, 2)}\text{ kg}\cdot\text{m}^2`)}. Respecto a su extremo, ${tex.inline(String.raw`I_O = ${n(M.I_G, 2)} + ${M.ROD.m}(${M.ROD.L / 2})^2 = ${n(M.I_END, 2)}\text{ kg}\cdot\text{m}^2`)}, cuatro veces más. El mismo momento de ${M.TORQUE} N·m pone a girar a la primera a ${g(M.AL_G)} rad/s² y a la segunda a solo ${g(M.AL_END)} rad/s²: en la figura, la barra alrededor de su centro da cuatro vueltas mientras la otra da una.</p>`,
    cam: cam('inertia', 20, { el: 4 }), lit: 'iMoment', look: {}, scene: 'inertia',
    fig: "Mismo momento, una cuarta parte del giro",
  },
  {
    kicker: '6.2', title: "Traslación", sub: "moverse sin girar",
    body: `
      <p class="lede">Un cuerpo rígido con movimiento plano obedece tres ecuaciones: dos para su centro de masa y una para su giro,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_x = m(a_G)_x \\ \sum F_y = m(a_G)_y \\ \sum M_G = I_G\,\alpha \end{gathered}`)}</div>
      <p>Cuando solo se traslada, α = 0, así que los momentos respecto a G deben equilibrarse. Esa sola condición determina cómo se reparte la carga entre los apoyos.</p>
      <p>Un gabinete de ${M.CAB.m} kg, de ${M.CAB.w} m de ancho y ${M.CAB.h} m de alto con G en su centro, viaja sobre un camión que acelera a ${M.CAB.a} m/s². La fricción en las patas debe darle ${tex.inline(String.raw`ma = ${M.F_CAB}\text{ N}`)} hacia adelante, a nivel del piso, a ${M.CAB.h / 2} m por debajo de G. Con ${tex.inline(String.raw`N_r + N_f = mg`)} y momentos respecto a G,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (N_r - N_f)\,\tfrac{${M.CAB.w}}{2} = ${M.F_CAB}\,(${M.CAB.h / 2}) \\ N_r = ${n(M.N_REAR, 2)}\text{ N}, \quad N_f = ${n(M.N_FRONT, 2)}\text{ N} \end{gathered}`)}</div>
      <p>La pata trasera soporta cerca de cuatro veces lo que la delantera. En ${tex.inline(String.raw`a = g\,w/h = ${n(M.A_TIP, 2)}\text{ m/s}^2`)} el empuje de la pata delantera llega a cero y el gabinete se vuelca hacia atrás, siempre que la fricción (μ mayor que ${n(M.MU_MIN, 3)} a 2 m/s²) evite que se deslice antes.</p>`,
    cam: cam('tip', 20, { az: 2, el: 4 }), lit: 'tFeet', look: {}, scene: 'tip',
    fig: "La pata trasera soporta la carga",
  },
  {
    kicker: '6.3', title: "Rotación alrededor de un eje fijo", sub: "girando alrededor de un pasador",
    body: `
      <p class="lede">Un cuerpo que gira alrededor de un pasador fijo O tiene su centro de masa sobre una circunferencia, así que ${tex.inline(String.raw`(a_G)_t = \alpha r_G`)} y ${tex.inline(String.raw`(a_G)_n = \omega^2 r_G`)}. Tomar momentos respecto al pasador deja fuera de la ecuación su empuje desconocido:</p>
      <div class="eq">${tex(String.raw`\sum M_O = I_O\,\alpha`)}</div>
      <p>La barra de la página 6.1 está articulada en un extremo y se suelta desde la horizontal. En el instante de soltarla ω = 0, y su peso actúa a ${M.ROD.L / 2} m del pasador:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac13 mL^2\,\alpha \\ \alpha = \frac{3g}{2L} = ${n(M.AL0, 2)}\text{ rad/s}^2 \end{gathered}`)}</div>
      <p>Así que G empieza a bajar con ${tex.inline(String.raw`\alpha L/2 = ${n(M.AG0, 2)}\text{ m/s}^2`)}, menos que <i>g</i>: el pasador todavía sostiene la barra, con ${tex.inline(String.raw`mg - ma_G = ${n(M.A_T0, 2)}\text{ N}`)}, una cuarta parte de su peso. (El extremo libre empieza a bajar con 1.5<i>g</i>, más rápido que una pelota en caída libre.)</p>
      <p>Mientras oscila, las mismas dos ecuaciones dan el empuje del pasador en cada ángulo θ bajo la horizontal: ${tex.inline(String.raw`\tfrac14 mg\cos\theta`)} transversal a la barra y ${tex.inline(String.raw`\tfrac52 mg\sin\theta`)} a lo largo de ella, hacia el pasador.</p>`,
    cam: cam('pinned', 17, { dx: -1.4, el: 4 }), lit: 'pPin', look: {}, scene: 'pinned',
    fig: "El pasador sostiene una cuarta parte",
  },
  {
    kicker: '6.4', title: "Movimiento plano general", sub: "rodando, y cuando resbala",
    body: `
      <p class="lede">Un cuerpo que se mueve y gira a la vez necesita las tres ecuaciones, más un vínculo cinemático entre a<sub>G</sub> y α. Para el rodamiento sin deslizamiento, ese vínculo es ${tex.inline(String.raw`a_G = \alpha r`)}.</p>
      <p>Un disco de ${M.DK.m} kg y radio ${M.DK.r} m rueda desde el reposo por una pendiente de ${M.DK.deg}°. A lo largo de la pendiente, y momentos respecto a G (solo la fricción <i>F</i> tiene uno):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\sin\theta - F = m a_G \\ F r = \tfrac12 m r^2\,\alpha \\ a_G = \tfrac23 g\sin\theta = ${n(M.A_DK, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>con α = ${n(M.AL_DK, 1)} rad/s², fricción ${tex.inline(String.raw`F = \tfrac13 mg\sin\theta = ${n(M.F_DK, 2)}\text{ N}`)} pendiente arriba y ${tex.inline(String.raw`N = mg\cos\theta = ${n(M.N_DK, 2)}\text{ N}`)}. La fricción no realiza trabajo aquí (el punto de contacto no se desliza), pero sin ella el disco no podría girar en absoluto.</p>
      <p>La respuesta solo vale si el piso puede suministrar esa fricción: ${tex.inline(String.raw`F \le \mu_s N`)}, así que μ<sub>s</sub> debe ser al menos ${tex.inline(String.raw`\tfrac13\tan\theta = ${n(M.MU_DK, 3)}`)}. En una pendiente más resbalosa se desliza mientras gira. Entonces <i>F</i> = μ<sub>k</sub><i>N</i> y el vínculo de rodamiento ya no se cumple: con μ<sub>k</sub> = ${M.MU_SL}, ${tex.inline(String.raw`a_G = ${n(M.A_SL, 2)}\text{ m/s}^2`)} pero α es solo ${n(M.AL_SL, 2)} rad/s².</p>`,
    cam: cam('incline', 19, { az: -2, el: 4 }), lit: 'dFric', look: {}, scene: 'incline',
    fig: "La fricción lo hace girar",
  },
  {
    kicker: '6.5', title: "Trabajo y energía", sub: "energía al moverse y al girar",
    body: `
      <p class="lede">La energía cinética de un cuerpo rígido tiene una parte por el movimiento de su centro y otra por su giro:</p>
      <div class="eq">${tex(String.raw`T = \tfrac12 m v_G^2 + \tfrac12 I_G\,\omega^2`)}</div>
      <p>Para la rotación alrededor de un pasador fijo O, las dos se combinan en ${tex.inline(String.raw`T = \tfrac12 I_O\,\omega^2`)}. Con eso, la ${tex.inline(String.raw`T_1 + V_1 = T_2 + V_2`)} del capítulo 3 funciona para cuerpos como lo hacía para partículas, y suele ser el camino más rápido para hallar una rapidez.</p>
      <p>De nuevo la barra articulada, que oscila desde la horizontal hasta la vertical. G baja ${M.ROD.L / 2} m:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac12\left(\tfrac13 mL^2\right)\omega^2 \\ \omega = \sqrt{\frac{3g}{L}} = ${n(M.W_BOT, 2)}\text{ rad/s} \end{gathered}`)}</div>
      <p>Los ${n(M.T_BOT, 2)} J de energía cinética en el punto más bajo son toda la energía potencial cedida. Ahora el empuje del pasador puede obtenerse de ΣF = <i>ma</i><sub>G</sub>: G se mueve en una circunferencia con ${tex.inline(String.raw`\omega^2 L/2`)} hacia el pasador, así que el pasador jala hacia arriba con ${tex.inline(String.raw`mg + m\omega^2 L/2 = ${n(M.A_BOT, 2)}\text{ N}`)}, dos veces y media el peso. Sin fricción en el pasador, la barra oscila hasta la otra horizontal y regresa, para siempre.</p>`,
    cam: cam('pinned', 21, { dx: 0.6, el: 4 }), lit: 'pBars', look: {}, scene: 'pinned',
    fig: "T y V se intercambian, el total se mantiene",
  },
  {
    kicker: '6.6', title: "Impulso y cantidad de movimiento", sub: "cantidad de movimiento angular respecto a un pasador",
    body: `
      <p class="lede">Para un cuerpo rígido, la cantidad de movimiento lineal es ${tex.inline(String.raw`m\mathbf v_G`)} y la cantidad de movimiento angular respecto a G es ${tex.inline(String.raw`I_G\,\omega`)}. Respecto a un pasador fijo O es ${tex.inline(String.raw`I_O\,\omega`)}. Los impulsos las cambian como en el capítulo 4:</p>
      <div class="eq">${tex(String.raw`I_O\,\omega_1 + \sum\int M_O\,dt = I_O\,\omega_2`)}</div>
      <p>En un golpe súbito, el impulso del pasador es desconocido, pero no tiene momento respecto al pasador. Así que la cantidad de movimiento angular respecto al pasador se conserva durante el impacto, aunque la cantidad de movimiento lineal no.</p>
      <p>Una bola de ${M.HIT.m} kg a ${M.HIT.v} m/s golpea el extremo de la barra colgante y se queda pegada. Respecto al pasador:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.HIT.m}(${M.HIT.v})(${M.ROD.L}) = \left(${n(M.I_END, 2)} + ${M.HIT.m}(${M.ROD.L})^2\right)\omega \\ \omega = \frac{${n(M.H_HIT, 2)}}{${n(M.I_HIT, 3)}} = ${n(M.W_HIT, 3)}\text{ rad/s} \end{gathered}`)}</div>
      <p>La energía posterior la lleva hasta ${n(M.PHI_HIT * 180 / Math.PI, 1)}°. El pasador dio un impulso de ${n(M.J_PIN, 2)} N·s a lo largo del golpe durante el choque. Si en cambio se golpea a ${tex.inline(String.raw`\tfrac23 L = ${M.X_PERC}\text{ m}`)} por debajo del pasador, el <b>centro de percusión</b>, el pasador no siente nada: el punto dulce de un bate o del mango de un martillo.</p>`,
    cam: cam('strike', 19, { el: 4 }), lit: 'sSwing', look: {}, scene: 'strike',
    fig: "Se conserva respecto al pasador",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pin = s => M.pinTh(P('pinned', s));

export const PLATES = {
  oSphere: { text: "Una esfera sólida: la que tiene menos masa lejos de su centro.", facts: () => [['a', `${g(SP.a, 3)} m/s²`], ['time', `${g(SP.t, 2)} s`]] },
  oDisk: { text: "Un disco sólido.", facts: () => [['a', `${g(DI.a, 3)} m/s²`], ['time', `${g(DI.t, 2)} s`]] },
  oHoop: { text: "Un aro: toda su masa en el borde, así que la mayor parte de su energía va al giro.", facts: () => [['a', `${g(HO.a, 3)} m/s²`], ['time', `${g(HO.t, 2)} s`]] },
  oFinish: { text: `${M.RACE.L} m por una pendiente de ${M.RACE.deg}°.`, facts: s => [['t', `${g(M.raceT(P('open', s)), 2)} s`]] },
  iMid: { text: "La barra girando alrededor de su centro.", facts: s => [['α', `${g(M.AL_G)} rad/s²`], ['ω', `${g(M.inW(M.AL_G, P('inertia', s)), 2)} rad/s`]] },
  iEnd: { text: "La misma barra girando alrededor de su extremo: I = I_G + m(L/2)².", facts: s => [['α', `${g(M.AL_END)} rad/s²`], ['ω', `${g(M.inW(M.AL_END, P('inertia', s)), 2)} rad/s`]] },
  iMoment: { text: "El mismo momento en cada barra, y luego invertido para devolver ambas al reposo.", facts: () => [['M', `${M.TORQUE} N·m`]] },
  tTruck: { text: "La caja del camión, acelerando. El camino se desplaza hacia atrás cada vez más rápido.", facts: s => [['a', `${M.tipOn(P('tip', s)) ? M.CAB.a : 0} m/s²`]] },
  tCab: { text: "El gabinete, transportado sin deslizarse ni volcarse.", facts: () => [["vuelca en", `${g(M.A_TIP, 2)} m/s²`]] },
  tFeet: { text: "El empuje del piso y la fricción en cada pata. Solo el total de la fricción está fijo (ma), no cómo se reparte.", facts: s => { const a = M.tipOn(P('tip', s)) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return [["N trasera", `${g(nr, 1)} N`], ["N delantera", `${g(M.CAB.m * M.G - nr, 1)} N`]]; } },
  tKin: { text: "El peso en G, y ma: lo que suman las fuerzas.", facts: () => [['W', `${g(M.CAB.m * M.G, 1)} N`], ['ma', `${M.F_CAB} N`]] },
  pRod: { text: `La barra de ${M.ROD.m} kg y ${M.ROD.L} m, que oscila en un pasador sin fricción.`, facts: s => { const th = pin(s); return [["θ bajo la horizontal", `${g(th * 180 / Math.PI, 1)}°`], ['ω', `${g(M.pinW(th), 2)} rad/s`], ['α', `${g(M.pinAl(th), 2)} rad/s²`]]; } },
  pPin: { text: "El empuje del pasador sobre la barra: ¼mg cos θ transversal a ella, 2.5mg sen θ a lo largo de ella.", facts: s => { const th = pin(s); return [['across', `${g(M.pinAt(th), 2)} N`], ['along', `${g(M.pinAn(th), 2)} N`]]; } },
  pBars: { text: "Energía cinética ½I_Oω², energía potencial desde el punto más bajo de G, y su suma.", facts: s => { const T = 0.5 * M.I_END * M.pinW(pin(s)) ** 2; return [['T', `${g(T, 2)} J`], ['V', `${g(M.T_BOT - T, 2)} J`]]; } },
  dDisk: { text: `Un disco de ${M.DK.m} kg y radio ${M.DK.r} m, que rueda sin deslizar.`, facts: s => { const t = M.dkT(P('incline', s)); return [['v_G', `${g(M.A_DK * t, 2)} m/s`], ['ω', `${g(M.A_DK * t / M.DK.r, 2)} rad/s`]]; } },
  dForces: { text: "El peso, en G, y la fuerza normal, perpendicular a la pendiente por G.", facts: () => [['W', `${g(M.DK.m * M.G, 1)} N`], ['N', `${g(M.N_DK, 2)} N`]] },
  dFric: { text: "Fricción en el contacto, pendiente arriba (dibujada tres veces más larga). Ella sola hace girar al disco.", facts: () => [['F', `${g(M.F_DK, 2)} N`], ["requiere μ ≥", `${g(M.MU_DK, 3)}`]] },
  dAcc: { text: "La aceleración del centro, pendiente abajo.", facts: () => [['a_G', `${g(M.A_DK, 2)} m/s²`], ['α', `${g(M.AL_DK, 1)} rad/s²`]] },
  sRod: { text: `La barra de ${M.ROD.m} kg, colgada de un pasador.`, facts: () => [['I_O', `${g(M.I_END, 2)} kg·m²`]] },
  sBall: { text: `Una bola de ${M.HIT.m} kg a ${M.HIT.v} m/s. Su cantidad de movimiento angular respecto al pasador es mvd.`, facts: () => [['H_O', `${g(M.H_HIT, 2)} kg·m²/s`]] },
  sSwing: { text: "La barra y la bola después del golpe, y qué tan alto oscilan.", facts: () => [["ω justo después", `${g(M.W_HIT, 3)} rad/s`], ["oscila hasta", `${g(M.PHI_HIT * 180 / Math.PI, 1)}°`]] },
  sPerc: { text: "El centro de percusión, a dos tercios hacia abajo. Un golpe aquí deja al pasador sin carga.", facts: () => [["debajo del pasador", `${M.X_PERC} m`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidforces.mjs
