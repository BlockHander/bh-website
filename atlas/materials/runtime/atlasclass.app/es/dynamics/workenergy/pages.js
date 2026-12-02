// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Trabajo y energía", sub: "lo que hace una fuerza a lo largo de una distancia",
    body: `
      <p class="lede">ΣF = <i>ma</i> da la aceleración en un instante. Muchas veces la pregunta es solo qué tan rápido irá algo cuando llegue a cierto lugar: al pie de una colina, al final del empuje de un resorte. Integrar la ley de Newton a lo largo de la trayectoria lo responde directamente, sin que aparezca el tiempo.</p>
      <p>Escribe la parte tangencial de la ley como ${tex.inline(String.raw`F_t = m v\,dv/ds`)} e integra desde la posición 1 hasta la posición 2:</p>
      <div class="eq">${tex(String.raw`\int_{s_1}^{s_2} F_t\,ds = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`)}</div>
      <p>El lado izquierdo es el <b>trabajo</b> realizado por las fuerzas; el lado derecho es el cambio de <b>energía cinética</b> ${tex.inline(String.raw`T = \tfrac12 mv^2`)}. Ambos son escalares, medidos en joules (1 J = 1 N·m), así que no hay direcciones que descomponer.</p>
      <p>El péndulo de ${M.PEN.m} kg y ${M.PEN.L} m de largo se suelta desde ${M.PEN.deg}°. La gravedad realiza ${g(M.PEN_E, 2)} J de trabajo en el descenso, así que en el punto más bajo ${tex.inline(String.raw`v = \sqrt{2(${n(M.PEN_E, 2)})/${M.PEN.m}} = ${n(M.PEN_V, 2)}\text{ m/s}`)}, sea cual sea la forma del arco. Luego devuelve ese trabajo en el ascenso. Las barras muestran la energía pasando entre cinética y potencial mientras su total se mantiene.</p>`,
    cam: cam('open', 19, { az: -4, el: 5, dx: -0.2 }), lit: 'oBars', look: {}, scene: 'open',
    fig: "T y V intercambiándose",
  },
  {
    kicker: '3.1', title: "El trabajo de una fuerza", sub: "fuerza por distancia, a lo largo del movimiento",
    body: `
      <p class="lede">Una fuerza <b>F</b> realiza un trabajo ${tex.inline(String.raw`U = \int \mathbf F\cdot d\mathbf r`)} cuando su punto de aplicación se mueve. Solo cuenta la parte de la fuerza a lo largo del movimiento: una fuerza perpendicular al movimiento, como la fuerza normal sobre un cuerpo que se desliza por una superficie, no realiza ninguno.</p>
      <ul>
        <li><b>Una fuerza constante</b> con ángulo θ respecto a un movimiento rectilíneo Δ<i>s</i>: ${tex.inline(String.raw`U = F\cos\theta\,\Delta s`)}. Un jalón de ${M.CF.F} N a ${M.CF.deg}° a lo largo de ${M.CF.d} m realiza ${g(M.U_CF, 1)} J.</li>
        <li><b>Un peso</b>: ${tex.inline(String.raw`U = -W\,\Delta y`)}, negativo al subir, positivo al bajar, sea cual sea la trayectoria.</li>
        <li><b>Un resorte</b> de rigidez <i>k</i>, con elongación <i>s</i> respecto a su longitud libre: ${tex.inline(String.raw`U = -\tfrac12 k(s_2^2 - s_1^2)`)} sobre el cuerpo unido a él.</li>
        <li><b>La fricción cinética</b>: ${tex.inline(String.raw`U = -\mu_k N\,\Delta s`)}, siempre negativo, y depende de la longitud de la trayectoria.</li>
      </ul>
      <p>En una gráfica de fuerza contra posición, el trabajo es el área bajo la curva. La fuerza de un resorte <i>ks</i> es una recta, así que el trabajo entre dos elongaciones es un trapecio. Al jalar un bloque de ${M.SPR.s1} m a ${M.SPR.s2} m contra un resorte de ${M.SPR.k} N/m, el resorte realiza</p>
      <div class="eq">${tex(String.raw`U = -\tfrac12(${M.SPR.k})(${M.SPR.s2}^2 - ${M.SPR.s1}^2) = ${n(M.U_SPR, 2)}\text{ J}`)}</div>
      <p>sobre el bloque. Es negativo porque el resorte jala hacia atrás mientras el bloque se aleja; al dejarlo regresar, el resorte realiza +${g(-M.U_SPR)} J. El trabajo no es ½<i>k</i>(Δ<i>s</i>)², que daría solo ${g(0.5 * M.SPR.k * (M.SPR.s2 - M.SPR.s1) ** 2)} J: el resorte ya estaba estirado.</p>`,
    cam: cam('work', 20, { az: 3, dy: 0.4 }), lit: 'wArea', look: {}, scene: 'work',
    fig: "El trabajo es el área bajo F",
  },
  {
    kicker: '3.2', title: "El principio del trabajo y la energía", sub: "T₁ + ΣU₁₋₂ = T₂",
    body: `
      <p class="lede">Sumar el trabajo de todas las fuerzas sobre una partícula da su cambio de energía cinética:</p>
      <div class="eq">${tex(String.raw`T_1 + \sum U_{1\to2} = T_2`)}</div>
      <p>Dibuja el diagrama de cuerpo libre, decide qué fuerzas realizan trabajo, suma su trabajo a lo largo de la trayectoria, y la rapidez sale sola. Las fuerzas que no realizan trabajo (aquí la fuerza normal, la reacción de un pasador) nunca intervienen.</p>
      <p>De nuevo la rampa del capítulo 2: una caja de ${M.RAMP.m} kg que se suelta en una pendiente de ${M.RAMP.deg}° con μ<sub>k</sub> = ${M.RAMP.mu}, después de ${M.RAMP.d} m.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} U_W &= mg\sin\theta\,d = ${n(M.U_W, 2)}\text{ J} \\ U_f &= -\mu_k mg\cos\theta\,d = ${n(M.U_F, 2)}\text{ J} \\ T_2 &= ${n(M.U_W, 2)} - ${n(-M.U_F, 2)} = ${n(M.T_END, 2)}\text{ J} \end{aligned}`)}</div>
      <p>así que ${tex.inline(String.raw`v_2 = \sqrt{2T_2/m} = ${n(M.V_END, 2)}\text{ m/s}`)}, la misma respuesta que dio ΣF = <i>ma</i>, sin hallar la aceleración ni el tiempo. Las barras llevan la cuenta mientras la caja se desliza: el trabajo del peso (positivo), el de la fricción (negativo, mostrado como su magnitud) y la energía cinética que dejan.</p>
      <p>El principio también se aplica a un sistema de partículas, si se cuenta el trabajo de las fuerzas internas. Para cuerpos unidos por una cuerda tensa inextensible, esos trabajos internos se cancelan por pares.</p>`,
    cam: cam('ramp', 19.5, { az: -3, dx: -0.3 }), lit: 'rBars', look: {}, scene: 'ramp',
    fig: "El balance del trabajo",
  },
  {
    kicker: '3.3', title: "Potencia y eficiencia", sub: "qué tan rápido se realiza el trabajo",
    body: `
      <p class="lede">La <b>potencia</b> es la razón a la que se realiza trabajo. Para una fuerza sobre una partícula en movimiento,</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = \mathbf F\cdot\mathbf v`)}</div>
      <p>medida en watts (1 W = 1 J/s). Una máquina se califica por la potencia que puede entregar, no por el trabajo: el mismo levantamiento hecho despacio requiere un motor más pequeño.</p>
      <p>Un polipasto levanta ${M.HOIST.m} kg a ${M.HOIST.v} m/s constantes. A rapidez constante la tensión del cable es igual al peso, así que la potencia entregada a la carga es</p>
      <div class="eq">${tex(String.raw`\begin{gathered} P_{\text{out}} = Tv = mgv \\ = (${M.HOIST.m})(${M.G})(${M.HOIST.v}) = ${n(M.P_OUT, 0)}\text{ W} \end{gathered}`)}</div>
      <p>Ninguna máquina entrega todo lo que recibe; la fricción y las pérdidas eléctricas convierten una parte en calor. La <b>eficiencia</b> es ${tex.inline(String.raw`\varepsilon = P_{\text{out}}/P_{\text{in}}`)}. Para un motor con ${g(M.HOIST.eff * 100)}% de eficiencia, ${tex.inline(String.raw`P_{\text{in}} = ${n(M.P_OUT, 0)}/${M.HOIST.eff} = ${n(M.P_IN / 1000, 2)}\text{ kW}`)}, y se pierden ${g((M.P_IN - M.P_OUT) / 1000, 2)} kW.</p>
      <p>La misma fórmula sirve para dimensionar el motor de un auto: a ${M.CAR.v} m/s contra ${M.CAR.F} N de resistencia del aire y de rodamiento, mantener la marcha requiere ${tex.inline(String.raw`Fv = ${n(M.P_CAR / 1000, 0)}\text{ kW}`)} en las ruedas, unos 20 caballos de fuerza. Como la resistencia del aire crece como <i>v</i>², la potencia para mantener la marcha crece como <i>v</i>³.</p>`,
    cam: cam('hoist', 19.5, { az: 3, dx: -0.6 }), lit: 'hBars', look: {}, scene: 'hoist',
    fig: "Potencia de entrada, potencia de salida",
  },
  {
    kicker: '3.4', title: "Fuerzas conservativas", sub: "trabajo que depende solo de los extremos",
    body: `
      <p class="lede">El trabajo de la gravedad entre dos puntos es −<i>W</i>Δ<i>y</i> sea cual sea la trayectoria; también el de un resorte, −½<i>k</i>(<i>s</i>₂² − <i>s</i>₁²). Fuerzas como estas son <b>conservativas</b>, y cada una tiene una <b>energía potencial</b> <i>V</i>, de modo que su trabajo es ${tex.inline(String.raw`U_{1\to2} = V_1 - V_2`)}:</p>
      <div class="eq">${tex(String.raw`V_g = Wy \qquad V_e = \tfrac12 ks^2`)}</div>
      <p>La fuerza es la pendiente del potencial, apuntando cuesta abajo: ${tex.inline(String.raw`\mathbf F = -\nabla V`)}. La fricción y la resistencia del aire no son conservativas: su trabajo depende de cuánto recorre el cuerpo, y siempre le quita energía.</p>
      <p>Dos pistas sin fricción unen A, a ${M.DROP.h} m de altura, con B, a ${M.DROP.w} m de distancia horizontal en el punto bajo. La gravedad realiza el mismo trabajo en ambas, así que una bola llega a B con la misma rapidez por cualquiera:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_B = \sqrt{2gh} \\ = \sqrt{2(${M.G})(${M.DROP.h})} = ${n(M.V_DROP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>Pero no al mismo tiempo. La pista recta tarda ${g(M.LINE.T, 2)} s; la curva, que baja de forma empinada primero y gana rapidez pronto, tarda ${g(M.CYC.T, 2)} s. Su forma es una cicloide, la trayectoria más rápida entre dos puntos (la braquistócrona). La energía da la rapidez; solo las ecuaciones de movimiento dan el tiempo.</p>`,
    cam: cam('paths', 16.5, { az: -4 }), lit: 'cSpeed', look: {}, scene: 'paths',
    fig: "Misma caída, misma rapidez, distintos tiempos",
  },
  {
    kicker: '3.5', title: "Conservación de la energía", sub: "T₁ + V₁ = T₂ + V₂",
    body: `
      <p class="lede">Cuando toda fuerza que realiza trabajo es conservativa, su trabajo puede pasarse al otro lado como energía potencial, y lo que queda es una ley de conservación:</p>
      <div class="eq">${tex(String.raw`T_1 + V_1 = T_2 + V_2`)}</div>
      <p>Un resorte lanzador, <i>k</i> = ${M.LAU.k} N/m, se comprime ${M.LAU.x} m contra un bloque de ${M.LAU.m} kg y se suelta sobre una pista lisa que se curva hacia arriba. Todo comienza como energía del resorte:</p>
      <div class="eq">${tex(String.raw`V_e = \tfrac12(${M.LAU.k})(${M.LAU.x})^2 = ${n(M.LAU_E, 1)}\text{ J}`)}</div>
      <p>Sale del resorte a ${tex.inline(String.raw`\sqrt{2(${n(M.LAU_E)})/${M.LAU.m}} = ${n(M.LAU_V0, 2)}\text{ m/s}`)}. A ${M.LAU_Y} m de altura en la pista, ${g(M.LAU.m * M.G * M.LAU_Y, 2)} J son gravitatorios, así que</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \tfrac12(${M.LAU.m})v^2 = ${n(M.LAU_E)} - ${n(M.LAU.m * M.G * M.LAU_Y, 3)} \\ \Rightarrow\ v = ${n(M.LAU_VY, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>Sube hasta que todos los ${g(M.LAU_E)} J son gravitatorios, en ${tex.inline(String.raw`h = ${n(M.LAU_E)}/(${M.LAU.m} \cdot ${M.G}) = ${n(M.LAU_H, 2)}\text{ m}`)}, y luego se desliza de regreso y comprime el resorte hasta donde empezó. La forma de la pista cambia cuánto dura el recorrido, pero no qué tan alto llega el bloque.</p>
      <p>Con fricción, escríbelo como ${tex.inline(String.raw`T_1 + V_1 + U_{\text{nc}} = T_2 + V_2`)}, donde el trabajo no conservativo <i>U</i><sub>nc</sub> es negativo: la energía que se convierte en calor.</p>`,
    cam: cam('launch', 21, { az: 3, dx: 0.8 }), lit: 'lBars', look: {}, scene: 'launch',
    fig: "Resorte, gravedad, movimiento: un solo total",
  },
  {
    kicker: '3.6', title: "Energía y fuerzas juntas: el rizo", sub: "a qué altura comenzar",
    body: `
      <p class="lede">La energía da la rapidez en cada punto; la ecuación en la dirección normal da entonces la fuerza que debe suministrar la pista. Juntas responden una pregunta clásica: ¿desde qué altura debe partir una bola para dar la vuelta a un rizo?</p>
      <p>En la parte superior de un rizo de radio <i>R</i>, la pista empuja hacia abajo con <i>N</i> y la gravedad jala hacia abajo con <i>mg</i>; juntas deben suministrar <i>mv</i>²/<i>R</i>. La pista solo puede empujar, así que <i>N</i> ≥ 0, y lo más lento que puede ir la bola es</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg = \frac{mv_{\text{top}}^2}{R} \\ \Rightarrow\ v_{\text{top}} = \sqrt{gR} = ${n(M.V_TOP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>para <i>R</i> = ${M.LOOP.R} m. La energía desde la liberación (reposo, altura <i>h</i>) hasta la cima (altura 2<i>R</i>):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mgh = mg(2R) + \tfrac12 m(gR) \\ \Rightarrow\ h = 2.5R = ${n(M.H_MIN)}\text{ m} \end{gathered}`)}</div>
      <p>Si parte más abajo, la bola se separa de la pista antes de llegar a la cima. En el punto más bajo va a ${g(M.V_BOT, 2)} m/s, y la pista debe empujar hacia arriba con</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N = mg + \frac{mv^2}{R} \\ = mg + 5mg = 6mg \end{gathered}`)}</div>
      <p>seis veces el peso de la bola, para cualquier rizo y cualquier bola. (Una bola real también rueda, y parte de su energía se va al giro; el capítulo 6 lo incorpora de nuevo.)</p>`,
    cam: cam('loop', 22, { az: -2, dx: -0.4 }), lit: 'pNormal', look: {}, scene: 'loop',
    fig: "Justo al dar la vuelta al rizo",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pen = s => M.penTh(P('open', s));
