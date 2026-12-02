// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

// 3.47 × 10⁻⁵, as HTML; and the same inside tex
const sci = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${(m < 0 ? '−' : '') + Math.abs(m).toFixed(d)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(d)}\\times10^{${e}}`; };
const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const D = M.DECAY, N2O5 = "N<sub>2</sub>O<sub>5</sub>", NO2 = "NO<sub>2</sub>", O2 = "O<sub>2</sub>", NO3 = "NO<sub>3</sub>", CO2 = "CO<sub>2</sub>";
const N2O2 = "N<sub>2</sub>O<sub>2</sub>", H2O2 = "H<sub>2</sub>O<sub>2</sub>", H2O = "H<sub>2</sub>O";
const tA = D.avg[1], A1 = M.A(tA), RAT = M.useRate(D.at), LATER = M.A(D.later);
const TR = M.INIT.trials, R0 = M.RATES0;
const kUnits = M.INIT.k;
const MK = M.MECH_K, MR = M.MECH_RATE, MECH_RATE = MK * MR.no2 ** 2;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Cinética", sub: "qué tan rápido y por qué camino",
    body: `
      <p class="lede">La termodinámica dice si una reacción puede ocurrir. La cinética dice qué tan rápido ocurre y por qué pasos.</p>
      <p>En la caja, ${N2O5} moléculas (negras) se descomponen: 2 ${N2O5} → 4 ${NO2} + ${O2}. Cada una que se descompone deja dos ${NO2} (azules) y medio ${O2} (gris). La gráfica sigue las concentraciones mientras ocurre.</p>
      <p>La reacción es más rápida al principio y se hace más lenta a medida que ${N2O5} se agota. La mitad desaparece después de ${D.half} s, y la mitad de lo que queda, después de otros ${D.half} s.</p>
      <p>Este capítulo mide velocidades, encuentra la <b>ley de velocidad</b> que relaciona la velocidad con las concentraciones, sigue las concentraciones en el tiempo y luego mira por dentro: moléculas que chocan, la barrera de energía que deben cruzar, la secuencia de pasos de una reacción y cómo un catalizador abre un camino más rápido.</p>
    `,
    cam: { target: [ST.decay - 0.9, 2.8, 0], az: 10, el: 6, dist: 46 }, lit: 'box', look: {}, scene: 'decay',
    fig: "Descomposición del N₂O₅",
  },
  {
    kicker: '5.1', title: "Velocidades de reacción", sub: "cambio de concentración por unidad de tiempo",
    body: `
      <p class="lede">La <b>velocidad</b> de una reacción es qué tan rápido baja la concentración de un reactivo, o sube la de un producto, en M/s.</p>
      <p>Los coeficientes fijan cómo se comparan las velocidades. Para 2 ${N2O5} → 4 ${NO2} + ${O2}, ${NO2} se forma al doble de rapidez con que se consume ${N2O5}, y ${O2} a la mitad. Si divides cada una entre su coeficiente, coinciden: esa es la <b>velocidad de reacción</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= -\frac{1}{2}\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t} \\ &= \frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = \frac{\Delta[\mathrm{O_2}]}{\Delta t}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${M.DTABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>[${N2O5}] (M)</th>${M.DTABLE.map(([, a]) => `<td>${+a.toPrecision(3)}</td>`).join('')}</tr>
      </table>
      <p><b>Velocidad media.</b> De 0 a ${tA} s, Δ[${N2O5}]/Δ<i>t</i> = (${+A1.toPrecision(3)} − ${D.A0.toFixed(3)}) M / ${tA} s = ${sci(M.AVG)} M/s. Así, ${N2O5} se consume a ${sci(-M.AVG)} M/s, ${NO2} se forma a ${sci(-2 * M.AVG)} M/s y ${O2} a ${sci(-M.AVG / 2)} M/s.</p>
      <p><b>Velocidad instantánea.</b> Es la pendiente de la tangente roja: en <i>t</i> = ${D.at} s, ${N2O5} se consume a ${sci(RAT)} M/s, menos que la media, porque la velocidad baja a medida que ${N2O5} se agota.</p>
      <p>Las velocidades dependen de las concentraciones de los reactivos, la temperatura, el área superficial de un reactivo sólido y los catalizadores. Cualquier propiedad que siga a la concentración (color por absorbancia, presión de un gas, conductividad) sirve para medirla.</p>
    `,
    cam: { target: [ST.decay + 2.3, 3.0, 0], az: -5, el: 3, dist: 30 }, lit: 'tangent', look: {}, scene: 'decay',
    fig: "La velocidad es una pendiente",
  },
  {
    kicker: '5.2', title: "La ley de velocidad", sub: "se obtiene experimentalmente, con velocidades iniciales",
    body: `
      <p class="lede">Una <b>ley de velocidad</b> da la velocidad en función de las concentraciones de los reactivos: velocidad = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>.</p>
      <p><i>m</i> y <i>n</i> son los <b>órdenes</b> respecto a cada reactivo; su suma es el orden global. <i>k</i> es la <b>constante de velocidad</b>: fija a una temperatura, mayor a una temperatura más alta. Los órdenes se deben medir: en una reacción global no tienen que coincidir con los coeficientes.</p>
      <p><b>El método de las velocidades iniciales.</b> Para 2 NO + ${O2} → 2 ${NO2}, velocidad = −Δ[${O2}]/Δ<i>t</i>, medida justo al inicio (las tangentes en <i>t</i> = 0):</p>
      <table class="data">
        <tr><th>ensayo</th><th>[NO]<sub>0</sub> (M)</th><th>[${O2}]<sub>0</sub> (M)</th><th>velocidad inicial (M/s)</th></tr>
        ${TR.map(([a, b], i) => `<tr><td>${i + 1}</td><td>${a.toFixed(3)}</td><td>${b.toFixed(3)}</td><td>${sci(R0[i], 1)}</td></tr>`).join('')}
      </table>
      <p>Ensayos 1 → 2: [NO] se duplica, [${O2}] no cambia, y la velocidad aumenta ×${(R0[1] / R0[0]).toFixed(0)} = 2<sup>${M.ORDER_M}</sup>. Entonces la reacción es de segundo orden en NO. Ensayos 1 → 3: [${O2}] se duplica y la velocidad se duplica: primer orden en ${O2}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= k[\mathrm{NO}]^2[\mathrm{O_2}] \\ k &= \frac{${sciT(R0[0], 1)}}{(0.010)^2(0.010)} \\ &= ${sciT(kUnits, 1)}\ \mathrm{M^{-2}\,s^{-1}}\end{aligned}`)}</div>
      <p>Las unidades de <i>k</i> hacen que la velocidad resulte en M/s. Indican el orden global: M/s para orden cero, s<sup>−1</sup> para primero, M<sup>−1</sup> s<sup>−1</sup> para segundo, M<sup>−2</sup> s<sup>−1</sup> para tercero. En la figura, las barras muestran la velocidad de cada ensayo en este momento: todas bajan a medida que se consumen los reactivos.</p>
    `,
    cam: { target: [ST.initial + 0.9, 2.8, 0], az: -4, el: 3, dist: 45 }, lit: 'tangents0', look: {}, scene: 'initial',
    fig: "Tres ensayos, tres velocidades iniciales",
  },
  {
    kicker: '5.3', title: "Concentración en el tiempo", sub: "leyes de velocidad integradas, vida media y la prueba de la línea recta",
    body: `
      <p class="lede">Cada orden simple da [A] como función del tiempo. Una forma de graficar los datos da una línea recta, y eso indica el orden.</p>
      <table class="data">
        <tr><th></th><th>cero</th><th>primero</th><th>segundo</th></tr>
        <tr><td>velocidad</td><td><i>k</i></td><td><i>k</i>[A]</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>[A] en <i>t</i></td><td>[A]<sub>0</sub> − <i>kt</i></td><td>ln[A] = ln[A]<sub>0</sub> − <i>kt</i></td><td>1/[A] = 1/[A]<sub>0</sub> + <i>kt</i></td></tr>
        <tr><td>gráfica recta</td><td>[A] vs <i>t</i></td><td>ln[A] vs <i>t</i></td><td>1/[A] vs <i>t</i></td></tr>
        <tr><td>pendiente</td><td>−<i>k</i></td><td>−<i>k</i></td><td>+<i>k</i></td></tr>
      </table>
      <p>Los datos de ${N2O5} de 5.1, graficados de tres formas: solo ln[A] contra <i>t</i> es una recta, así que la descomposición es de primer orden, y la pendiente es −<i>k</i> = −${sci(M.kD, 2)} s<sup>−1</sup>.</p>
      <p><b>Vida media.</b> En una reacción de primer orden el tiempo en que la concentración se reduce a la mitad es el mismo a cualquier concentración:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_{1/2} &= \frac{\ln 2}{k} = \frac{0.693}{${sciT(M.kD)}\ \mathrm{s^{-1}}} \\ &= ${D.half}\ \mathrm{s}\end{aligned}`)}</div>
      <p>${D.tmax} s son ${D.tmax / D.half} vidas medias, así que ${D.A0.toFixed(3)} M baja a ${D.A0.toFixed(3)}/2<sup>${D.tmax / D.half}</sup> = ${+M.A(D.tmax).toPrecision(3)} M. El decaimiento radiactivo también es de primer orden. En orden cero y segundo, la vida media cambia a medida que [A] baja.</p>
      <p><b>Ejemplo.</b> [${N2O5}] después de ${D.later} s: ln[A] = ln ${D.A0.toFixed(3)} − (${sci(M.kD)})(${D.later}) = ${f(Math.log(LATER), 3)}, así que [A] = ${LATER.toFixed(4)} M.</p>
    `,
    cam: { target: [ST.plots, 2.6, 0], az: -3, el: 3, dist: 58 }, lit: 'lnplot', look: {}, scene: 'plots',
    fig: "¿Cuál gráfica es una recta?",
  },
  {
    kicker: '5.4', title: "Reacciones elementales", sub: "una colisión, una ley de velocidad que puedes escribir",
    body: `
      <p class="lede">Una <b>reacción elemental</b> es un único evento molecular: una molécula que se descompone, o dos que chocan. Su ley de velocidad se deduce de su ecuación.</p>
      <p>Dos moléculas solo pueden reaccionar cuando se encuentran, y el número de encuentros A–B por segundo es proporcional a [A] × [B]. En la figura cada pareja A–B es una línea, roja cuando las dos están cerca: si duplicas A, las parejas se duplican de ${M.PAIRS.left[0] * M.PAIRS.left[1]} a ${M.PAIRS.right[0] * M.PAIRS.right[1]}, y los encuentros también, en promedio.</p>
      <table class="data">
        <tr><th>paso elemental</th><th>molecularidad</th><th>ley de velocidad</th></tr>
        <tr><td>A → productos</td><td>unimolecular</td><td><i>k</i>[A]</td></tr>
        <tr><td>A + B → productos</td><td>bimolecular</td><td><i>k</i>[A][B]</td></tr>
        <tr><td>2 A → productos</td><td>bimolecular</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>A + B + C → productos</td><td>termolecular</td><td><i>k</i>[A][B][C]</td></tr>
      </table>
      <p>Solo en un paso elemental, los exponentes son los coeficientes. Es raro que tres partículas se encuentren a la vez, así que los pasos termoleculares son raros; los de cuatro no se conocen.</p>
      <p>Un paso unimolecular no necesita pareja: cada molécula tiene la misma probabilidad de reaccionar en cada segundo, así que el número que reacciona es proporcional a cuántas hay. Por eso el recipiente de ${N2O5} en 5.1 decae con orden uno.</p>
    `,
    cam: { target: [ST.pairs, 2.6, 0], az: 6, el: 10, dist: 36 }, lit: 'pairsR', look: {}, scene: 'pairs',
    fig: "Cada par A–B podría chocar",
  },
  {
    kicker: '5.5', title: "El modelo de colisiones", sub: "con suficiente fuerza y la orientación correcta",
    body: `
      <p class="lede">Una colisión produce productos solo si las moléculas se encuentran con la <b>orientación</b> correcta y con al menos la <b>energía de activación</b>, <i>E</i><sub>a</sub>, entre ambas.</p>
      <p>En NO + O<sub>3</sub> → ${NO2} + ${O2}, el N del NO debe golpear un O terminal del ozono. La figura lo intenta tres veces: primero el extremo O, rebota; primero el extremo N pero lento, rebota; primero el extremo N y rápido, un O se traslada. La mayoría de las colisiones en un gas fallan.</p>
      <p><b>Las energías se dispersan.</b> A cualquier temperatura las moléculas tienen un intervalo de energías cinéticas, la <b>distribución de Maxwell–Boltzmann</b> (abajo). Solo la cola en <i>E</i><sub>a</sub> o por encima (roja) puede reaccionar.</p>
      <table class="data">
        <tr><th><i>T</i></th><td>${M.MB.T1} K</td><td>${M.MB.T2} K</td></tr>
        <tr><th>fracción con <i>E</i> ≥ ${M.MB.Ea} kJ/mol</th><td>${M.FRAC.T1.toFixed(3)}</td><td>${M.FRAC.T2.toFixed(3)}</td></tr>
      </table>
      <p>Al calentar, la curva se aplana y se desplaza a la derecha; el área bajo ella sigue siendo 1. Un aumento de ${M.MB.T2 - M.MB.T1} K da ${(M.FRAC.T2 / M.FRAC.T1).toFixed(1)} veces más moléculas por encima de la barrera aquí: un pequeño cambio de temperatura puede cambiar mucho la velocidad. Las colisiones también son más frecuentes, pero ese efecto es mucho menor.</p>
    `,
    cam: { target: [ST.collide, -1.2, 0], az: 0, el: 4, dist: 46 }, lit: 'tail', look: {}, scene: 'collide',
    fig: "Orientación y la cola de energía",
  },
  {
    kicker: '5.6', title: "El perfil de energía de la reacción", sub: "sube la barrera y baja a los productos",
    body: `
      <p class="lede">Un <b>perfil de energía</b> grafica la energía de las moléculas que reaccionan mientras pasan de reactivos a productos.</p>
      <p>En la cima está el <b>estado de transición</b> (o complejo activado, ‡): enlaces a medio romper, a medio formar. No dura más que una vibración y no se puede aislar.</p>
      <p>La subida de los reactivos a la cima es <i>E</i><sub>a</sub> = ${M.PROF.Ea} kJ/mol. La bajada de los reactivos a los productos es Δ<i>H</i> = ${f(M.PROF.dH, 0)} kJ/mol: la reacción es exotérmica. La reacción inversa debe subir ${M.PROF.Ea} − (${f(M.PROF.dH, 0)}) = ${M.EaRev} kJ/mol.</p>
      <p>La mayoría de las parejas suben una parte y caen de regreso, como la bola, que lo hace tres veces antes de pasar. Al calentar, más de ellas tienen la energía para llegar a la cima, así que <i>k</i> aumenta. La <b>ecuación de Arrhenius</b> dice cómo:</p>
      <div class="eq">${tex(String.raw`k = A\,e^{-E_a/RT}`)}</div>
      <p><i>A</i> cuenta las colisiones con la orientación correcta; la exponencial es la fracción con energía suficiente. Cuanto mayor es <i>E</i><sub>a</sub>, menor es <i>k</i> y más depende <i>k</i> de la temperatura. Una gráfica de ln <i>k</i> contra 1/<i>T</i> es una recta de pendiente −<i>E</i><sub>a</sub>/<i>R</i>.</p>
    `,
    cam: { target: [ST.profile, 1.0, 0], az: -4, el: 3, dist: 35 }, lit: 'ea', look: {}, scene: 'profile',
    fig: "Sobre la barrera",
  },
  {
    kicker: '5.7', title: "Mecanismos de reacción", sub: "los pasos que realmente da una reacción",
    body: `
      <p class="lede">La mayoría de las reacciones ocurren en varios pasos elementales. La secuencia es el <b>mecanismo</b>; sus pasos deben sumar la ecuación global.</p>
      <p>Por debajo de unos 500 K, NO<sub>2</sub> + CO → NO + ${CO2} ocurre en dos pasos, que se reproducen en la figura:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mathrm{NO_2 + NO_2} &\to \mathrm{NO_3 + NO} \\ \mathrm{NO_3 + CO} &\to \mathrm{NO_2 + CO_2} \\ \hline \mathrm{NO_2 + CO} &\to \mathrm{NO + CO_2}\end{aligned}`)}</div>
      <p>Suma los pasos y cancela lo que aparece en ambos lados: ${NO3}, y un ${NO2}.</p>
      <p>${NO3} es un <b>intermediario</b>: se forma en un paso y se consume en uno posterior (rojo en la figura). Nunca aparece en la ecuación global.</p>
      <p>Un <b>catalizador</b> es lo contrario: se consume en un paso temprano y se forma de nuevo en uno posterior. Tampoco aparece en la ecuación global, pero está presente desde el inicio.</p>
      <p>Un mecanismo es una hipótesis. Debe sumar la ecuación correcta y concordar con la ley de velocidad medida (5.8); encontrar un intermediario lo respalda. La concordancia hace plausible un mecanismo, nunca comprobado.</p>
    `,
    cam: { target: [ST.mech, 1.3, 0], az: 0, el: 4, dist: 38 }, lit: 'intermediate', look: {}, scene: 'mech',
    fig: "NO₂ + CO, paso a paso",
  },
  {
    kicker: '5.8', title: "Mecanismo y ley de velocidad", sub: "el paso lento marca el ritmo",
    body: `
      <p class="lede">Una reacción no puede ir más rápido que su paso más lento: el <b>paso determinante de la velocidad</b>. Cuando ese es el primer paso, la ley de velocidad es la del propio paso lento.</p>
      <p>Para NO<sub>2</sub> + CO, el paso 1 es lento y elemental, así que la ley de velocidad se lee de él:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k_1[\mathrm{NO_2}]^2`)}</div>
      <p>El CO no aparece: solo participa en el paso rápido 2, que consume ${NO3} tan rápido como el paso 1 lo puede producir. La reacción es de segundo orden en ${NO2} y de orden cero en CO, como encuentran los experimentos. A partir de la ecuación global podrías haber supuesto <i>k</i>[${NO2}][CO], lo cual es incorrecto.</p>
      <p><b>Ejemplo.</b> Con <i>k</i><sub>1</sub> = ${MK} M<sup>−1</sup> s<sup>−1</sup> y [${NO2}] = ${MR.no2.toFixed(2)} M, velocidad = ${MK} × ${MR.no2.toFixed(2)}<sup>2</sup> = ${MECH_RATE.toFixed(3)} M/s, ya sea que [CO] sea ${MR.co.toFixed(2)} M o el doble. Si duplicas [${NO2}], se vuelve ${(4 * MECH_RATE).toFixed(3)} M/s.</p>
      <p>Una ley de velocidad en términos de un intermediario no está terminada: los intermediarios no se pueden fijar en el laboratorio. Cuando el paso lento viene después y usa un intermediario, mira 5.9.</p>
    `,
    cam: { target: [ST.mech, 0.8, 0], az: 0, el: 4, dist: 41 }, lit: 'step1', look: {}, scene: 'mech',
    fig: "El paso 1 es el cuello de botella",
  },
  {
    kicker: '5.9', title: "La aproximación del preequilibrio", sub: "un equilibrio rápido antes del paso lento",
    body: `
      <p class="lede">Cuando un paso rápido y reversible va antes del lento, el primer paso llega al equilibrio, y ese equilibrio fija la concentración del intermediario.</p>
      <p>Un mecanismo para 2 NO + ${O2} → 2 ${NO2}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (fast):}\ \ \mathrm{NO + NO} \rightleftharpoons \mathrm{N_2O_2} \\ &\text{2 (slow):}\ \ \mathrm{N_2O_2 + O_2} \to \mathrm{2\,NO_2}\end{aligned}`)}</div>
      <p>El paso lento da velocidad = <i>k</i><sub>2</sub>[${N2O2}][${O2}], pero ${N2O2} es un intermediario. El paso 1 va y viene muchas veces por cada paso por el 2 (la bola), así que las velocidades directa e inversa son iguales:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}k_1[\mathrm{NO}]^2 &= k_{-1}[\mathrm{N_2O_2}] \\ [\mathrm{N_2O_2}] &= K_1[\mathrm{NO}]^2,\ \ K_1 = k_1/k_{-1} \\ \text{rate} &= k_2K_1[\mathrm{NO}]^2[\mathrm{O_2}]\end{aligned}`)}</div>
      <p>Esa es la ley de velocidad medida en 5.2, con <i>k</i> = <i>k</i><sub>2</sub><i>K</i><sub>1</sub>. Con <i>K</i><sub>1</sub> = ${M.PRE.K1} M<sup>−1</sup> y <i>k</i><sub>2</sub> = ${M.PRE.k2} M<sup>−1</sup> s<sup>−1</sup>, <i>k</i> = ${sci(M.PRE_KOBS, 1)} M<sup>−2</sup> s<sup>−1</sup>.</p>
      <p>Un solo paso termolecular, 2 NO + ${O2} → 2 ${NO2}, daría la misma ley de velocidad. La ley de velocidad por sí sola no permite decidir entre ellos.</p>
    `,
    cam: { target: [ST.pre, 0.5, 0], az: -4, el: 3, dist: 35 }, lit: 'preBall', look: {}, scene: 'pre',
    fig: "De ida y vuelta, y luego adelante",
  },
  {
    kicker: '5.10', title: "Perfiles de energía de varios pasos", sub: "una cima por paso, un valle por intermediario",
    body: `
      <p class="lede">El perfil de energía de un mecanismo tiene una barrera por cada paso elemental y un valle por cada intermediario.</p>
      <p>Para NO<sub>2</sub> + CO: la primera cima es el paso 1, y su punto más alto es el primer estado de transición. El valle es ${NO3} + NO + CO, la etapa intermedia. La segunda cima es el paso 2.</p>
      <p>La <i>E</i><sub>a</sub> de cada paso se mide desde el valle inmediatamente anterior. La del paso 1 es mayor, así que el paso 1 es más lento: <b>el paso determinante de la velocidad tiene la mayor energía de activación</b>.</p>
      <p>El Δ<i>H</i> global es productos menos reactivos, sea cual sea el camino. A partir de las entalpías de formación:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= (${M.HF.NO} + (${M.HF.CO2})) \\ &\quad - (${M.HF.NO2} + (${M.HF.CO})) \\ &= ${M.MULTI_DH.toFixed(1)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>Cómo leer un perfil: cuenta las cimas para saber el número de pasos; los valles entre ellas son intermediarios; la barrera más alta indica el paso lento; los niveles de los extremos dan el signo de Δ<i>H</i>.</p>
    `,
    cam: { target: [ST.multi, -0.6, 0], az: -4, el: 3, dist: 35 }, lit: 'ea1', look: {}, scene: 'multi',
    fig: "Dos pasos, dos barreras",
  },
  {
    kicker: '5.11', title: "Catálisis", sub: "un nuevo camino con una barrera menor",
    body: `
      <p class="lede">Un <b>catalizador</b> acelera una reacción dándole un nuevo mecanismo con una energía de activación menor. Se consume en un paso y se forma de nuevo en uno posterior, así que no se agota.</p>
      <p>El peróxido de hidrógeno se descompone lentamente, 2 ${H2O2} → 2 ${H2O} + ${O2}. Los iones yoduro lo aceleran:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (slow):}\ \ \mathrm{H_2O_2 + I^-} \to \mathrm{H_2O + IO^-} \\ &\text{2 (fast):}\ \ \mathrm{H_2O_2 + IO^-} \to \mathrm{H_2O + O_2 + I^-}\end{aligned}`)}</div>
      <p>El I<sup>−</sup> entra y vuelve a salir; el IO<sup>−</sup> es un intermediario. La ley de velocidad, del paso lento, es <i>k</i>[${H2O2}][I<sup>−</sup>]: un catalizador puede aparecer en la ley de velocidad, aunque no en la ecuación global.</p>
      <p><i>E</i><sub>a</sub> baja de unos ${M.CAT.Ea} a unos ${M.CAT.EaCat} kJ/mol. A ${M.CAT.T} K, sin cambiar nada más, <i>e</i><sup>Δ<i>E</i><sub>a</sub>/<i>RT</i></sup> hace que <i>k</i> sea unas ${sci(M.SPEEDUP, 0)} veces mayor. Los niveles inicial y final no se mueven, así que Δ<i>H</i> (${M.CAT.dH} kJ) no cambia, y tampoco el equilibrio que alcanza la reacción. Las reacciones directa e inversa se aceleran por igual.</p>
      <p><b>Tipos de catálisis.</b> En la catálisis <b>ácido–base</b>, un reactivo gana o pierde un protón, lo que le permite reaccionar más rápido. En la catálisis <b>superficial</b> (un metal, por ejemplo), los reactivos se unen a una superficie, lo que forma un nuevo intermediario o los junta con la orientación correcta. Las <b>enzimas</b> unen los reactivos en un sitio activo y funcionan de estas mismas formas.</p>
    `,
    cam: { target: [ST.cat, -1.1, 0], az: -4, el: 3, dist: 35 }, lit: 'catpath', look: {}, scene: 'cat',
    fig: "Un camino más bajo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const decay = s => M.decayT(M.clk(s, 'decay'));
