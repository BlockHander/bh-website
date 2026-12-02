// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const C = M.SC60;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Cinemática plana de un cuerpo rígido", sub: "cómo se mueve cada punto de un cuerpo",
    body: `
      <p class="lede">Una partícula tiene una sola velocidad. Un cuerpo rígido tiene una velocidad distinta en cada punto, y el trabajo de este capítulo es hallarlas todas a partir de unos pocos números: el movimiento de un punto y qué tan rápido gira el cuerpo.</p>
      <p>Un cuerpo que se mueve en un plano hace una de tres cosas:</p>
      <ul>
        <li><b>Traslación</b>: toda línea del cuerpo conserva su dirección, así que todos los puntos tienen la misma velocidad y aceleración. Puede moverse a lo largo de una recta o de una curva (la góndola de una rueda de la fortuna).</li>
        <li><b>Rotación alrededor de un eje fijo</b>: cada punto se mueve en una circunferencia alrededor del eje (un volante de inercia, una puerta).</li>
        <li><b>Movimiento plano general</b>: ambos a la vez (una rueda que rueda, una biela).</li>
      </ul>
      <p>Una rueda de radio ${M.WH.r} m rueda sin deslizar a ${M.WH.v} m/s, así que gira a ${tex.inline(String.raw`\omega = v/r = ${M.W_WH}\text{ rad/s}`)}. Su punto de contacto está en reposo en ese instante. Todos los demás puntos se mueven como si la rueda girara alrededor del punto de contacto: el centro a ${M.WH.v} m/s, el punto más alto a ${g(M.V_TOP)} m/s, el doble de la rapidez de la rueda, y los puntos a la altura del eje a ${g(M.V_SIDE, 2)} m/s, a 45° hacia abajo o hacia arriba. Un punto del borde traza una cicloide, y queda en reposo cada vez que toca el camino.</p>`,
    cam: cam('open', 20, { az: -3, el: 4 }), lit: 'wVel', look: {}, scene: 'open',
    fig: "La parte superior se mueve al doble de rapidez",
  },
  {
    kicker: '5.1', title: "Rotación alrededor de un eje fijo", sub: "θ, ω y α, y los puntos que arrastran",
    body: `
      <p class="lede">Un cuerpo que gira alrededor de un eje fijo se describe con un solo ángulo θ, igual que una partícula en una recta se describe con una sola posición. Su <b>velocidad angular</b> y su <b>aceleración angular</b> son</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} \\ \alpha\,d\theta = \omega\,d\omega \end{gathered}`)}</div>
      <p>y con α constante las fórmulas del capítulo 1 se trasladan: ${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}, ${tex.inline(String.raw`\theta = \omega_0 t + \tfrac12\alpha t^2`)}, ${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`)}.</p>
      <p>Un punto a un radio <i>r</i> se mueve en una circunferencia, así que las componentes normal y tangencial del capítulo 1 dan su movimiento:</p>
      <div class="eq">${tex(String.raw`v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r`)}</div>
      <p>Un volante de inercia de radio ${M.FW.r} m parte del reposo con α = ${M.FW.al} rad/s². Después de ${M.FW.T} s, ${tex.inline(String.raw`\omega = ${M.W_FW}\text{ rad/s}`)} y ha girado ${tex.inline(String.raw`\theta = \tfrac12(${M.FW.al})(${M.FW.T})^2 = ${M.TH_FW}\text{ rad}`)}, un poco menos de una vuelta. Un punto de su borde se mueve entonces a ${g(M.VR_FW, 2)} m/s con</p>
      <div class="eq">${tex(String.raw`\begin{gathered} a_t = ${n(M.AT_FW, 2)}, \quad a_n = ${M.W_FW}^2(${M.FW.r}) = ${n(M.AN_FW, 2)} \\ a = \sqrt{a_t^2 + a_n^2} = ${n(M.A_FW, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>casi toda ella hacia el eje. Luego la figura lo deja girar libremente y lo lleva al reposo; en la gráfica de ω contra <i>t</i>, la pendiente es α y el área es el ángulo girado.</p>`,
    cam: cam('spin', 23, { az: 2, el: 4, dx: 0.4 }), lit: 'fAcc', look: {}, scene: 'spin',
    fig: "Pendiente α, área θ",
  },
  {
    kicker: '5.2', title: "Engranes y bandas", sub: "una sola rapidez donde se tocan",
    body: `
      <p class="lede">Dos engranes acoplados, o dos poleas unidas por una banda que no resbala, comparten una rapidez: los dientes (o la banda) en el contacto se mueven juntos. Ese solo hecho liga sus rotaciones.</p>
      <div class="eq">${tex(String.raw`v = \omega_A r_A = \omega_B r_B \qquad \frac{\omega_B}{\omega_A} = \frac{r_A}{r_B}`)}</div>
      <p>El engrane A, de radio ${M.GR.rA} m, gira a ${M.GR.wA} rad/s y mueve al engrane B, de radio ${M.GR.rB} m. Donde se encuentran los dientes, ambos bordes se mueven a ${tex.inline(String.raw`${M.GR.wA}(${M.GR.rA}) = ${g(M.V_PITCH)}\text{ m/s}`)}, así que</p>
      <div class="eq">${tex(String.raw`\omega_B = \frac{${g(M.V_PITCH)}}{${M.GR.rB}} = ${g(M.W_B)}\text{ rad/s}`)}</div>
      <p>en sentido contrario. El engrane más grande gira ${M.GR.rB / M.GR.rA} veces más lento; el número de dientes está en la misma proporción (8 a 20 aquí), pues los dientes están igualmente espaciados en ambos bordes. Una banda conserva el sentido en lugar de invertirlo, a menos que esté cruzada.</p>`,
    cam: cam('gears', 18, { az: 2, el: 6 }), lit: 'gV', look: {}, scene: 'gears',
    fig: "Misma rapidez en el borde, distinto giro",
  },
  {
    kicker: '5.3', title: "Velocidad relativa", sub: "la velocidad de B a partir de la de A",
    body: `
      <p class="lede">Visto desde un punto A del cuerpo, cualquier otro punto B solo puede moverse en una circunferencia alrededor de A, pues su distancia es fija. Así que la velocidad de B es la velocidad de A más un giro alrededor de A:</p>
      <div class="eq">${tex(String.raw`\mathbf v_B = \mathbf v_A + \boldsymbol\omega\times\mathbf r_{B/A}`)}</div>
      <p>En el plano, ${tex.inline(String.raw`\omega\,\mathbf k\times(x\,\mathbf i + y\,\mathbf j) = \omega(-y\,\mathbf i + x\,\mathbf j)`)}: la parte relativa es ω por la distancia, perpendicular a la línea AB.</p>
      <p>Un mecanismo biela-manivela: la manivela OA, de ${M.SC.r} m, gira a ${M.SC.w} rad/s constantes en sentido antihorario; la biela AB, de ${M.SC.l} m, mueve la corredera B a lo largo de la línea que pasa por O. En θ = ${M.SC.deg}°, A se mueve a ${tex.inline(String.raw`\omega r = ${g(Math.hypot(...C.vA))}\text{ m/s}`)} perpendicular a la manivela, ${tex.inline(String.raw`\mathbf v_A = (${n(C.vA[0], 3)},\ ${n(C.vA[1], 3)})`)}, y ${tex.inline(String.raw`\mathbf r_{B/A} = (${n(C.rBA[0], 4)},\ ${n(C.rBA[1], 4)})`)} m. B se mueve solo a lo largo de <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf j: \quad 0 &= ${n(C.vA[1], 3)} + ${n(C.rBA[0], 4)}\,\omega_{AB} \\ \mathbf i: \quad v_B &= ${n(C.vA[0], 3)} + ${n(-C.rBA[1], 4)}\,\omega_{AB} \end{aligned}`)}</div>
      <p>así que ${tex.inline(String.raw`\omega_{AB} = ${n(C.wAB, 2)}\text{ rad/s}`)} (en sentido horario) y ${tex.inline(String.raw`v_B = ${n(C.vB, 2)}\text{ m/s}`)}: la corredera se mueve hacia O a ${g(-C.vB, 2)} m/s. Las flechas delgadas en B suman las dos partes. La gráfica muestra v<sub>B</sub> en toda la vuelta: cero en los dos puntos muertos, donde la manivela y la biela quedan alineadas.</p>`,
    cam: cam('crank', 19, { az: -2 }), lit: 'cRel', look: {}, scene: 'crank',
    fig: "Dos partes forman la velocidad de B",
  },
  {
    kicker: '5.4', title: "El centro instantáneo", sub: "el punto alrededor del cual gira el cuerpo, por ahora",
    body: `
      <p class="lede">En cualquier instante, un cuerpo con movimiento plano (que no sea de traslación) tiene un punto, quizá fuera del cuerpo, cuya velocidad es cero: su <b>centro instantáneo de velocidad cero</b>, CI. En ese instante cada punto se mueve como si el cuerpo girara alrededor del CI:</p>
      <div class="eq">${tex(String.raw`v = \omega\,r_{/IC}`)}</div>
      <p>en ángulo recto con la línea que va desde el CI. Para hallarlo, traza las perpendiculares a las velocidades de dos puntos; se cruzan en el CI. El CI de una rueda que rueda es su punto de contacto, como mostró la apertura.</p>
      <p>Una escalera de ${M.LD.L} m se desliza con su extremo superior A sobre una pared y su pie B sobre el piso; B se aleja a ${M.LD.vB} m/s. Cuando la escalera forma ${M.LD.deg}° con el piso, la perpendicular a v<sub>B</sub> es la vertical por B y la perpendicular a v<sub>A</sub> es la horizontal por A, así que el CI está a ${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)} m sobre B y a ${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 2)} m de A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{${M.LD.vB}}{${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)}} = ${n(M.W_LD, 2)}\text{ rad/s} \\ v_A = ${n(M.W_LD, 2)}\,(${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 3)}) = ${n(M.VA_LD, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>hacia abajo. El punto medio, G, siempre está a ${M.LD.L / 2} m del CI (la mitad de la diagonal del rectángulo que forma con la esquina), así que ${tex.inline(String.raw`v_G = ${n(M.W_LD, 2)}(${M.LD.L / 2}) = ${n(M.VG_LD, 2)}\text{ m/s}`)}, y G se mueve en una circunferencia alrededor de la esquina. El CI se mueve mientras la escalera se desliza: es un centro solo para las velocidades, no para las aceleraciones.</p>`,
    cam: cam('ladder', 17, { az: 2, el: 4 }), lit: 'lIC', look: {}, scene: 'ladder',
    fig: "Girando alrededor de un punto en movimiento",
  },
  {
    kicker: '5.5', title: "Aceleración relativa", sub: "la aceleración de B a partir de la de A",
    body: `
      <p class="lede">Derivar la regla de la velocidad da la regla de la aceleración. Visto desde A, el punto B se mueve en una circunferencia alrededor de A, así que su aceleración relativa tiene una parte tangencial y una normal:</p>
      <div class="eq">${tex(String.raw`\mathbf a_B = \mathbf a_A + \boldsymbol\alpha\times\mathbf r_{B/A} - \omega^2\,\mathbf r_{B/A}`)}</div>
      <p>Primero halla ω a partir de las velocidades; entra al cuadrado. Aquí el CI no sirve: su propia aceleración no es cero.</p>
      <p>El mismo mecanismo biela-manivela en θ = ${M.SC.deg}°. La manivela gira de forma constante, así que la aceleración de A es toda hacia O, ${tex.inline(String.raw`\omega^2 r = ${g(Math.hypot(...C.aA))}\text{ m/s}^2`)}: ${tex.inline(String.raw`\mathbf a_A = (${n(C.aA[0], 2)},\ ${n(C.aA[1], 2)})`)}. Con ${tex.inline(String.raw`\omega_{AB}^2 = ${n(C.wAB ** 2, 3)}`)} de la página 5.3, la parte normal es ${tex.inline(String.raw`-\omega_{AB}^2\,\mathbf r_{B/A} = (${n(-(C.wAB ** 2) * C.rBA[0], 3)},\ ${n(-(C.wAB ** 2) * C.rBA[1], 3)})`)}. La aceleración de B es solo a lo largo de <i>x</i>, así que:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} 0 &= ${n(C.aA[1], 2)} + ${n(C.rBA[0], 4)}\,\alpha_{AB} + ${n(-(C.wAB ** 2) * C.rBA[1], 3)} \\ a_B &= ${n(C.aA[0], 2)} + ${n(-C.rBA[1], 4)}\,\alpha_{AB} ${n(-(C.wAB ** 2) * C.rBA[0], 3)} \end{aligned}`)}</div>
      <p>así que ${tex.inline(String.raw`\alpha_{AB} = ${n(C.aAB, 2)}\text{ rad/s}^2`)} (en sentido antihorario) y ${tex.inline(String.raw`a_B = ${n(C.aB, 2)}\text{ m/s}^2`)}. La gráfica muestra a<sub>B</sub> en una vuelta: la mayor en el punto muerto exterior, ${tex.inline(String.raw`r\omega^2(1 + r/l)`)} = ${g(-M.crank(0).aB, 2)} m/s² hacia O, y menor en el interior, ${g(M.crank(Math.PI).aB, 2)} m/s². Un motor de pistones se sacude justo por esta irregularidad.</p>`,
    cam: cam('crankacc', 19, { az: 2 }), lit: 'xRel', look: {}, scene: 'crankacc',
    fig: "Tres partes forman la aceleración de B",
  },
  {
    kicker: '5.6', title: "Rodamiento sin deslizamiento", sub: "el centro y el giro, ligados",
    body: `
      <p class="lede">Una rueda que rueda sin deslizar da una vuelta por cada circunferencia que recorre, así que su centro y su giro están ligados:</p>
      <div class="eq">${tex(String.raw`v_G = \omega r, \qquad a_G = \alpha r`)}</div>
      <p>El punto de contacto tiene velocidad cero, pero no aceleración cero. Aplica la regla de la aceleración relativa desde G hasta el punto de contacto C, que está a una distancia <i>r</i> justo debajo: la parte de α es ${tex.inline(String.raw`\alpha r`)} hacia atrás, que cancela exactamente a ${tex.inline(String.raw`a_G`)}, y lo que queda es</p>
      <div class="eq">${tex(String.raw`a_C = \omega^2 r \quad\text{straight up}`)}</div>
      <p>Un disco de radio ${M.RL.r} m rueda a ${M.RL.v} m/s y acelera a ${M.RL.a} m/s², así que ω = ${M.W_RL} rad/s y α = ${M.AL_RL} rad/s². Su punto de contacto acelera hacia arriba a ${tex.inline(String.raw`${M.W_RL}^2(${M.RL.r}) = ${g(M.A_CONTACT[1])}\text{ m/s}^2`)}: se levanta del suelo mientras baja el siguiente. El punto más alto tiene ${tex.inline(String.raw`a_G + \alpha r = ${g(M.A_TOP[0])}`)} m/s² hacia adelante y ${g(-M.A_TOP[1])} m/s² hacia abajo, ${g(Math.hypot(...M.A_TOP), 2)} m/s² en total. A medida que la figura acelera, las partes con ω² crecen con el cuadrado de la rapidez mientras a<sub>G</sub> se mantiene igual.</p>`,
    cam: cam('roll', 20, { az: -2, el: 4 }), lit: 'rContact', look: {}, scene: 'roll',
    fig: "En reposo, pero acelerando",
  },
];

const P = (scene, s) => M.phase(scene, s);
const deg = r => ((r * 180 / Math.PI) % 360 + 360) % 360;
const ck = (k, s) => M.crank(M.scTh(P(k, s)));
const lad = s => { const u = P('ladder', s), th = M.ldTh(u), vb = M.ldVB(u); return { th, vb, w: vb / (M.LD.L * Math.sin(th)) }; };

export const PLATES = {
  wWheel: { text: `Una rueda de radio ${M.WH.r} m que rueda a ${M.WH.v} m/s sin deslizar.`, facts: () => [['ω', `${M.W_WH} rad/s`]] },
  wVel: { text: "Las velocidades de los puntos sobre la línea vertical y a la altura del eje. Cada una es ω por su distancia al contacto con el suelo, perpendicular a esa línea.", facts: () => [['top', `${g(M.V_TOP)} m/s`], ['center', `${M.WH.v} m/s`], ["a la altura del eje", `${g(M.V_SIDE, 2)} m/s`]] },
  wIC: { text: "El punto de contacto: en reposo en este instante. La línea punteada que pasa por las puntas de las flechas lo alcanza.", facts: () => [['v', '0']] },
  wCyc: { text: "Un punto del borde. Su trayectoria es una cicloide, con una cúspide cada vez que toca el suelo.", facts: s => [['rolled', `${g(M.whX(P('open', s)), 2)} m`]] },
  fWheel: { text: `Un volante de inercia de radio ${M.FW.r} m en un eje fijo.`, facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['ω', `${g(f.w, 2)} rad/s`], ['α', `${g(f.al)} rad/s²`], ['θ', `${g(f.th, 2)} rad`]]; } },
  fPoint: { text: "Un punto del borde. Su velocidad es ωr, a lo largo del borde.", facts: s => [['v', `${g(M.fw(M.fwT(P('spin', s))).w * M.FW.r, 2)} m/s`]] },
  fAcc: { text: "La aceleración del punto del borde: αr a lo largo del borde y ω²r hacia el eje.", facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['aₜ', `${g(f.al * M.FW.r, 2)} m/s²`], ['aₙ', `${g(f.w * f.w * M.FW.r, 2)} m/s²`]]; } },
  fGraph: { text: "ω contra t: sube a 3 rad/s², se mantiene y luego baja a 3 rad/s². El área sombreada es el ángulo girado.", facts: () => [["todo el recorrido", `${g(6 * Math.PI, 2)} rad (3 vueltas)`]] },
  gA: { text: `Engrane A, radio ${M.GR.rA} m, 8 dientes.`, facts: () => [['ω', `${M.GR.wA} rad/s`]] },
  gB: { text: `Engrane B, radio ${M.GR.rB} m, 20 dientes.`, facts: () => [['ω', `${g(M.W_B)} rad/s, en sentido contrario`]] },
  gV: { text: "Donde se encuentran los dientes, ambos bordes se mueven juntos.", facts: () => [['v', `${g(M.V_PITCH)} m/s`]] },
  cCrank: { text: `La manivela, de ${M.SC.r} m, que gira a ${M.SC.w} rad/s constantes alrededor de O.`, facts: s => [['θ', `${g(deg(M.scTh(P('crank', s))), 0)}°`]] },
  cMain: { text: "La velocidad de A, perpendicular a la manivela, y la de B, a lo largo de la guía.", facts: s => { const c = ck('crank', s); return [['v_A', `${g(Math.hypot(...c.vA), 2)} m/s`], ['v_B', `${g(c.vB, 2)} m/s`]]; } },
  cRel: { text: "En B: una copia de v_A, y luego ω_AB × r_B/A desde su punta. Suman v_B.", facts: s => { const c = ck('crank', s); return [['ω_AB', `${g(c.wAB, 2)} rad/s`]]; } },
  cGraph: { text: "La velocidad de la corredera para cada ángulo de la manivela. Es cero en los dos puntos muertos.", facts: () => [["a 60°", `${g(C.vB, 2)} m/s`]] },
  lLadder: { text: `Una escalera de ${M.LD.L} m, con su pie jalado hacia afuera y luego empujado de regreso a ${M.LD.vB} m/s.`, facts: s => [['angle', `${g(lad(s).th * 180 / Math.PI, 1)}°`]] },
  lIC: { text: "El centro instantáneo: la intersección de las perpendiculares a las velocidades de A y B. Se mueve mientras la escalera se desliza.", facts: s => [['ω', `${g(lad(s).w, 2)} rad/s`]] },
  lVel: { text: "Las velocidades de los dos extremos, cada una ω por su distancia al CI.", facts: s => { const { th, vb, w } = lad(s); return [['v_B', `${g(vb, 2)} m/s`], ['v_A', `${g(Math.abs(w) * M.LD.L * Math.cos(th), 2)} m/s`]]; } },
  lG: { text: "El punto medio de la escalera: siempre a L/2 de la esquina, así que se mueve en una circunferencia.", facts: s => [['v_G', `${g(Math.abs(lad(s).w) * M.LD.L / 2, 2)} m/s`]] },
  xCrank: { text: "El mecanismo biela-manivela de la página 5.3.", facts: s => [['θ', `${g(deg(M.scTh(P('crankacc', s))), 0)}°`]] },
  xMain: { text: "Las aceleraciones de A (hacia O) y de B (a lo largo de la guía).", facts: s => { const c = ck('crankacc', s); return [['a_A', `${g(Math.hypot(...c.aA), 1)} m/s²`], ['a_B', `${g(c.aB, 2)} m/s²`]]; } },
  xRel: { text: "En B: una copia de a_A, luego α_AB × r_B/A, y luego −ω_AB² r_B/A. Suman a_B.", facts: s => { const c = ck('crankacc', s); return [['α_AB', `${g(c.aAB, 2)} rad/s²`], ['ω_AB²', `${g(c.wAB ** 2, 2)} rad²/s²`]]; } },
  xGraph: { text: "La aceleración de la corredera para cada ángulo de la manivela.", facts: () => [["a 60°", `${g(C.aB, 2)} m/s²`], ["a 0°", `${g(M.crank(0).aB, 2)} m/s²`]] },
  rDisk: { text: `Un disco de radio ${M.RL.r} m, que rueda y acelera a ${M.RL.a} m/s².`, facts: s => [['v_G', `${g(M.rlV(M.rlT(P('roll', s))), 2)} m/s`], ['α', `${M.AL_RL} rad/s²`]] },
  rAG: { text: "La aceleración del centro, a lo largo del piso, y su velocidad.", facts: () => [['a_G', `${M.RL.a} m/s²`]] },
  rContact: { text: "El punto de contacto: en reposo por un instante, pero acelerando hacia arriba a ω²r.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['a', `${g(v * v / M.RL.r, 2)} m/s²`]]; } },
  rRim: { text: "El punto más alto y los dos puntos a la altura del centro, cada uno con a_G + α × r − ω² r.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['top', `${g(Math.hypot(...M.rollA(Math.PI / 2, v)), 2)} m/s²`]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidkinematics.mjs
