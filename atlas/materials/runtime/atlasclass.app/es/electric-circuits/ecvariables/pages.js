// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' + -e : e}</sup>`; };

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Variables y elementos de un circuito", sub: "carga, corriente, voltaje, potencia y los elementos que los usan",
    body: `
      <p class="lede">Un circuito es una trayectoria cerrada para la carga. Una fuente la empuja a lo largo de ella; los demás elementos aprovechan la energía que la carga transporta. El análisis de circuitos pide dos números en cada elemento: el <b>voltaje</b> entre sus terminales y la <b>corriente</b> que lo atraviesa.</p>
      <p>La figura es el circuito más pequeño que existe: una fuente de ${M.OPEN.V} V y un resistor de ${M.OPEN.R} Ω. La fuente mantiene su terminal superior ${M.OPEN.V} V por encima de la inferior. El resistor deja pasar ${M.OPEN.V} V ÷ ${M.OPEN.R} Ω = <b>${M.OPEN_I} A</b>, y convierte ${M.OPEN.V} V × ${M.OPEN_I} A = <b>${M.OPEN_P} W</b> en calor.</p>
      <p>Este capítulo establece el lenguaje del resto del curso:</p>
      <ul class="rules">
        <li><b>carga y corriente</b>, y en qué sentido se cuenta la corriente;</li>
        <li><b>voltaje y potencia</b>, y la convención de signos que dice si un elemento absorbe o entrega potencia;</li>
        <li><b>energía</b>, la integral de la potencia;</li>
        <li><b>fuentes ideales</b>, independientes y dependientes;</li>
        <li><b>resistores</b> y la ley de Ohm;</li>
        <li><b>balance de potencias</b>: en cualquier circuito las potencias suman cero.</li>
      </ul>
      <p>El curso es el primero de circuitos de una carrera de ingeniería eléctrica o en computación (suele llamarse Análisis de Circuitos o Circuitos Eléctricos I), que normalmente se toma junto con cálculo y ecuaciones diferenciales.</p>`,
    cam: cam('open', 13.5, { az: -8, el: 4 }), lit: 'opFlow', look: {}, scene: 'open',
    fig: "Una fuente, un resistor y una corriente",
  },
  {
    kicker: '1.1', title: "Carga y corriente", sub: "la corriente es la rapidez con que fluye la carga",
    body: `
      <p class="lede">La <b>carga</b> eléctrica <i>q</i> se mide en coulombs (C). Un electrón lleva −<i>e</i>, donde <i>e</i> = ${M.E_CHARGE.toExponential(9).replace('e-19', '')} × 10<sup>−19</sup> C exactamente.</p>
      <p>La <b>corriente</b> es la rapidez con que la carga pasa por un punto, en amperes (A): 1 A = 1 C/s.</p>
      <div class="eq">${tex(String.raw`i = \frac{dq}{dt} \qquad q(t) = \int_{t_0}^{t} i\,d\tau + q(t_0)`)}</div>
      <p>Un ampere son 1/<i>e</i> ≈ ${sci(M.PER_AMP)} electrones por segundo. El alambre de la izquierda lleva ${M.WIRE_I} A, así que unos ${sci(M.WIRE_N)} electrones cruzan la rebanada roja cada segundo.</p>
      <p>En un metal las cargas que se mueven son electrones, que van a la deriva de − a +. Por convención, sin embargo, la corriente se cuenta como el flujo de carga <b>positiva</b>, en sentido contrario. Cada flecha marcada <i>i</i> en este curso es un <b>sentido de referencia</b>: si la corriente realmente fluye al revés, <i>i</i> sale negativa.</p>
      <p>En la gráfica, ${tex.inline(String.raw`q(t) = ${M.Q0}\,(1 - e^{-t/${M.TAU1}})`)} mC. Su pendiente es la corriente, ${tex.inline(String.raw`i(t) = ${M.Q0 / M.TAU1}\,e^{-t/${M.TAU1}}`)} mA. En <i>t</i> = ${M.T1} s, <i>q</i> = ${f(M.q1(M.T1))} mC e <i>i</i> = ${f(M.i1(M.T1))} mA: la carga sigue aumentando, pero cada vez más despacio.</p>`,
    cam: cam('current', 25, { az: 6, dx: -0.5 }), lit: 'cuTan', look: {}, scene: 'current',
    fig: "La carga a través de un alambre, y su rapidez",
  },
  {
    kicker: '1.2', title: "Voltaje y potencia", sub: "la convención pasiva de signos",
    body: `
      <p class="lede">El <b>voltaje</b> es la energía por unidad de carga que se gana o se pierde entre dos puntos, en volts (V): 1 V = 1 J/C. Siempre se mide <i>entre las terminales</i> de un elemento, de su terminal + a su terminal −.</p>
      <div class="eq">${tex(String.raw`v = \frac{dw}{dq} \qquad p = \frac{dw}{dt} = \frac{dw}{dq}\cdot\frac{dq}{dt} = v\,i`)}</div>
      <p>La <b>potencia</b> es la rapidez con que se usa la energía, en watts (W): 1 W = 1 J/s = 1 V·A. Que <i>vi</i> sea potencia absorbida o entregada depende de cómo se coloquen la flecha de referencia y el signo +, así que el curso fija una regla.</p>
      <p><b>La convención pasiva de signos.</b> Cuando la corriente de referencia entra por la terminal + del elemento, <i>p</i> = <i>vi</i> es la potencia que el elemento <b>absorbe</b>. Cuando entra por la terminal −, se usa <i>p</i> = −<i>vi</i>.</p>
      <ul class="rules">
        <li>Elemento A: la corriente entra por +, así que <i>p</i> = (${M.VA})(${M.IA}) = <b>+${M.PA} W</b>. Positiva: absorbe potencia, como un resistor o una batería que se carga.</li>
        <li>Elemento B: la corriente sale por +, así que <i>p</i> = −(${M.VA})(${M.IA}) = <b>${f(M.PB, 0)} W</b>. Una potencia absorbida negativa es potencia <b>entregada</b>: B actúa como fuente.</li>
      </ul>
      <p>El mismo elemento puede hacer cualquiera de las dos cosas. La batería de un teléfono absorbe potencia mientras se carga y la entrega mientras el teléfono funciona: solo cambia el sentido de la corriente.</p>`,
    cam: cam('power', 18, { az: -6 }), lit: 'pwB', look: {}, scene: 'power',
    fig: "Absorber y entregar",
  },
  {
    kicker: '1.3', title: "Energía", sub: "el área bajo la curva de potencia",
    body: `
      <p class="lede">La potencia es la rapidez de la energía; la energía es la potencia acumulada en el tiempo.</p>
      <div class="eq">${tex(String.raw`w = \int_{t_0}^{t} p\,d\tau`)}</div>
      <p>A la izquierda está la potencia que consume un calentador (hipotético): ${M.HI3} kW durante la primera hora y ${M.LO3} kW durante la segunda. El área roja bajo <i>p</i> es la energía usada; a la derecha, <i>w</i>(<i>t</i>) sube con pendiente <i>p</i>:</p>
      <div class="eq">${tex(String.raw`w = (${M.HI3}\ \text{kW})(1\ \text{h}) + (${M.LO3}\ \text{kW})(1\ \text{h}) = ${M.W3}\ \text{kWh}`)}</div>
      <p>Las compañías de electricidad cobran en <b>kilowatts-hora</b>: 1 kWh = (1000 J/s)(3600 s) = 3.6 MJ, así que el calentador usó ${g(M.MJ3, 1)} MJ. A un precio de $${M.PRICE3.toFixed(2)}/kWh (hipotético), eso son $${(M.W3 * M.PRICE3).toFixed(2)}.</p>
      <p>Cuando la potencia varía de forma continua, hay que integrar. Un elemento con <i>v</i> = ${M.V3B} V e <i>i</i> = ${M.I3B}<i>e</i><sup>−<i>t</i></sup> A absorbe ${tex.inline(String.raw`p = ${M.V3B * M.I3B}e^{-t}`)} W, y en todo el tiempo</p>
      <div class="eq">${tex(String.raw`w = \int_0^{\infty} ${M.W3B}e^{-t}\,dt = ${M.W3B}\ \text{J}`)}</div>`,
    cam: cam('energy', 22, { az: 6 }), lit: 'enArea', look: {}, scene: 'energy',
    fig: "La potencia y la energía que suma",
  },
  {
    kicker: '1.4', title: "Fuentes ideales", sub: "independientes y dependientes",
    body: `
      <p class="lede">Una <b>fuente ideal de voltaje</b> mantiene un voltaje fijo entre sus terminales sea cual sea la corriente que la atraviese. Una <b>fuente ideal de corriente</b> empuja una corriente fija sea cual sea el voltaje que eso requiera.</p>
      <p>En la gráfica, cada una es una recta en el plano <i>i</i>–<i>v</i>. La fuente de ${M.VS4} V (roja) es horizontal: <i>v</i> = ${M.VS4} V para cualquier <i>i</i>. La fuente de ${M.IS4} A (azul) es vertical. Al conectar un resistor de carga <i>R</i>, el circuito queda donde la recta de la fuente corta a la recta de carga <i>v</i> = <i>Ri</i>. Al cambiar <i>R</i>, el punto de la fuente de voltaje se desliza sobre su recta (la carga elige la corriente) y el de la fuente de corriente sube y baja por la suya (la carga elige el voltaje).</p>
      <p>Una fuente <b>dependiente</b> (controlada), dibujada como un rombo, queda determinada por un voltaje <i>v<sub>x</sub></i> o una corriente <i>i<sub>x</sub></i> de otra parte del circuito. Hay cuatro tipos:</p>
      <ul class="rules">
        <li>fuente de voltaje controlada por voltaje: <i>v</i> = <i>μv<sub>x</sub></i> (<i>μ</i> en V/V);</li>
        <li>fuente de voltaje controlada por corriente: <i>v</i> = <i>ri<sub>x</sub></i> (<i>r</i> en Ω);</li>
        <li>fuente de corriente controlada por voltaje: <i>i</i> = <i>gv<sub>x</sub></i> (<i>g</i> en siemens, S = A/V);</li>
        <li>fuente de corriente controlada por corriente: <i>i</i> = <i>βi<sub>x</sub></i> (<i>β</i> en A/A).</li>
      </ul>
      <p>Las fuentes dependientes modelan transistores y amplificadores. Un transistor bipolar, por ejemplo, se comporta casi como una fuente de corriente controlada por corriente con <i>β</i> de alrededor de ${M.DEP4.beta} hasta unos cientos.</p>
      <p>Nunca se permiten dos conexiones: fuentes ideales de voltaje de valores distintos en paralelo, y fuentes ideales de corriente de valores distintos en serie. Cada una se contradiría a sí misma.</p>`,
    cam: cam('sources', 24, { az: -6 }), lit: 'srcLoad', look: {}, scene: 'sources',
    fig: "Símbolos de fuentes y sus rectas",
  },
  {
    kicker: '1.5', title: "Resistencia y ley de Ohm", sub: "v = iR",
    body: `
      <p class="lede">Un <b>resistor</b> se opone a la corriente. En un resistor ideal (lineal), el voltaje es proporcional a la corriente, según la <b>ley de Ohm</b>:</p>
      <div class="eq">${tex(String.raw`v = iR \qquad i = Gv,\quad G = \frac{1}{R}`)}</div>
      <p><i>R</i> está en ohms (Ω = V/A); la <b>conductancia</b> <i>G</i> está en siemens (S). En la gráfica, cada resistor es una recta que pasa por el origen con pendiente <i>G</i>: la recta de ${M.RS5[0]} Ω es la más inclinada y la de ${M.RS5[2]} Ω la más plana. La corriente se invierte cuando se invierte el voltaje.</p>
      <p>Dos casos límite aparecen todo el tiempo: un <b>cortocircuito</b> (<i>R</i> = 0, así que <i>v</i> = 0 para cualquier corriente) y un <b>circuito abierto</b> (<i>R</i> = ∞, así que <i>i</i> = 0 para cualquier voltaje).</p>
      <p>La resistencia de un alambre crece con su longitud <i>L</i> y disminuye con su sección transversal <i>A</i>: <i>R</i> = <i>ρL</i>/<i>A</i>. La resistividad del cobre a 20 °C es ${(M.RHO_CU * 1e8).toFixed(2)} × 10<sup>−8</sup> Ω·m, así que ${M.WIRE5.L} m de alambre de ${M.WIRE5.d * 1e3}.0 mm de diámetro tienen</p>
      <div class="eq">${tex(String.raw`R = \frac{(${(M.RHO_CU * 1e8).toFixed(2)}\times10^{-8})(${M.WIRE5.L})}{\pi(0.5\times10^{-3})^2} = ${g(M.R5, 3)}\ \Omega`)}</div>
      <p>La potencia que absorbe un resistor se obtiene de <i>p</i> = <i>vi</i>:</p>
      <div class="eq">${tex(String.raw`p = vi = i^2R = \frac{v^2}{R}`)}</div>
      <p>Nunca es negativa: un resistor solo puede absorber potencia, convirtiéndola en calor.</p>`,
    cam: cam('ohm', 17, { az: 5 }), lit: 'ohm4', look: {}, scene: 'ohm',
    fig: "Las rectas i–v de tres resistores",
  },
  {
    kicker: '1.6', title: "Balance de potencias", sub: "las potencias de un circuito suman cero",
    body: `
      <p class="lede">La energía se conserva, así que en cada instante la potencia entregada en un circuito es igual a la potencia absorbida. Con la convención pasiva de signos, eso se vuelve una sola ecuación:</p>
      <div class="eq">${tex(String.raw`\sum p = 0`)}</div>
      <p>La figura tiene una fuente de ${M.BAL.V} V con resistores de ${M.BAL.R1} Ω y ${M.BAL.R2} Ω. Ambos resistores se conectan entre los mismos dos <b>nodos</b>, el alambre de arriba y el de abajo, así que cada uno tiene los ${M.BAL.V} V completos entre sus terminales:</p>
      <ul class="rules">
        <li>${M.BAL.R1} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R1} = ${M.I61} A, <i>p</i> = ${M.BAL.V}(${M.I61}) = ${M.P61} W;</li>
        <li>${M.BAL.R2} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R2} = ${M.I62} A, <i>p</i> = ${M.P62} W;</li>
        <li>la fuente suministra ambas: ${M.IS6} A salen por su terminal +. Su corriente de referencia que entra por + es −${M.IS6} A, así que <i>p</i> = (${M.BAL.V})(−${M.IS6}) = ${f(M.PS6, 0)} W.</li>
      </ul>
      <div class="eq">${tex(String.raw`${f(M.PS6, 0).replace('−', '-')} + ${M.P61} + ${M.P62} = 0`)}</div>
      <p>Comprobar que las potencias suman cero es la prueba estándar de un análisis terminado: un error de signo o una corriente equivocada casi siempre rompe el balance.</p>`,
    cam: cam('balance', 23, { az: -5 }), lit: 'balBars', look: {}, scene: 'balance',
    fig: "Potencia entregada y absorbida",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opSrc: { text: "Una fuente ideal de voltaje: el lado largo del círculo es +. Mantiene 12 V entre sus terminales.", facts: () => [['v', `${M.OPEN.V} V`], ["i sale de +", `${M.OPEN_I} A`], ['delivers', `${M.OPEN_P} W`]] },
  opR: { text: "La ley de Ohm fija la corriente: i = v/R.", facts: () => [['R', `${M.OPEN.R} Ω`], ['i', `${M.OPEN_I} A`], ['absorbs', `${M.OPEN_P} W`]] },
  opFlow: { text: "Los puntos rojos son carga positiva que va en el sentido en que se cuenta la corriente: sale de la terminal + de la fuente, atraviesa el resistor y regresa a −.", facts: () => [['i', `${M.OPEN_I} A`]] },
  cuWire: { text: "La corriente es cuánta carga cruza la rebanada roja cada segundo.", facts: () => [['i', `${M.WIRE_I} A`], ['electrons/s', `${sci(M.WIRE_N)}`]] },
  cuElectrons: { text: "Cada electrón lleva −1.602 × 10⁻¹⁹ C y va a la deriva hacia el extremo +, en contra de la corriente convencional.", facts: () => [['charge', '−e']] },
  cuArrow: { text: "Corriente convencional: el sentido en que se movería la carga positiva. Una flecha es una referencia; un valor negativo significa el sentido contrario.", facts: () => [['i', `${M.WIRE_I} A`]] },
  cuQ: { text: `q(t) = ${M.Q0}(1 − e^(−t/${M.TAU1})) mC: la carga total que ha pasado.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['q', `${r(M.q1(t))} mC`]]; } },
  cuI: { text: `i(t) = dq/dt = ${M.Q0 / M.TAU1}e^(−t/${M.TAU1}) mA.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['i', `${r(M.i1(t))} mA`]]; } },
  cuTan: { text: "La tangente a q en el instante que avanza. Su pendiente, en mC/s, es igual a la corriente en mA.", facts: s => { const t = M.t1(s.c); return [["pendiente de q", `${r(M.i1(t))} mC/s`], ['i', `${r(M.i1(t))} mA`]]; } },
  pwA: { text: "La corriente de referencia entra por la terminal +: la convención pasiva, así que p = vi.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `+${M.PA} W (absorbe)`]] },
  pwB: { text: "La corriente de referencia sale por la terminal +, así que p = −vi: potencia absorbida negativa, lo que significa que B entrega.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `${f(M.PB, 0)} W (entrega)`]] },
  enP: { text: "La potencia del calentador: un escalón hacia abajo después de la primera hora.", facts: () => [['high', `${M.HI3} kW`], ['low', `${M.LO3} kW`]] },
  enArea: { text: "El área bajo p de 0 a t: la energía usada hasta ahora.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['w', `${r(M.w3(t))} kWh`]]; } },
  enW: { text: "w(t) = ∫p dt. Su pendiente es la potencia, más empinada mientras el calentador está al máximo.", facts: () => [['total', `${M.W3} kWh`], ["en joules", `${g(M.MJ3, 1)} MJ`]] },
  enNow: { text: "El instante actual en ambas gráficas.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['p', `${r(M.p3(t), 1)} kW`], ['w', `${r(M.w3(t))} kWh`]]; } },
  srcInd: { text: "Fuentes independientes: el valor lo fija la propia fuente.", facts: () => [["fuente de voltaje", `${M.VS4} V`], ["fuente de corriente", `${M.IS4} A`]] },
  srcDep: { text: "Fuentes dependientes: su valor es un múltiplo de un voltaje o una corriente de otra parte.", facts: () => [['μ', `${M.DEP4.mu} V/V`], ['r', `${M.DEP4.r} Ω`], ['g', `${M.DEP4.g} S`], ['β', `${M.DEP4.beta} A/A`]] },
  srcVline: { text: "v = 6 V para toda corriente: la característica de la fuente de voltaje.", facts: s => { const [i] = M.vsOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['i', `${r(i)} A`]]; } },
  srcIline: { text: "i = 2 A para todo voltaje: la característica de la fuente de corriente.", facts: s => { const [, v] = M.isOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['v', `${r(v)} V`]]; } },
  srcLoad: { text: "La recta de un resistor, v = Ri. El circuito queda donde cruza la recta de la fuente.", facts: s => { const R = M.load4(s.c); return [['R', `${r(R)} Ω`], ["con 6 V", `${r(M.VS4 / R)} A`], ["con 2 A", `${r(M.IS4 * R)} V`]]; } },
  ohm2: { text: "La recta más empinada: la mayor corriente para un voltaje dado.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 2)} A`]]; } },
  ohm4: { text: "i = v/4: un cuarto de ampere por cada volt.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 4)} A`], ['p', `${r(v * v / 4)} W`]]; } },
  ohm8: { text: "La recta más plana: la mayor resistencia.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 8)} A`]]; } },
  balSrc: { text: "La fuente entrega la potencia que usan los dos resistores.", facts: () => [["i sale de +", `${M.IS6} A`], ["p (absorbida)", `${f(M.PS6, 0)} W`]] },
  balR1: { text: "12 V entre las terminales de 4 Ω.", facts: () => [['i', `${M.I61} A`], ['p', `${M.P61} W`]] },
  balR2: { text: "12 V entre las terminales de 6 Ω.", facts: () => [['i', `${M.I62} A`], ['p', `${M.P62} W`]] },
  balWires: { text: "Cada alambre es un nodo: todo lo unido por alambre ideal está al mismo voltaje.", facts: () => [["voltaje de nodo", `${M.BAL.V} V`]] },
  balBars: { text: "Potencia absorbida por cada elemento. La barra de la fuente es negativa: entrega.", facts: () => [['source', `${f(M.PS6, 0)} W`], [`${M.BAL.R1} Ω`, `${M.P61} W`], [`${M.BAL.R2} Ω`, `${M.P62} W`], ['sum', "0 W"]] },
};
