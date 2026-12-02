// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { CAP, IND, RC, RL, ST, SQ } = M;
const [PA, PB] = M.PAIR;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Circuitos de primer orden", sub: "capacitores, inductores y la exponencial",
    body: `
      <p class="lede">Los resistores responden al instante: si cambias el voltaje, la corriente cambia de inmediato. Los capacitores y los inductores no. Un capacitor almacena energía en un campo eléctrico y un inductor en un campo magnético, y la energía almacenada no puede cambiar en tiempo cero. Por eso, cuando se cierra un interruptor, un circuito que contiene uno de ellos tarda en estabilizarse, y la forma en que lo hace es siempre la misma curva: una exponencial.</p>
      <p>La figura cierra un interruptor que conecta ${ST.Vs} V, a través de ${ST.R / 1e3} kΩ, con un capacitor de ${ST.C * 1e6} µF que tiene ${ST.V0} V. El voltaje del capacitor sube hacia ${ST.Vs} V, rápido al principio y luego cada vez más despacio, y queda a menos del 5% del valor final después de ${g(3 * M.TAU_ST)} ms.</p>
      <p>Un circuito con un solo capacitor o un solo inductor (después de combinar los que se puedan combinar) se describe con una ecuación diferencial de primer orden: es un <b>circuito de primer orden</b>. El capítulo trata:</p>
      <ul class="rules">
        <li>el <b>capacitor</b> y el <b>inductor</b>, y sus combinaciones en serie y en paralelo;</li>
        <li>la <b>respuesta natural</b> de los circuitos RC y RL, y la <b>constante de tiempo</b>;</li>
        <li>la <b>respuesta al escalón</b>, y un atajo que resuelve cualquier circuito de primer orden;</li>
        <li>un capacitor alimentado con una <b>onda cuadrada</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "Un capacitor que se carga a través de un resistor",
  },
  {
    kicker: '6.1', title: "El capacitor", sub: "i = C dv/dt",
    body: `
      <p class="lede">Un capacitor son dos conductores separados por un aislante. Un voltaje <i>v</i> entre ellos pone una carga +<i>q</i> en una placa y −<i>q</i> en la otra, en proporción: <i>q</i> = <i>Cv</i>. La constante <i>C</i> es la <b>capacitancia</b>, en faradios (F); los valores prácticos van de picofaradios a milifaradios.</p>
      <p>La corriente es la rapidez con que llega la carga, así que al derivar <i>q</i> = <i>Cv</i>:</p>
      <div class="eq">${tex(String.raw`i = C\,\frac{dv}{dt}`)}</div>
      <p>En la figura, una fuente aplica a ${CAP.C * 1e6} µF un voltaje que sube en rampa de 0 a ${CAP.Vp} V en ${CAP.T / 2} ms y luego baja. En la subida, <i>dv</i>/<i>dt</i> = ${CAP.Vp} V / ${CAP.T / 2} ms = ${g(CAP.Vp / (CAP.T / 2 / 1000))} V/s, así que <i>i</i> = ${tex.inline(String.raw`10^{-6}`)} × ${g(CAP.Vp / (CAP.T / 2 / 1000))} = ${g(M.CAP_I)} mA; en la bajada es −${g(M.CAP_I)} mA. La corriente depende de qué tan rápido <i>cambia</i> el voltaje, no del voltaje mismo.</p>
      <p>Tres consecuencias:</p>
      <ul class="rules">
        <li>Un voltaje constante significa que no hay corriente: <b>en CD estable, un capacitor es un circuito abierto</b>.</li>
        <li>Un salto repentino de voltaje exigiría una corriente infinita, así que <b>el voltaje de un capacitor no puede cambiar instantáneamente</b>.</li>
        <li>La energía almacenada es ${tex.inline(String.raw`w = \tfrac12 Cv^2`)}: ${g(M.CAP_W)} µJ a ${CAP.Vp} V. Un capacitor ideal almacena energía y la devuelve; nunca disipa nada.</li>
      </ul>`,
    cam: cam('capacitor', 25, { az: 6, dx: -0.2 }), lit: 'caWaves', look: {}, scene: 'capacitor',
    fig: "Un capacitor alimentado con una rampa",
  },
  {
    kicker: '6.2', title: "El inductor", sub: "v = L di/dt",
    body: `
      <p class="lede">Un inductor es una bobina de alambre. La corriente que pasa por él crea un campo magnético, y un campo que cambia induce un voltaje en la bobina (ley de Faraday) que se opone al cambio:</p>
      <div class="eq">${tex(String.raw`v = L\,\frac{di}{dt}`)}</div>
      <p>La constante <i>L</i> es la <b>inductancia</b>, en henrys (H); los valores prácticos van de nanohenrys a henrys. Todo en el inductor es el reflejo del capacitor, con el voltaje y la corriente intercambiados.</p>
      <p>En la figura, una fuente hace pasar por ${IND.L * 1e3} mH una corriente que sube en rampa de 0 a ${IND.Ip} A en ${IND.T / 2} ms y luego baja. En la subida, <i>v</i> = ${IND.L} H × (${IND.Ip} A / ${IND.T / 2} ms) = ${g(M.IND_V)} V; en la bajada, −${g(M.IND_V)} V.</p>
      <ul class="rules">
        <li>Una corriente constante significa que no hay voltaje: <b>en CD estable, un inductor es un cortocircuito</b>.</li>
        <li><b>La corriente de un inductor no puede cambiar instantáneamente</b>; eso exigiría un voltaje infinito. Si se interrumpe de golpe el circuito de un inductor, el voltaje se dispara hasta que algo salta en forma de arco: la chispa de la bobina de encendido de un auto y la razón por la que los relevadores llevan un diodo en paralelo con su bobina.</li>
        <li>La energía almacenada es ${tex.inline(String.raw`w = \tfrac12 Li^2`)}: ${g(M.IND_W)} mJ a ${IND.Ip} A.</li>
      </ul>
      ${rows(['', 'capacitor', 'inductor'], [['law', "<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>", "<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>"], ['energy', "½<i>Cv</i>²", "½<i>Li</i>²"], ["en CD estable", "circuito abierto", "cortocircuito"], ["no puede saltar", 'voltage', 'current']])}`,
    cam: cam('inductor', 25, { az: -6, dx: -0.2 }), lit: 'inWaves', look: {}, scene: 'inductor',
    fig: "Un inductor alimentado con una rampa",
  },
  {
    kicker: '6.3', title: "Serie y paralelo", sub: "las reglas se invierten en los capacitores",
    body: `
      <p class="lede">Los capacitores en <b>paralelo</b> comparten un mismo voltaje, así que sus cargas se suman: <i>q</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)<i>v</i>. Las capacitancias en paralelo se suman como las resistencias en serie:</p>
      <div class="eq">${tex(String.raw`C_{eq} = C_1 + C_2 = ${PA} + ${PB} = ${M.SUMP}\ \mu\text{F}`)}</div>
      <p>Los capacitores en <b>serie</b> llevan la misma corriente, así que almacenan la misma carga, y sus voltajes se suman: <i>v</i> = <i>q</i>/<i>C</i><sub>1</sub> + <i>q</i>/<i>C</i><sub>2</sub>. Los recíprocos se suman, como en las resistencias en paralelo:</p>
      <div class="eq">${tex(String.raw`\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2}, \qquad C_{eq} = \frac{${PA}\times${PB}}{${PA}+${PB}} = ${g(M.RECIP)}\ \mu\text{F}`)}</div>
      <p>Dos capacitores en serie siempre dan menos que el menor de ellos. Los inductores se combinan como los resistores, porque <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> es proporcional a <i>L</i> igual que <i>v</i> = <i>Ri</i> es proporcional a <i>R</i>:</p>
      ${rows(['', 'series', 'parallel'], [["resistores, inductores", 'add', "los recíprocos se suman"], ['capacitors', "los recíprocos se suman", 'add'], [`${PA} y ${PB} µF`, `${g(M.RECIP)} µF`, `${M.SUMP} µF`], [`${PA} y ${PB} mH`, `${M.SUMP} mH`, `${g(M.RECIP)} mH`]])}
      <p>Con todos los capacitores (o inductores) combinados en uno solo, un circuito con resistores, fuentes y ese único elemento es de primer orden.</p>`,
    cam: cam('combine', 21, { az: 4 }), lit: 'coSeries', look: {}, scene: 'combine',
    fig: "Capacitores en paralelo y en serie",
  },
  {
    kicker: '6.4', title: "La respuesta natural RC", sub: "v = V₀e^(−t/τ)",
    body: `
      <p class="lede">Un capacitor cargado a ${RC.V0} V se conecta en <i>t</i> = 0 a un resistor. Sin fuente, el circuito funciona con su energía almacenada; la forma en que lo hace es su <b>respuesta natural</b>.</p>
      <p>LCK en el nodo superior: la corriente del capacitor más la corriente del resistor es cero.</p>
      <div class="eq">${tex(String.raw`C\frac{dv}{dt} + \frac{v}{R} = 0 \quad\Rightarrow\quad v(t) = V_0\,e^{-t/\tau}, \qquad \tau = RC`)}</div>
      <p>La <b>constante de tiempo</b> aquí es τ = ${RC.R / 1e3} kΩ × ${RC.C * 1e6} µF = ${g(M.TAU_RC)} ms. Tiene un significado claro: después de cada τ el voltaje se multiplica por 1/<i>e</i> ≈ 0.368. La pendiente inicial, si continuara, llegaría a cero justo después de un τ (azul).</p>
      ${rows(["<i>t</i>", 'τ', '2τ', '3τ', '4τ', '5τ'], [["<i>v</i>/<i>V</i><sub>0</sub>", ...M.FRACS.map(x => g(x, 4))], ["<i>v</i> (V)", ...M.FRACS.map(x => g(RC.V0 * x, 2))]])}
      <p>La exponencial nunca llega a cero, pero después de 5τ (${g(M.T4)} ms) es menor que el 1% del valor inicial, y los ingenieros dan el transitorio por terminado.</p>
      <p>La corriente es <i>v</i>/<i>R</i>: ${g(M.iRC(0))} mA al principio, y decae con el mismo τ. Los ${g(M.W_RC)} mJ que tenía el capacitor (½<i>CV</i><sub>0</sub>²) terminan como calor en el resistor. Una <i>R</i> o una <i>C</i> mayor significa un decaimiento más lento.</p>`,
    cam: cam('rcnat', 25, { az: 6, dx: -0.2 }), lit: 'rnTau', look: {}, scene: 'rcnat',
    fig: "Un capacitor que se descarga a través de un resistor",
  },
  {
    kicker: '6.5', title: "La respuesta natural RL", sub: "i = I₀e^(−t/τ), τ = L/R",
    body: `
      <p class="lede">A un inductor que lleva ${RL.I0} A se le deja en <i>t</i> = 0 que impulse su corriente a través de un resistor de ${RL.R} Ω. Su corriente no puede saltar, así que empieza en ${RL.I0} A y se extingue.</p>
      <p>LVK en el lazo: el voltaje del inductor más el del resistor es cero.</p>
      <div class="eq">${tex(String.raw`L\frac{di}{dt} + Ri = 0 \quad\Rightarrow\quad i(t) = I_0\,e^{-t/\tau}, \qquad \tau = \frac{L}{R}`)}</div>
      <p>Aquí τ = ${RL.L * 1e3} mH / ${RL.R} Ω = ${g(M.TAU_RL)} ms. Fíjate en la diferencia con el RC: una resistencia <b>mayor</b> hace que el decaimiento RL sea <b>más rápido</b>, porque drena la energía del inductor con más rapidez para la misma corriente.</p>
      <p>El voltaje del resistor, <i>Ri</i>, empieza en ${g(RL.R * RL.I0)} V. El voltaje del inductor es su negativo: el inductor actúa como una fuente y empuja su corriente mientras su campo se colapsa. Los ${g(M.W_RL)} mJ almacenados (½<i>LI</i><sub>0</sub>²) se disipan todos en el resistor.</p>
      <p>Toda respuesta natural de un circuito de primer orden tiene la misma forma, ${tex.inline(String.raw`x(t) = x(0)\,e^{-t/\tau}`)}, con τ = <i>RC</i> o <i>L</i>/<i>R</i>, donde <i>R</i> es la resistencia de Thévenin que ven el capacitor o el inductor.</p>`,
    cam: cam('rlnat', 25, { az: -6, dx: -0.2 }), lit: 'lnCurve', look: {}, scene: 'rlnat',
    fig: "La corriente de un inductor decayendo a través de un resistor",
  },
  {
    kicker: '6.6', title: "La respuesta al escalón", sub: "inicio, final y τ",
    body: `
      <p class="lede">En <i>t</i> = 0 un interruptor conecta una fuente de ${ST.Vs} V, a través de ${ST.R / 1e3} kΩ, con un capacitor de ${ST.C * 1e6} µF que ya tiene ${ST.V0} V. Aplicar de golpe una fuente de CD es un <b>escalón</b>, y el resultado es la <b>respuesta al escalón</b>.</p>
      <p>Todo circuito de primer orden con fuentes de CD tiene la misma solución. Encuentra tres números:</p>
      <ol class="rules">
        <li><b>El inicio</b>, <i>v</i>(0). El voltaje del capacitor no puede saltar: <i>v</i>(0) = ${ST.V0} V.</li>
        <li><b>El final</b>, <i>v</i>(∞). Mucho después, el capacitor es un circuito abierto, no fluye corriente y <i>v</i>(∞) = ${ST.Vs} V.</li>
        <li><b>La constante de tiempo</b>, con las fuentes apagadas: τ = <i>RC</i> = ${g(M.TAU_ST)} ms.</li>
      </ol>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + \big[v(0) - v(\infty)\big]\,e^{-t/\tau} = ${ST.Vs} - ${ST.Vs - ST.V0}\,e^{-t/${g(M.TAU_ST)}\,\text{ms}}\ \text{V}`)}</div>
      <p>La respuesta pasa del inicio al final y recorre el 63.2% de la diferencia en cada τ. La corriente es (${ST.Vs} − <i>v</i>)/<i>R</i>: ${g(M.iST(0))} mA al principio, y decae hasta cero.</p>
      <p>¿Cuándo llega <i>v</i> a 6 V? Resuelve ${ST.Vs} − ${ST.Vs - ST.V0}e<sup>−<i>t</i>/τ</sup> = 6: e<sup>−<i>t</i>/τ</sup> = ½, así que <i>t</i> = τ ln 2 = ${g(M.T_HALF, 1)} ms.</p>
      <p>La misma receta sirve para la corriente de un inductor (su valor inicial no puede saltar; al final es un cortocircuito) y para cualquier voltaje o corriente del circuito, ya que todos comparten el mismo τ.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'stCurve', look: {}, scene: 'step',
    fig: "La respuesta al escalón de un circuito RC",
  },
  {
    kicker: '6.7', title: "Una onda cuadrada en un RC", sub: "escalón tras escalón",
    body: `
      <p class="lede">Una onda cuadrada es una sucesión de escalones: ${SQ.V} V durante un rato, luego 0 V, luego ${SQ.V} V otra vez. Aplícala a un circuito RC y cada mitad es una respuesta al escalón que empieza donde terminó la anterior.</p>
      <p>Aquí cada mitad dura ${SQ.half}τ. Eso no basta para terminar (después de 2τ solo se ha recorrido el ${g((1 - Math.exp(-2)) * 100, 1)}% de la diferencia), así que el capacitor nunca llega a 0 V ni a ${SQ.V} V. Tras los primeros ciclos se estabiliza en una oscilación constante entre un valor bajo <i>V<sub>L</sub></i> y uno alto <i>V<sub>H</sub></i>. Cada mitad debe llevar de uno al otro:</p>
      <div class="eq">${tex(String.raw`V_H = ${SQ.V} + (V_L - ${SQ.V})\,e^{-2}, \qquad V_L = V_H\,e^{-2}`)}</div>
      <div class="eq">${tex(String.raw`V_H = \frac{${SQ.V}}{1 + e^{-2}} = ${f(M.SQ_HI)}\ \text{V}, \qquad V_L = ${f(M.SQ_LO)}\ \text{V}`)}</div>
      <p>Compara el medio periodo con τ para leer la forma:</p>
      <ul class="rules">
        <li><b>Mitades mucho más largas que τ:</b> el capacitor llega a cada nivel; la salida es una onda cuadrada con las esquinas redondeadas.</li>
        <li><b>Mitades mucho más cortas que τ:</b> el capacitor apenas se mueve antes de que la entrada se invierta; la salida es un pequeño triángulo alrededor del promedio de la entrada, ${SQ.V / 2} V. El circuito ha suavizado la entrada: un <b>filtro pasa bajas</b>, tema del capítulo 9.</li>
      </ul>
      <p>La misma idea, una constante de tiempo frente al ritmo de la entrada, rige un interruptor con antirrebote, la carga del flash de una cámara y los flancos de toda señal digital en una tarjeta de circuitos.</p>`,
    cam: cam('square', 25, { az: -6, dx: -0.2 }), lit: 'sqOut', look: {}, scene: 'square',
    fig: "Un circuito RC alimentado con una onda cuadrada",
  },
];

const r = (x, n = 2) => f(x, n);
const tRC = c => M.cursor(c, 50), tRL = c => M.cursor(c, 25), tST = c => M.cursor(c, 500);
export const PLATES = {
  opCircuit: { text: "Una fuente, un interruptor, un resistor y un capacitor en un solo lazo.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  opCurve: { text: "El voltaje del capacitor después de cerrar el interruptor: una aproximación exponencial al voltaje de la fuente.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v_C', `${r(M.vST(t))} V`]]; } },
  caCircuit: { text: "Una fuente de voltaje que alimenta un capacitor. Puntos rojos: la carga que entra y sale de las placas.", facts: () => [['C', `${CAP.C * 1e6} µF`]] },
  caWaves: { text: "Azul: el voltaje, un triángulo. Rojo: la corriente, una onda cuadrada. i sigue la pendiente de v.", facts: s => { const t = M.scroll1(s.c); return [['v', `${r(M.triV(t))} V`], ['i', `${r(M.capI(t))} mA`]]; } },
  inCircuit: { text: "Una fuente de corriente que alimenta un inductor.", facts: () => [['L', `${IND.L * 1e3} mH`]] },
  inWaves: { text: "Azul: la corriente, un triángulo. Rojo: el voltaje, una onda cuadrada. v sigue la pendiente de i.", facts: s => { const t = M.scroll2(s.c); return [['i', `${r(M.triI(t))} A`], ['v', `${r(M.indV(t))} V`]]; } },
  coParallel: { text: "Capacitores en paralelo: las capacitancias se suman.", facts: () => [['C_eq', `${M.SUMP} µF`]] },
  coSeries: { text: "Capacitores en serie: los recíprocos se suman.", facts: () => [['C_eq', `${g(M.RECIP)} µF`]] },
  rnCircuit: { text: "Un capacitor cargado conectado a un resistor. Los puntos se frenan al extinguirse la corriente.", facts: () => [['V₀', `${RC.V0} V`], ["τ = RC", `${g(M.TAU_RC)} ms`]] },
  rnCurve: { text: "El voltaje del capacitor decayendo.", facts: s => { const t = tRC(s.c); return [['t', `${r(t, 1)} ms`], ['v', `${r(M.vRC(t))} V`], ['i', `${r(M.iRC(t))} mA`]]; } },
  rnTau: { text: "Una constante de tiempo: el voltaje cae a 1/e de su valor inicial, donde la pendiente inicial habría llegado a cero.", facts: () => [['τ', `${g(M.TAU_RC)} ms`], ['v(τ)', `${r(M.vRC(M.TAU_RC))} V`]] },
  lnCircuit: { text: "La corriente de un inductor forzada a través de un resistor.", facts: () => [['I₀', `${RL.I0} A`], ["τ = L/R", `${g(M.TAU_RL)} ms`]] },
  lnCurve: { text: "La corriente del inductor decayendo.", facts: s => { const t = tRL(s.c); return [['t', `${r(t, 1)} ms`], ['i', `${r(M.iRL(t))} A`], ['v_L', `${r(M.vRL(t), 1)} V`]]; } },
  stCircuit: { text: "Una fuente de CD conectada a un circuito RC.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  stEnds: { text: "El inicio (el voltaje del capacitor justo antes) y el final (el capacitor como circuito abierto).", facts: () => [['v(0)', `${ST.V0} V`], ['v(∞)', `${ST.Vs} V`]] },
  stCurve: { text: "La respuesta al escalón: del inicio al final, el 63% de la diferencia restante en cada τ.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v', `${r(M.vST(t))} V`], ['i', `${r(M.iST(t))} mA`]]; } },
  sqCircuit: { text: "Un circuito RC excitado con una onda cuadrada.", facts: () => [["medio periodo", `${SQ.half}τ`]] },
  sqIn: { text: "La entrada: 10 V y 0 V alternados.", facts: s => [['v_in', `${M.sqIn(M.scroll7(s.c) + 1e-9)} V`]] },
  sqOut: { text: "El voltaje del capacitor: arcos exponenciales entre dos niveles en los que se estabiliza.", facts: () => [['V_H', `${r(M.SQ_HI)} V`], ['V_L', `${r(M.SQ_LO)} V`]] },
};