export const PLATES = {
  oPend: { text: `Una lenteja de ${M.PEN.m} kg en un hilo de ${M.PEN.L} m, que oscila desde ${M.PEN.deg}°.`, facts: s => [['angle', `${g(pen(s) * 180 / Math.PI, 1)}°`], ['height', `${g(M.PEN.L * (1 - Math.cos(pen(s))), 2)} m`]] },
  oVel: { text: "La velocidad de la lenteja, a lo largo de su arco.", facts: s => [['v', `${g(Math.sqrt(2 * Math.max(M.penT(pen(s)), 0) / M.PEN.m), 2)} m/s`]] },
  oBars: { text: "Energía cinética T, energía potencial V (cero en el punto más bajo) y su suma.", facts: s => [['T', `${g(M.penT(pen(s)), 2)} J`], ['V', `${g(M.penV(pen(s)), 2)} J`], ["T + V", `${g(M.PEN_E, 2)} J`]] },
  wSpring: { text: `Un resorte de rigidez ${M.SPR.k} N/m. Su fuerza es ks, de regreso hacia su longitud libre.`, facts: s => [['s', `${g(M.sprS(P('work', s)), 3)} m`], ['F', `${g(M.SPR.k * M.sprS(P('work', s)), 1)} N`]] },
  wBlock: { text: "El bloque, jalado hacia afuera y dejado regresar sobre un piso liso.", facts: () => [] },
  wLine: { text: "Fuerza contra elongación: F = ks.", facts: () => [['slope', `${M.SPR.k} N/m`]] },
  wArea: { text: "El área bajo la recta desde s₁ hasta la elongación actual: el trabajo realizado contra el resorte hasta ahora.", facts: s => { const sv = Math.max(M.sprS(P('work', s)), M.SPR.s1); return [['area', `${g(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2), 2)} J`]]; } },
  rCrate: { text: "La caja, su peso, la fuerza normal (sin trabajo) y la fricción.", facts: s => [['s', `${g(M.rampS(P('ramp', s)), 2)} m`]] },
  rBars: { text: "Trabajo del peso (+), trabajo de la fricción (−, dibujado por su magnitud) y la energía cinética que dejan.", facts: s => { const sd = M.rampS(P('ramp', s)), uw = M.U_W * sd / M.RAMP.d, uf = M.U_F * sd / M.RAMP.d; return [['U_W', `${g(uw, 1)} J`], ['U_f', `${g(uf, 1)} J`], ['T', `${g(uw + uf, 1)} J`]]; } },
  hMotor: { text: "El motor hace girar un tambor que enrolla el cable.", facts: () => [['P_in', `${g(M.P_IN / 1000, 2)} kW`], ['ε', `${M.HOIST.eff}`]] },
  hCrate: { text: `${M.HOIST.m} kg que sube a rapidez constante: la tensión es igual al peso.`, facts: () => [['T', `${g(M.HOIST.m * M.G, 0)} N`], ['v', `${M.HOIST.v} m/s`]] },
  hBars: { text: "Potencia de entrada, potencia a la carga, y la diferencia perdida como calor.", facts: () => [['P_out', `${g(M.P_OUT / 1000, 2)} kW`], ['lost', `${g((M.P_IN - M.P_OUT) / 1000, 3)} kW`]] },
  cLine: { text: "Una pista recta sin fricción de A a B.", facts: () => [['time', `${g(M.LINE.T, 3)} s`]] },
  cCurve: { text: "Una cicloide de A a B: empinada al principio, así que gana rapidez antes.", facts: () => [['time', `${g(M.CYC.T, 3)} s`]] },
  cSpeed: { text: `Una caída de ${M.DROP.h} m da √(2gh) abajo en cualquier pista sin fricción.`, facts: () => [['v_B', `${g(M.V_DROP, 2)} m/s`]] },
  lTrack: { text: "Una pista lisa: plana y luego curvándose hacia arriba como y = (x − 2.5)²/2.5.", facts: () => [["llega a la cima", `${g(M.LAU_H, 2)} m`]] },
  lSpring: { text: `Un resorte de ${M.LAU.k} N/m, comprimido ${M.LAU.x} m.`, facts: () => [['stored', `${g(M.LAU_E)} J`]] },
  lBlock: { text: `El bloque de ${M.LAU.m} kg.`, facts: s => { const [x, y] = M.lauPos(P('launch', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.lauV([x, y]), 2)} m/s`]]; } },
  lBars: { text: "Energía del resorte, energía gravitatoria y energía cinética. Siempre suman los mismos 40 J.", facts: s => { const [x, y] = M.lauPos(P('launch', s)), Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y; return [['V_e', `${g(Ve, 1)} J`], ['V_g', `${g(Vg, 1)} J`], ['T', `${g(Math.max(M.LAU_E - Ve - Vg, 0), 1)} J`]]; } },
  pTrack: { text: `Una rampa que entra a un rizo de radio ${M.LOOP.R} m.`, facts: () => [["altura inicial mínima", `${M.H_MIN} m`]] },
  pBall: { text: "Una bola soltada desde el reposo exactamente a 2.5R.", facts: s => { const [, y] = M.loopPos(P('loop', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.loopV([0, y]), 2)} m/s`]]; } },
  pNormal: { text: "En el rizo: el empuje de la pista y el peso. En la cima el empuje es cero; en el punto más bajo es 6mg.", facts: () => [["v en la cima", `${g(M.V_TOP, 2)} m/s`], ["N en el punto más bajo", `${g(M.N_BOT, 1)} N (para 1 kg)`]] },
  pBars: { text: "Energía gravitatoria y cinética a lo largo del recorrido.", facts: () => [['total', `${g(M.LOOP.m * M.G * M.H_MIN, 2)} J`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/workenergy.mjs
