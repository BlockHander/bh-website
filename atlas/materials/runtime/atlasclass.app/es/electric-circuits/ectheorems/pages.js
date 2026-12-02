// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { SP, ST, TH, DS } = M;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Teoremas de circuitos", sub: "superposición, Thévenin, Norton y máxima potencia",
    body: `
      <p class="lede">A menudo solo importa una parte de un circuito: la carga al final de él, el aparato conectado. Los teoremas de circuitos permiten reemplazar todo lo demás con algo mucho más simple que se comporta igual en las terminales.</p>
      <p>A la izquierda, una fuente de ${TH.Vs} V y tres resistores alimentan una carga a través de las terminales a y b. A la derecha, una fuente de ${g(M.VTH)} V detrás de un solo resistor de ${g(M.RTH)} Ω. Si conectas la misma carga de ${M.RL_EX} Ω a cualquiera de los dos, recibe los mismos ${g(M.iLoad(M.RL_EX))} A: desde las terminales, no se pueden distinguir. El de la derecha es el <b>equivalente de Thévenin</b> del de la izquierda.</p>
      <p>Todo esto se apoya en la <b>linealidad</b>. Un circuito formado por resistores, fuentes dependientes lineales y fuentes independientes tiene salidas que son lineales respecto a sus fuentes, y eso da:</p>
      <ul class="rules">
        <li><b>superposición</b>: calcula el efecto de cada fuente por separado y suma;</li>
        <li><b>transformación de fuentes</b>: cambia una fuente de voltaje con resistor en serie por una fuente de corriente con resistor en paralelo;</li>
        <li>los <b>teoremas de Thévenin</b> y de <b>Norton</b>: toda red lineal de dos terminales es una fuente y un resistor;</li>
        <li><b>máxima transferencia de potencia</b>: la carga que recibe la mayor potencia de una red.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4 }), lit: 'opThev', look: {}, scene: 'open',
    fig: "Una red y su equivalente",
  },
  {
    kicker: '4.1', title: "Superposición", sub: "una fuente a la vez",
    body: `
      <p class="lede">En un circuito lineal, cualquier voltaje o corriente es la suma de las contribuciones de cada fuente independiente actuando sola.</p>
      <p>Para dejar actuar sola a una fuente, <b>apaga</b> las demás: una fuente de voltaje de 0 V es un <b>cortocircuito</b>; una fuente de corriente de 0 A es un <b>circuito abierto</b>. Las fuentes dependientes nunca se apagan; se quedan, controladas por aquello de lo que dependen.</p>
      <p>El circuito tiene una fuente de ${SP.Vs} V y una de ${SP.Is} A. Para el voltaje <i>v</i> en ${SP.R2} Ω:</p>
      <ul class="rules">
        <li>${SP.Vs} V solos (con la fuente de ${SP.Is} A abierta): un divisor, <i>v</i>′ = ${SP.Vs} × ${SP.R2}/(${SP.R1} + ${SP.R2}) = ${g(M.V_VS)} V;</li>
        <li>${SP.Is} A solos (con la fuente de ${SP.Vs} V en cortocircuito): ${SP.Is} A en ${SP.R1} ∥ ${SP.R2} = ${g(SP.R1 * SP.R2 / (SP.R1 + SP.R2))} Ω, así que <i>v</i>″ = ${g(M.V_IS)} V;</li>
        <li>juntas: <i>v</i> = ${g(M.V_VS)} + ${g(M.V_IS)} = <b>${g(M.V_BOTH)} V</b>.</li>
      </ul>
      <p>Compruébalo con el análisis nodal: ${tex.inline(String.raw`\frac{v - ${SP.Vs}}{${SP.R1}} + \frac{v}{${SP.R2}} = ${SP.Is}`)} da <i>v</i> = ${g(M.V_BOTH)} V.</p>
      <p><b>La potencia no se superpone.</b> Depende del cuadrado del voltaje o de la corriente. El resistor de ${SP.R2} Ω absorbe ${g(M.V_BOTH)}²/${SP.R2} = ${g(M.P_BOTH, 1)} W, no ${g(M.V_VS)}²/${SP.R2} + ${g(M.V_IS)}²/${SP.R2} = ${g(M.P_PARTS, 1)} W. Primero suma los voltajes o las corrientes y después calcula la potencia.</p>
      <p>La superposición vale la pena cuando las fuentes son de tipos distintos: una polarización de cd más una señal pequeña en un amplificador, o fuentes a distintas frecuencias (Capítulo 8).</p>`,
    cam: cam('superpos', 22, { az: 5 }), lit: 'spBoth', look: {}, scene: 'superpos',
    fig: "Cada fuente sola, y luego ambas",
  },
  {
    kicker: '4.2', title: "Transformación de fuentes", sub: "fuente de voltaje en serie ⇄ fuente de corriente en paralelo",
    body: `
      <p class="lede">Una fuente de voltaje <i>v<sub>s</sub></i> en serie con un resistor <i>R</i> se puede reemplazar por una fuente de corriente <i>i<sub>s</sub></i> = <i>v<sub>s</sub></i>/<i>R</i> en paralelo con el mismo <i>R</i>, y viceversa. Desde fuera nadie nota la diferencia.</p>
      <p>Por qué: conecta cualquier carga <i>R<sub>L</sub></i>. A la izquierda, el voltaje en la carga es un divisor, ${tex.inline(String.raw`v_s\frac{R_L}{R + R_L}`)}. A la derecha es ${tex.inline(String.raw`i_s\,(R \parallel R_L) = \frac{v_s}{R}\cdot\frac{RR_L}{R + R_L}`)}, lo mismo. En la figura, ${ST.Vs} V detrás de ${ST.R} Ω se convierte en ${g(M.ST_I)} A junto a ${ST.R} Ω; con <i>R<sub>L</sub></i> = 3 Ω ambos dan ${g(M.vLoadV(3))} V.</p>
      <p>Puntos a cuidar:</p>
      <ul class="rules">
        <li>la flecha de la fuente de corriente apunta hacia la terminal + de la fuente de voltaje;</li>
        <li>la equivalencia vale para lo que está afuera; por dentro, los dos disipan potencia distinta (sin nada conectado, el circuito de la izquierda no disipa nada, y el de la derecha ${g(M.ST_I ** 2 * ST.R)} W en su resistor);</li>
        <li>una fuente ideal sin resistor (<i>R</i> = 0 o ∞) no se puede transformar.</li>
      </ul>
      <p>Transformaciones repetidas pueden reducir una escalera de fuentes y resistores a una sola fuente, a menudo más rápido que escribir ecuaciones de nodos.</p>`,
    cam: cam('transform', 21, { az: -5 }), lit: 'stLoad', look: {}, scene: 'transform',
    fig: "Dos fuentes equivalentes",
  },
  {
    kicker: '4.3', title: "El teorema de Thévenin", sub: "toda red lineal es una fuente detrás de un resistor",
    body: `
      <p class="lede">Vista desde dos terminales, toda red lineal es equivalente a una fuente de voltaje <i>V</i><sub>Th</sub> en serie con un resistor <i>R</i><sub>Th</sub> (Léon Charles Thévenin, 1883).</p>
      <ul class="rules">
        <li><b><i>V</i><sub>Th</sub></b> es el <b>voltaje de circuito abierto</b> en las terminales. Sin nada conectado, no circula corriente por el resistor de ${TH.R3} Ω, así que <i>V</i><sub>Th</sub> es el voltaje del divisor: ${TH.Vs} × ${TH.R2}/(${TH.R1} + ${TH.R2}) = <b>${g(M.VTH)} V</b>.</li>
        <li><b><i>R</i><sub>Th</sub></b> es la resistencia vista desde las terminales con todas las fuentes independientes apagadas. Pon en cortocircuito la fuente de ${TH.Vs} V: ${TH.R1} ∥ ${TH.R2} + ${TH.R3} = <b>${g(M.RTH_DIRECT)} Ω</b>.</li>
      </ul>
      <p>Una tercera medición las relaciona: si pones en cortocircuito las terminales, circula una <b>corriente de cortocircuito</b> <i>i</i><sub>sc</sub> = ${g(M.ISC)} A, así que <i>R</i><sub>Th</sub> = <i>V</i><sub>Th</sub>/<i>i</i><sub>sc</sub> = ${g(M.VTH)}/${g(M.ISC)} = ${g(M.RTH)} Ω. Con dos de las tres se obtiene la tercera.</p>
      <p>La gráfica muestra por qué bastan una fuente y un resistor. Sea cual sea la carga conectada, el voltaje y la corriente en las terminales quedan sobre una misma recta, ${tex.inline(String.raw`v_{ab} = ${g(M.VTH)} - ${g(M.RTH)}\,i`)}, del punto de circuito abierto al punto de cortocircuito. Una red lineal solo puede producir una recta, y una recta tiene dos números: su ordenada al origen (<i>V</i><sub>Th</sub>) y su pendiente (−<i>R</i><sub>Th</sub>). La carga fija el punto de operación, donde se cruza su propia recta <i>v</i> = <i>R<sub>L</sub>i</i>.</p>
      <p>Con la carga de ${M.RL_EX} Ω: <i>i</i> = ${g(M.VTH)}/(${g(M.RTH)} + ${M.RL_EX}) = ${g(M.iLoad(M.RL_EX))} A, sin resolver otra vez la red.</p>`,
    cam: cam('thevenin', 25, { az: 6 }), lit: 'thLine', look: {}, scene: 'thevenin',
    fig: "Una red y su recta de terminales",
  },
  {
    kicker: '4.4', title: "El teorema de Norton", sub: "o una fuente de corriente junto a un resistor",
    body: `
      <p class="lede">La misma red es igualmente una fuente de corriente <i>i</i><sub>N</sub> en paralelo con un resistor <i>R</i><sub>N</sub> (Edward Norton, 1926). Es la transformación de fuentes del equivalente de Thévenin:</p>
      <div class="eq">${tex(String.raw`i_N = i_{\text{sc}} = \frac{V_{\text{Th}}}{R_{\text{Th}}} = \frac{${g(M.VTH)}}{${g(M.RTH)}} = ${g(M.ISC)}\ \text{A} \qquad R_N = R_{\text{Th}} = ${g(M.RTH)}\ \Omega`)}</div>
      <p>La corriente de Norton es la que circula por un cortocircuito entre las terminales. En la figura, un cortocircuito en cada forma lleva ${g(M.ISC)} A. En la forma de Thévenin la limita el resistor en serie; en la forma de Norton, el cortocircuito se lleva toda la corriente de la fuente, y no pasa nada por los ${g(M.RTH)} Ω que están a su lado.</p>
      <p>Cuál usar es cuestión de comodidad. Thévenin conviene para cargas en serie y para pensar en fuentes de voltaje (una batería, la salida de un amplificador); Norton conviene para cargas en paralelo y para pensar en fuentes de corriente (el colector de un transistor, un fotodiodo).</p>
      <p>Para obtener cualquiera de los dos, usa los dos valores que sean más fáciles de entre <i>v</i><sub>oc</sub>, <i>i</i><sub>sc</sub> y <i>R</i><sub>Th</sub>. Apagar las fuentes funciona solo cuando todas son independientes; la siguiente página trata las dependientes.</p>`,
    cam: cam('norton', 21, { az: -5 }), lit: 'noNorton', look: {}, scene: 'norton',
    fig: "Las formas de Thévenin y de Norton",
  },
  {
    kicker: '4.5', title: "Equivalentes con fuentes dependientes", sub: "el método de la fuente de prueba",
    body: `
      <p class="lede">Una fuente dependiente no se puede apagar, porque su valor está ligado al resto del circuito. Para hallar <i>R</i><sub>Th</sub>, apaga solo las fuentes independientes, luego excita las terminales con una <b>fuente de prueba</b> y mide la respuesta:</p>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{v_T}{i_T}`)}</div>
      <p>La red de la figura es un resistor de ${DS.R} Ω con una fuente de corriente controlada por corriente a su lado, que devuelve ${DS.beta}<i>i<sub>x</sub></i> a la terminal a. Aplica <i>v<sub>T</sub></i> = ${DS.vT} V:</p>
      <ul class="rules">
        <li>el resistor toma <i>i<sub>x</sub></i> = ${DS.vT}/${DS.R} = ${g(M.DS_IX, 3)} A;</li>
        <li>la fuente dependiente aporta ella misma ${DS.beta}<i>i<sub>x</sub></i> = ${g(DS.beta * M.DS_IX, 3)} A de esa corriente;</li>
        <li>la fuente de prueba aporta el resto: <i>i<sub>T</sub></i> = ${g(M.DS_IX, 3)} − ${g(DS.beta * M.DS_IX, 3)} = ${g(M.DS_IT, 3)} A.</li>
      </ul>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{${DS.vT}}{${g(M.DS_IT, 3)}} = ${g(M.DS_RTH)}\ \Omega`)}</div>
      <p>El resistor de ${DS.R} Ω se ve como ${g(M.DS_RTH)} Ω desde afuera: la fuente dependiente hace la mitad de su trabajo. La retroalimentación mediante fuentes dependientes puede hacer que una resistencia parezca mayor, menor o incluso negativa, y así es como los amplificadores moldean las impedancias que presentan. Sin fuentes independientes adentro, <i>V</i><sub>Th</sub> = 0.</p>`,
    cam: cam('dependent', 15, { az: 6 }), lit: 'dsTest', look: {}, scene: 'dependent',
    fig: "Una fuente de prueba en una red dependiente",
  },
  {
    kicker: '4.6', title: "Máxima transferencia de potencia", sub: "la carga que recibe más potencia",
    body: `
      <p class="lede">Una red con equivalente de Thévenin <i>V</i><sub>Th</sub>, <i>R</i><sub>Th</sub> entrega a una carga <i>R<sub>L</sub></i></p>
      <div class="eq">${tex(String.raw`p_L = i^2R_L = \left(\frac{V_{\text{Th}}}{R_{\text{Th}} + R_L}\right)^2 R_L`)}</div>
      <p>Una carga diminuta recibe mucha corriente pero poco voltaje; una enorme, mucho voltaje pero poca corriente. Entre las dos hay un máximo. Al igualar <i>dp<sub>L</sub></i>/<i>dR<sub>L</sub></i> = 0 se obtiene</p>
      <div class="eq">${tex(String.raw`R_L = R_{\text{Th}} \qquad p_{\max} = \frac{V_{\text{Th}}^2}{4R_{\text{Th}}}`)}</div>
      <p>Para la red de este capítulo, la carga que recibe más es de <b>${g(M.RTH)} Ω</b>, y recibe ${g(M.VTH)}²/(4 × ${g(M.RTH)}) = <b>${g(M.PMAX)} W</b>. A cada lado de ese valor la potencia disminuye: ${g(M.pLoad(2), 2)} W con 2 Ω, ${g(M.pLoad(32), 2)} W con 32 Ω.</p>
      <p>En el máximo, la carga y <i>R</i><sub>Th</sub> llevan la misma corriente y tienen la misma resistencia, así que reciben la misma potencia: a la carga llega solo la <b>mitad</b> de la potencia de la fuente. El acoplamiento conviene donde la señal es débil y cada microwatt cuenta (una antena y su receptor, una etapa de audio); no conviene para suministrar potencia. Una red eléctrica opera sus cargas con una resistencia mucho mayor que la de la fuente, para que llegue la mayor parte de la potencia (eficiencia <i>R<sub>L</sub></i>/(<i>R</i><sub>Th</sub> + <i>R<sub>L</sub></i>), ${g(100 * M.eff(32), 1)}% con 32 Ω aquí).</p>`,
    cam: cam('maxpower', 23, { az: -5 }), lit: 'mpCurve', look: {}, scene: 'maxpower',
    fig: "Potencia en la carga contra resistencia de la carga",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opNet: { text: "La red: una fuente y tres resistores. Solo se puede acceder a las terminales a y b.", facts: () => [["v en circuito abierto", `${g(M.VTH)} V`], ["i en cortocircuito", `${g(M.ISC)} A`]] },
  opThev: { text: "Una fuente y un resistor, con el mismo comportamiento en las terminales.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  opLoad: { text: "La misma carga en cada uno: circula la misma corriente.", facts: () => [['R_L', `${M.RL_EX} Ω`], ['i', `${g(M.iLoad(M.RL_EX))} A`]] },
  spBoth: { text: "Actúan las dos fuentes.", facts: () => [['v', `${g(M.V_BOTH)} V`]] },
  spVs: { text: "Solo la fuente de voltaje: la fuente de corriente es un circuito abierto.", facts: () => [['v′', `${g(M.V_VS)} V`]] },
  spIs: { text: "Solo la fuente de corriente: la fuente de voltaje es un cortocircuito.", facts: () => [['v″', `${g(M.V_IS)} V`]] },
  stSeries: { text: "Una fuente de voltaje detrás de un resistor en serie.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  stParallel: { text: "La fuente transformada: v_s/R junto al mismo R.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadI(R))} V`]]; } },
  stLoad: { text: "El voltaje en la carga es idéntico en ambos lados para todo R_L.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  thNet: { text: "La red por reemplazar.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  thLoad: { text: "La carga, variando de 0.6 a 60 Ω.", facts: s => { const R = M.loadTh(s.c); return [['R_L', `${r(R)} Ω`], ['i', `${r(M.iLoad(R))} A`]]; } },
  thLine: { text: "Cada par (i, v) de las terminales queda sobre esta recta. Su ordenada al origen es V_Th y su pendiente, −R_Th.", facts: () => [["v con i = 0", `${g(M.VTH)} V`], ["i con v = 0", `${g(M.ISC)} A`]] },
  thOp: { text: "La recta de carga corta aquí a la recta de terminales.", facts: s => { const R = M.loadTh(s.c), i = M.iLoad(R); return [['i', `${r(i)} A`], ['v', `${r(M.vTerm(i))} V`]]; } },
  noThev: { text: "La forma de Thévenin.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  noNorton: { text: "La forma de Norton: la fuente de corriente es igual a la corriente de cortocircuito.", facts: () => [['i_N', `${g(M.ISC)} A`], ['R_N', `${g(M.RTH)} Ω`]] },
  noShort: { text: "Un cortocircuito entre las terminales lleva la misma corriente en ambas formas.", facts: () => [['i_sc', `${g(M.ISC)} A`]] },
  dsNet: { text: "Un resistor y una fuente de corriente controlada por corriente, sin fuentes independientes.", facts: () => [['R', `${DS.R} Ω`], ['gain', `${DS.beta}`]] },
  dsTest: { text: "Una fuente de prueba de 1 V: la corriente que suministra da R_Th.", facts: () => [['v_T', `${DS.vT} V`], ['i_T', `${g(M.DS_IT, 3)} A`], ['R_Th', `${g(M.DS_RTH)} Ω`]] },
  dsIx: { text: "La corriente de control, a través del resistor.", facts: () => [['i_x', `${g(M.DS_IX, 3)} A`]] },
  mpThev: { text: "La red, reducida a su equivalente de Thévenin.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  mpLoad: { text: "La resistencia de la carga, variando.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`], ['efficiency', `${r(100 * M.eff(R), 0)}%`]]; } },
  mpCurve: { text: "p_L contra R_L: pequeña a ambos lados, con un máximo donde la carga iguala a R_Th.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`]]; } },
  mpPeak: { text: "El máximo: R_L = R_Th, y la mitad de la potencia se pierde dentro de la fuente.", facts: () => [['R_L', `${g(M.RTH)} Ω`], ['p_max', `${g(M.PMAX)} W`], ['efficiency', '50%']] },
};