export const PLATES = {
  box: { text: `Cada bola negra es una molécula de ${N2O5}. Cada una que se descompone deja dos ${NO2} (azul) y, por cada dos, un ${O2} (gris). Cada molécula tiene la misma probabilidad de reaccionar en cada segundo, así que el número que reacciona es proporcional al número que queda: primer orden.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`${N2O5} left`, `${(100 * M.A(t) / D.A0).toFixed(1)}%`], ['half-life', `${D.half} s`]]; } },
  reactant: { text: `[${N2O5}] contra el tiempo: se reduce a la mitad cada ${D.half} s, cada vez más despacio.`, facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`[${N2O5}]`, `${M.A(t).toFixed(4)} M`]]; } },
  products: { text: `[${NO2}] (azul) aumenta el doble de rápido de lo que disminuye [${N2O5}]; [${O2}] (gris), la mitad de rápido. Juntas muestran la relación 4 : 1 de la ecuación.`, facts: s => { const t = decay(s); return [[`[${NO2}]`, `${M.NO2(t).toFixed(4)} M`], [`[${O2}]`, `${M.O2(t).toFixed(4)} M`]]; } },
  tangent: { text: `La tangente a [${N2O5}] en este instante. Su pendiente, un número negativo, es Δ[${N2O5}]/Δt ahora: la rapidez instantánea con la que se consume ${N2O5}.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], ['slope', `${sci(-M.useRate(t))} M/s`], [`rapidez de formación de ${NO2}`, `${sci(2 * M.useRate(t))} M/s`], ["velocidad de reacción", `${sci(M.useRate(t) / 2)} M/s`]]; } },
  trials: { text: `[${O2}] en tres mezclas de NO y ${O2}. El ensayo 2 empieza con el doble de NO que el ensayo 1; el ensayo 3, con el doble de ${O2}.`, facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map((_, i) => [`ensayo ${i + 1}, [${O2}]`, `${M.o2At(i, t).toFixed(4)} M`]); } },
  tangents0: { text: "Las tangentes en t = 0. Sus pendientes son menos las rapideces iniciales, medidas antes de que cambien las concentraciones: así se conocen con exactitud las concentraciones iniciales de cada ensayo.", facts: () => R0.map((r, i) => [`trial ${i + 1}`, `${sci(r, 1)} M/s`]) },
  bars: { text: `La rapidez de cada ensayo, k[NO]²[${O2}], mientras avanza la reacción; la recta marca su rapidez inicial. Todas las rapideces disminuyen al consumirse los reactivos, por eso se comparan las rapideces iniciales.`,
    facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map(([no0, o20], i) => { const o = M.o2At(i, t), no = no0 - 2 * (o20 - o); return [`trial ${i + 1}`, `${sci(M.INIT.k * no * no * o, 1)} M/s`]; }); } },
  aplot: { text: `[A] contra t: curva. Cada ${D.half} s se reduce a la mitad, señal de un decaimiento de primer orden.`, facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['t', `${t.toFixed(0)} s`], ['[A]', `${M.A(t).toFixed(4)} M`]]; } },
  lnplot: { text: "ln[A] contra t: una recta, así que la reacción es de primer orden. Su pendiente es −k.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['ln[A]', f(Math.log(M.A(t)), 3)], ['slope', `−${sci(M.kD)} s⁻¹`]]; } },
  invplot: { text: "1/[A] contra t: curva hacia arriba. Una reacción de segundo orden daría aquí una recta.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['1/[A]', `${(1 / M.A(t)).toFixed(1)} M⁻¹`]]; } },
  pairsL: { text: `${M.PAIRS.left[0]} A y ${M.PAIRS.left[1]} B: ${M.PAIRS.left[0] * M.PAIRS.left[1]} pares A–B. Una línea se pone roja mientras su par está lo bastante cerca para chocar.`, facts: () => [['pairs', `${M.PAIRS.left[0] * M.PAIRS.left[1]}`]] },
  pairsR: { text: `El doble de A: ${M.PAIRS.right[0] * M.PAIRS.right[1]} pares, es decir, el doble de colisiones en promedio. Rapidez = k[A][B].`, facts: () => [['pairs', `${M.PAIRS.right[0] * M.PAIRS.right[1]}`], ["razón respecto al recuadro izquierdo", `${(M.PAIRS.right[0] * M.PAIRS.right[1]) / (M.PAIRS.left[0] * M.PAIRS.left[1])}`]] },
  o3: { text: "Ozono, angular. Sus átomos de oxígeno de los extremos están débilmente unidos: el NO puede quitar uno si choca con su extremo de N y con suficiente fuerza.", facts: () => [['reaction', "NO + O₃ → NO₂ + O₂"]] },
  no: { text: "Monóxido de nitrógeno. La flecha es su velocidad: corta es lenta. Solo el tercer intento tiene la orientación y la energía necesarias.", facts: s => [["este intento", { wrong: "orientación incorrecta", slow: "energía insuficiente", good: 'reacts' }[M.collTry(M.clk(s, 'collide')).kind]]] },
  mbcurve: { text: "Cuántas moléculas tienen cada energía cinética. Las curvas tenues son de 300 K (más alta) y 400 K (más plana, más a la derecha); la oscura se mueve entre ellas. El área bajo cada una es 1.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["energía más probable", `${(M.RT(T) / 2).toFixed(2)} kJ/mol`]]; } },
  tail: { text: "Las moléculas con al menos Eₐ. Un pequeño aumento de temperatura hace mucho mayor esta cola.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["fracción ≥ Eₐ", M.above(M.MB.Ea, T).toFixed(3)]]; } },
  eaLine: { text: "La energía de activación: la energía mínima que necesita una colisión para reaccionar. No cambia con la temperatura.", facts: () => [['Eₐ', `${M.MB.Ea} kJ/mol`]] },
  curve: { text: "La energía del par que reacciona a lo largo de la reacción. El máximo es el estado de transición.", facts: () => [['Eₐ', `${M.PROF.Ea} kJ/mol`], ['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ea: { text: "La energía de activación: desde el nivel de los reactivos hasta el estado de transición. Cuanto mayor es, más lenta es la reacción.", facts: () => [["Eₐ (directa)", `${M.PROF.Ea} kJ/mol`], ["Eₐ (inversa)", `${M.EaRev} kJ/mol`]] },
  dh: { text: "ΔH: nivel de los productos menos el de los reactivos. Negativo: exotérmica. No afecta la rapidez.", facts: () => [['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ball: { text: "Un par que reacciona. La mayoría sube un poco y vuelve a caer; uno con energía suficiente cruza la cima.", facts: () => [["necesita al menos", `${M.PROF.Ea} kJ/mol`]] },
  nitro: { text: `Dos moléculas de ${NO2}. En el paso 1, un O pasa de una a la otra: ${NO3} + NO.`, facts: () => [["paso 1", "NO₂ + NO₂ → NO₃ + NO"]] },
  co: { text: `El CO espera durante el paso 1. En el paso 2 toma un O de ${NO3}, se convierte en ${CO2} y deja ${NO2}.`, facts: () => [["paso 2", "NO₃ + CO → NO₂ + CO₂"]] },
  intermediate: { text: `${NO3}, el intermediario: se forma en el paso 1, se consume en el paso 2 y no aparece en la ecuación global.`, facts: s => [['now', M.mechStep(M.mechT(M.clk(s, 'mech'))) === 1 ? "paso 1" : M.mechStep(M.mechT(M.clk(s, 'mech'))) === 3 ? 'done' : "con NO₃ presente"]] },
  step1: { text: "El paso lento. Su ley de rapidez, k₁[NO₂]², es la ley de rapidez de toda la reacción.", facts: () => [["ley de velocidad", 'k₁[NO₂]²'], ["orden en CO", '0']] },
  step2: { text: "El paso rápido: consume el NO₃ en cuanto el paso 1 lo produce, así que no afecta la rapidez.", facts: () => [["ley de velocidad del paso", 'k₂[NO₃][CO]']] },
  preCurve: { text: "Una primera barrera baja (el paso rápido y reversible), un valle poco profundo (N₂O₂ + O₂) y una segunda barrera alta (el paso lento).", facts: () => [['K₁', `${M.PRE.K1} M⁻¹`], ['k₂', `${M.PRE.k2} M⁻¹ s⁻¹`]] },
  preBall: { text: "El sistema cruza la primera barrera de ida y vuelta muchas veces antes de cruzar la segunda una vez: el paso 1 permanece en equilibrio.", facts: s => { const t = M.preT(M.clk(s, 'pre')), [a, b] = M.crossings(M.PRE_WAY, 1.7, t); return [["paso 1, directo", `${a}`], ["paso 1, inverso", `${b}`], ["paso 2", `${M.crossings(M.PRE_WAY, 4.6, t)[0]}`]]; } },
  multiCurve: { text: "Dos jorobas: dos pasos elementales. El valle entre ellas es la etapa intermedia, NO₃ + NO + CO.", facts: () => [['steps', '2'], ['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  ea1: { text: "La energía de activación del paso 1, desde los reactivos: la mayor, así que el paso 1 determina la rapidez.", facts: () => [["ley de velocidad", 'k[NO₂]²']] },
  ea2: { text: "La energía de activación del paso 2, medida desde el valle del intermediario: menor, así que el paso 2 es rápido.", facts: () => [["paso 2", "NO₃ + CO → NO₂ + CO₂"]] },
  multiDH: { text: "El ΔH global, a partir de las entalpías de formación. Es el mismo por cualquier camino.", facts: () => [['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  multiBall: { text: "El sistema cruza ambas barreras, en orden, una vez cada una.", facts: () => [] },
  uncat: { text: "El camino sin catalizador: una barrera alta. La bola negra lo intenta y cae de vuelta.", facts: () => [['Eₐ', `unos ${M.CAT.Ea} kJ/mol`]] },
  catpath: { text: "Con I⁻: dos barreras más bajas, una por cada paso del nuevo mecanismo. La bola roja las supera.", facts: () => [["Eₐ (paso lento)", `unos ${M.CAT.EaCat} kJ/mol`], ["k mayor por", `about ${sci(M.SPEEDUP, 0)}`]] },
  eaCat: { text: "Las barreras con y sin catalizador. El catalizador reduce la Eₐ; los niveles inicial y final quedan donde estaban.", facts: () => [['without', `${M.CAT.Ea} kJ/mol`], ["con I⁻", `${M.CAT.EaCat} kJ/mol`]] },
  catDH: { text: "El ΔH queda fijado por los niveles inicial y final: un catalizador no lo cambia.", facts: () => [['ΔH', `${M.CAT.dH} kJ`]] },
};
