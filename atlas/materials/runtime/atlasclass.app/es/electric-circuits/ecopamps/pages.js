// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { INV, SUM, NON, DIF } = M;
const bits = n => M.bitsOf(n).slice().reverse().join('');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Amplificadores operacionales", sub: "el amplificador operacional ideal y los circuitos construidos con él",
    body: `
      <p class="lede">Un amplificador operacional es un chip con dos entradas y una salida que amplifica la <i>diferencia</i> entre sus entradas por un factor enorme. Por sí solo es casi inútil. Rodeado de unos cuantos resistores que devuelven parte de la salida a la entrada, se convierte en un amplificador cuya ganancia la fijan solo los resistores.</p>
      <p>La figura es el ejemplo más común, un <b>amplificador inversor</b>: con un resistor de ${INV.Rs} kΩ y otro de ${INV.Rf} kΩ, la salida es la entrada multiplicada por ${g(M.G_INV)}, exactamente, sea cual sea la ganancia propia del chip.</p>
      <p>El nombre viene de las computadoras analógicas de la década de 1940, donde estos amplificadores realizaban <i>operaciones</i> matemáticas: sumar, restar, escalar, integrar. El capítulo trata:</p>
      <ul class="rules">
        <li>el amplificador operacional en sí y su curva de transferencia;</li>
        <li>el <b>amplificador operacional ideal</b> y las dos reglas que facilitan el análisis;</li>
        <li>los amplificadores <b>inversor</b>, <b>sumador</b>, <b>no inversor</b> y <b>diferencial</b>;</li>
        <li>dónde falla el modelo ideal: la <b>saturación</b> y la ganancia finita.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opWaves', look: {}, scene: 'open',
    fig: "Un amplificador inversor",
  },
  {
    kicker: '5.1', title: "El amplificador operacional", sub: "una ganancia enorme entre dos rieles",
    body: `
      <p class="lede">Un amplificador operacional tiene una <b>entrada inversora</b> (−), una <b>entrada no inversora</b> (+) y una salida, además de dos terminales de alimentación, aquí ±${M.VCC} V. Dentro de sus límites, la salida es</p>
      <div class="eq">${tex(String.raw`v_o = A\,(v_+ - v_-) = A\,v_d`)}</div>
      <p>donde <i>A</i>, la <b>ganancia de lazo abierto</b>, es muy grande: alrededor de ${tex.inline(String.raw`2\times10^{5}`)} en un amplificador operacional de uso general. Su resistencia de entrada también es muy grande (de megaohms a teraohms) y su resistencia de salida es pequeña (decenas de ohms).</p>
      <p>La salida no puede pasar de los voltajes de alimentación. La gráfica muestra <i>v<sub>o</sub></i> contra la diferencia de entrada <i>v<sub>d</sub></i>, en <b>microvolts</b>. El amplificador operacional es lineal solo mientras |<i>v<sub>d</sub></i>| &lt; ${M.VCC}/${tex.inline(String.raw`(2\times10^5)`)} = ${g(M.VD_LIN * 1e6)} µV. Fuera de esa ventana se <b>satura</b> en un riel (los amplificadores operacionales reales se quedan un poco antes de los rieles).</p>
      <p>Sesenta microvolts es menos que el ruido de la mayoría de los circuitos. Usado solo (a <b>lazo abierto</b>), un amplificador operacional salta de un riel al otro: es un comparador. Por eso todo circuito lineal con amplificador operacional usa <b>retroalimentación negativa</b>, una trayectoria de la salida de vuelta a la entrada −, que mantiene <i>v<sub>d</sub></i> automáticamente dentro de esa diminuta ventana.</p>`,
    cam: cam('opamp', 25, { az: 6, dx: -0.2 }), lit: 'oaCurve', look: {}, scene: 'opamp',
    fig: "El símbolo y la curva de transferencia",
  },
  {
    kicker: '5.2', title: "El amplificador operacional ideal", sub: "dos reglas",
    body: `
      <p class="lede">El <b>amplificador operacional ideal</b> toma los límites: ganancia infinita, resistencia de entrada infinita, resistencia de salida cero. De ahí salen dos reglas, y son casi todo el análisis de amplificadores operacionales.</p>
      <ol class="rules">
        <li><b>No fluye corriente hacia ninguna entrada:</b> <i>i</i><sub>+</sub> = <i>i</i><sub>−</sub> = 0.</li>
        <li><b>Con retroalimentación negativa, las entradas están al mismo voltaje:</b> <i>v</i><sub>+</sub> = <i>v</i><sub>−</sub>. La salida hace lo que sea necesario para que así sea. (Una salida finita con ganancia infinita exige <i>v<sub>d</sub></i> = 0.) Es el <b>cortocircuito virtual</b>: las entradas están al mismo voltaje, aunque no pase corriente entre ellas.</li>
      </ol>
      <p>La figura es el circuito de retroalimentación más sencillo, un <b>seguidor de voltaje</b>. La salida está conectada a la entrada −, así que <i>v</i><sub>−</sub> = <i>v<sub>o</sub></i>; la fuente alimenta la entrada +, así que <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. La regla 2 da <i>v<sub>o</sub></i> = <i>v<sub>s</sub></i>: una ganancia de 1.</p>
      <p>Una ganancia de 1 parece inútil, pero por la regla 1 el seguidor <b>no toma corriente</b> de la fuente, mientras que su salida puede suministrar lo que la carga necesite. Es un <b>buffer</b> (amortiguador): copia un voltaje de una fuente que no puede dar corriente (un sensor, un divisor) a una carga que la necesita, sin cargar la fuente.</p>
      <p>El método para todos los circuitos de las páginas siguientes: aplica la regla 2 para hallar los voltajes de entrada, aplica la regla 1 con la LCK en la entrada − y despeja <i>v<sub>o</sub></i>.</p>`,
    cam: cam('ideal', 15, { az: -6 }), lit: 'idShort', look: {}, scene: 'ideal',
    fig: "Un seguidor de voltaje y las dos reglas",
  },
  {
    kicker: '5.3', title: "El amplificador inversor", sub: "v_o = −(R_f/R_s)v_s",
    body: `
      <p class="lede">La entrada pasa por <i>R<sub>s</sub></i> a la entrada −; <i>R<sub>f</sub></i> devuelve la salida a ella; la entrada + está conectada a tierra.</p>
      <p>Por la regla 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = 0: la entrada − es una <b>tierra virtual</b> (roja), a 0 V sin estar conectada a tierra. Por la regla 1, toda la corriente que pasa por <i>R<sub>s</sub></i> continúa por <i>R<sub>f</sub></i>. LCK en la entrada −:</p>
      <div class="eq">${tex(String.raw`\frac{v_s - 0}{R_s} = \frac{0 - v_o}{R_f} \quad\Rightarrow\quad v_o = -\frac{R_f}{R_s}\,v_s`)}</div>
      <p>Con <i>R<sub>s</sub></i> = ${INV.Rs} kΩ y <i>R<sub>f</sub></i> = ${INV.Rf} kΩ la ganancia es <b>${g(M.G_INV)}</b>: una senoide de ${M.IN_AMP} V a la entrada se convierte en una senoide de ${g(Math.abs(M.G_INV) * M.IN_AMP)} V a la salida, invertida. Se puede obtener cualquier ganancia eligiendo dos resistores, y no depende de la ganancia propia del amplificador operacional (mientras esta sea grande).</p>
      <p>La fuente ve una <b>resistencia de entrada</b> de <i>R<sub>s</sub></i> = ${M.R_IN_INV} kΩ, porque un extremo de <i>R<sub>s</sub></i> está en tierra virtual. Esa es la debilidad del amplificador inversor: carga a su fuente. La salida, en cambio, puede alimentar cualquier carga (dentro del límite de corriente del amplificador operacional) sin que cambie la ganancia.</p>`,
    cam: cam('inverting', 25, { az: 6, dx: -0.2 }), lit: 'ivGround', look: {}, scene: 'inverting',
    fig: "Ganancia −5, fijada por dos resistores",
  },
  {
    kicker: '5.4', title: "El amplificador sumador", sub: "sumar voltajes con pesos",
    body: `
      <p class="lede">Pon varios resistores de entrada en la tierra virtual. La corriente de cada entrada, <i>v<sub>k</sub></i>/<i>R<sub>k</sub></i>, fluye hacia el nodo de manera independiente (el nodo se mantiene a 0 V, así que las entradas no interactúan), y toda ella sale por <i>R<sub>f</sub></i>:</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \frac{R_f}{R_3}v_3\right)`)}</div>
      <p>La figura lo usa como un <b>convertidor digital-analógico de 3 bits</b>. Cada entrada es un bit, de 0 V o 1 V, a través de ${SUM.R[0]}, ${SUM.R[1]} y ${SUM.R[2]} kΩ, con <i>R<sub>f</sub></i> = ${SUM.Rf} kΩ, así que los pesos son ${M.W.map(w => g(w)).join(', ')}: cada bit cuenta el doble que el anterior, como en binario.</p>
      <p>Para el código ${bits(M.EX4)} (5):</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\tfrac{${SUM.Rf}}{${SUM.R[2]}}(1) + \tfrac{${SUM.Rf}}{${SUM.R[1]}}(0) + \tfrac{${SUM.Rf}}{${SUM.R[0]}}(1)\right) = ${g(M.CODES[M.EX4]).replace('−', '-')}\ \text{V}`)}</div>
      ${rows(['code', ...Array.from({ length: 8 }, (_, n) => bits(n))], [["<i>v<sub>o</sub></i> (V)", ...M.CODES.map(v => g(v))]])}
      <p>Ocho códigos, ocho salidas igualmente espaciadas, a ${g(-M.CODES[1])} V una de otra. Los convertidores reales usan más bits (y suelen usar una escalera de resistores iguales, más fácil de fabricar con precisión), pero la idea es esta. Con todos los pesos iguales, el mismo circuito es una <b>mezcladora de audio</b>.</p>`,
    cam: cam('summing', 25, { az: -6, dx: -0.2 }), lit: 'suSteps', look: {}, scene: 'summing',
    fig: "Un convertidor de 3 bits",
  },
  {
    kicker: '5.5', title: "El amplificador no inversor", sub: "v_o = (1 + R_f/R_s)v_s",
    body: `
      <p class="lede">Cambia los papeles: la entrada alimenta directamente la terminal +, y el divisor de retroalimentación <i>R<sub>f</sub></i>, <i>R<sub>s</sub></i> va de la salida a tierra, con la entrada − en su punto medio.</p>
      <p>Por la regla 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. Por la regla 1, el divisor no lleva ninguna otra corriente, así que <i>v</i><sub>−</sub> es la salida del divisor:</p>
      <div class="eq">${tex(String.raw`v_s = \frac{R_s}{R_s + R_f}\,v_o \quad\Rightarrow\quad v_o = \left(1 + \frac{R_f}{R_s}\right)v_s`)}</div>
      <p>Con <i>R<sub>s</sub></i> = ${NON.Rs} kΩ y <i>R<sub>f</sub></i> = ${NON.Rf} kΩ la ganancia es <b>${g(M.G_NON)}</b>, y la salida está <b>en fase</b> con la entrada. La ganancia es al menos 1; con <i>R<sub>f</sub></i> = 0 (o sin <i>R<sub>s</sub></i>) es exactamente 1, el seguidor de voltaje de 5.2.</p>
      <p>La gran ventaja sobre el amplificador inversor: la fuente se conecta solo a la entrada +, que no toma corriente, así que la <b>resistencia de entrada es infinita</b> (en la práctica, enorme). El amplificador no inversor amplifica una fuente débil sin cargarla.</p>
      ${rows(['', 'inverting', 'non-inverting'], [['gain', "−<i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>", "1 + <i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>"], ['phase', 'inverted', "en fase"], ["resistencia de entrada", "<i>R<sub>s</sub></i>", '∞']])}`,
    cam: cam('noninv', 25, { az: 6, dx: -0.2 }), lit: 'niWaves', look: {}, scene: 'noninv',
    fig: "Ganancia 4, en fase",
  },
  {
    kicker: '5.6', title: "El amplificador diferencial", sub: "amplifica v₂ − v₁ e ignora lo que comparten",
    body: `
      <p class="lede">Aplica una entrada a cada terminal a través de divisores iguales y el amplificador operacional amplifica su diferencia. Con <i>R</i><sub>1</sub> en el lado −, <i>R</i><sub>2</sub> como su retroalimentación, y <i>R</i><sub>3</sub>, <i>R</i><sub>4</sub> como el divisor del lado +, la superposición da</p>
      <div class="eq">${tex(String.raw`v_o = \frac{R_4}{R_3 + R_4}\cdot\frac{R_1 + R_2}{R_1}\,v_2 - \frac{R_2}{R_1}\,v_1 \;\xrightarrow{\;R_2/R_1 = R_4/R_3\;}\; \frac{R_2}{R_1}(v_2 - v_1)`)}</div>
      <p>Con <i>R</i><sub>1</sub> = <i>R</i><sub>3</sub> = ${DIF.R1} kΩ y <i>R</i><sub>2</sub> = <i>R</i><sub>4</sub> = ${DIF.R2} kΩ, la ganancia es ${DIF.R2 / DIF.R1}. Entradas de ${DIF.v1} V y ${DIF.v2} V dan ${DIF.R2 / DIF.R1}(${DIF.v2} − ${DIF.v1}) = <b>${g(M.DIF_OUT)} V</b>.</p>
      <p>Lo que las entradas tienen en común, su voltaje de <b>modo común</b>, se rechaza: ${g(5)} V en ambas entradas da ${g(M.DIF_CM)} V a la salida. En la figura, las dos entradas azules suben y bajan juntas mientras su pequeña diferencia oscila; la salida roja sigue solo la diferencia.</p>
      <p>Así se extrae la señal pequeña de un sensor del ruido que capta en sus dos cables, como en un electrocardiograma o en un puente de galgas extensométricas. El rechazo depende de que las razones de los resistores coincidan; los <b>amplificadores de instrumentación</b> integrados reúnen resistores igualados con buffers en cada entrada.</p>`,
    cam: cam('difference', 25, { az: -6, dx: -0.2 }), lit: 'dfWaves', look: {}, scene: 'difference',
    fig: "Un amplificador diferencial",
  },
  {
    kicker: '5.7', title: "Saturación y ganancia finita", sub: "donde termina el modelo ideal",
    body: `
      <p class="lede">Las reglas ideales se cumplen solo mientras la salida se mantiene entre los rieles. Pídele al amplificador de ganancia ${g(M.G_INV)} más de ±${M.VCC} V y no puede darlo: la salida se <b>recorta</b> y se aplana en los rieles.</p>
      <p>El recorte empieza cuando la amplitud de la entrada llega a ${M.VCC}/${g(Math.abs(M.G_INV))} = <b>${g(M.CLIP_AT)} V</b>. En la figura, la entrada crece más allá de eso y vuelve; la curva gris es lo que pide la ganancia, la roja lo que da el amplificador operacional. Una senoide recortada es rica en armónicos, que es el sonido áspero de un amplificador de guitarra saturado.</p>
      <p>El modelo ideal también supone ganancia infinita. Con una ganancia de lazo abierto finita <i>A</i>, la LCK en la entrada − (que ya no está exactamente a 0 V) da</p>
      <div class="eq">${tex(String.raw`\frac{v_o}{v_s} = \frac{-R_f/R_s}{1 + (1 + R_f/R_s)/A}`)}</div>
      ${rows(["<i>A</i>", ...M.AS7.map(a => a >= 1e4 ? `${a / 1e4 >= 10 ? '2 × 10⁵' : '10⁴'}` : String(a))], [['gain', ...M.AS7.map(a => g(M.gFinite(a), 4))]])}
      <p>Con una <i>A</i> típica, el error es de unas pocas partes por cien mil, menor que la tolerancia de los resistores. Ese es el trato de la retroalimentación negativa: cambiar la ganancia enorme e imprecisa del amplificador operacional por una menor fijada por componentes pasivos precisos. Otros límites (corriente de salida, velocidad de respuesta, ganancia que cae a frecuencias altas) aparecen en los cursos de electrónica.</p>`,
    cam: cam('saturation', 17, { az: 5 }), lit: 'saOut', look: {}, scene: 'saturation',
    fig: "Una salida recortada en los rieles",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opAmp: { text: "Un amplificador operacional con dos resistores: R_s desde la entrada, R_f desde la salida de vuelta a la entrada −.", facts: () => [['gain', `${g(M.G_INV)}`]] },
  opWaves: { text: "Azul: la entrada. Rojo: la salida, cinco veces mayor e invertida.", facts: () => [['in', `${M.IN_AMP} V pico`], ['out', `${g(Math.abs(M.G_INV) * M.IN_AMP)} V pico`]] },
  oaSymbol: { text: "El símbolo del amplificador operacional. A menudo las alimentaciones se omiten en los dibujos, pero fijan los límites de la salida.", facts: () => [['rails', `±${M.VCC} V`], ['A', '2 × 10⁵']] },
  oaCurve: { text: "v_o contra v_d. Lineal solo en una ventana de microvolts; plana en los rieles fuera de ella.", facts: s => { const v = M.vd1(s.c); return [['v_d', `${r(v * 1e6, 1)} µV`], ['v_o', `${r(M.vOut(v))} V`]]; } },
  idFollower: { text: "La salida conectada de vuelta a la entrada −: retroalimentación negativa, ganancia 1.", facts: () => [['v_o', 'v_s']] },
  idCurrent: { text: "Regla 1: las entradas no toman corriente.", facts: () => [['i₊', '0'], ['i₋', '0']] },
  idShort: { text: "Regla 2: con retroalimentación negativa, las dos entradas están al mismo voltaje.", facts: () => [["v₊ − v₋", '0']] },
  ivCircuit: { text: "El amplificador inversor.", facts: () => [['R_s', `${INV.Rs} kΩ`], ['R_f', `${INV.Rf} kΩ`], ['gain', `${g(M.G_INV)}`]] },
  ivGround: { text: "La entrada −: mantenida a 0 V por la retroalimentación, aunque no está conectada a tierra.", facts: () => [['v₋', "0 V"], ["resistencia de entrada", `${M.R_IN_INV} kΩ`]] },
  ivWaves: { text: "Entrada y salida contra el tiempo.", facts: s => { const t = s.c; return [['v_s', `${r(M.vsT(t))} V`], ['v_o', `${r(M.G_INV * M.vsT(t))} V`]]; } },
  suCircuit: { text: "Tres entradas ponderadas en una misma tierra virtual.", facts: () => [['weights', M.W.map(w => g(w)).join(', ')]] },
  suBits: { text: "Los bits, contando de 000 a 111. Un punto lleno es 1 V.", facts: s => [['code', bits(M.code(s.c))]] },
  suSteps: { text: "La salida para cada código: escalones iguales.", facts: s => { const n = M.code(s.c); return [['code', bits(n)], ['v_o', `${g(M.CODES[n])} V`]]; } },
  niCircuit: { text: "El amplificador no inversor.", facts: () => [['R_s', `${NON.Rs} kΩ`], ['R_f', `${NON.Rf} kΩ`], ['gain', `${g(M.G_NON)}`]] },
  niWaves: { text: "En fase, cuatro veces mayor.", facts: s => { const v = M.NON_IN * M.vsT(s.c); return [['v_s', `${r(v)} V`], ['v_o', `${r(M.G_NON * v)} V`]]; } },
  dfCircuit: { text: "El amplificador diferencial, con razones iguales.", facts: () => [['gain', `${DIF.R2 / DIF.R1}`], ["salida en modo común", `${g(M.DIF_CM)} V`]] },
  dfWaves: { text: "Dos entradas que suben y bajan juntas (azul) y la salida (roja), que sigue solo su diferencia.", facts: s => { const d = M.dd6(s.c); return [["v₂ − v₁", `${r(d, 3)} V`], ['v_o', `${r(DIF.R2 / DIF.R1 * d)} V`]]; } },
  saRails: { text: "La salida no puede pasar de los voltajes de alimentación.", facts: () => [['rails', `±${M.VCC} V`]] },
  saIdeal: { text: "Ganancia por entrada: lo que predice el modelo ideal.", facts: s => [["pico de entrada", `${r(M.amp7(s.c))} V`], ["pedido", `${r(Math.abs(M.G_INV) * M.amp7(s.c))} V`]] },
  saOut: { text: "La salida real: recortada cuando la entrada pasa de 2.4 V.", facts: s => { const a = M.amp7(s.c); return [["pico de entrada", `${r(a)} V`], ['clipping', a > M.CLIP_AT ? 'yes' : 'no']]; } },
};
