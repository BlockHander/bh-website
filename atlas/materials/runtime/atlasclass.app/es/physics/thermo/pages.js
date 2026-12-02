// The chapter, page by page (AP Physics 2, Unit 9: thermodynamics): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 0) => (x > 1e-9 ? '+' : '') + f(x, n);                           // with its sign either way
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 5.74 × 10⁻²³ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const L = x => `${x.toFixed(1)} L`;
const P = M.PIST, PR = Object.fromEntries(M.PROC.map(p => [p.key, p]));

export const PAGES = [
  {
    kicker: "Capítulo 16", title: "Termodinámica", sub: "gases, calor y entropía",
    body: `
      <p class="lede">Un gas es una multitud de átomos que vuelan en línea recta y rebotan unos con otros y en las paredes. Todo lo que hace un gas, desde el empuje que ejerce sobre un pistón hasta la forma en que se calienta y se enfría, viene de ese movimiento.</p>
      <p>En el cilindro, el calor fluye hacia un gas bajo un pistón con peso. Sus átomos se aceleran, el gas se expande y levanta el peso, y en la gráfica su estado se desliza por una línea de presión constante. Una parte del calor fue al movimiento de los átomos; el resto volvió a salir como trabajo al levantar el pistón.</p>
      <p>Este capítulo construye la termodinámica desde los átomos: de dónde vienen la presión y la temperatura, la ley de los gases ideales, cómo fluye el calor, la contabilidad de calor y trabajo de la primera ley, el calor específico y la conducción, y por qué el calor solo fluye en un sentido.</p>`,
    cam: { target: [ST.piston - 0.6, 0.3, 0], az: 10, el: 9, dist: 42 }, lit: 'pvPath', look: {}, scene: 'piston',
    fig: "Entra calor, sale trabajo",
  },
  {
    kicker: '16.1', title: "Teoría cinética de la presión", sub: "un empujón por cada rebote",
    body: `
      <p class="lede">Los átomos de un gas se mueven en todas direcciones a la vez. Cada vez que uno choca con una pared, rebota, y la pared siente un pequeño empujón. La presión de un gas son miles de millones de esos empujones, en cada instante.</p>
      <p>Toma un átomo de masa <i>m</i> que choca de frente con una pared a rapidez <i>v</i><sub><i>x</i></sub> y rebota directamente hacia atrás, una colisión elástica. Su cantidad de movimiento perpendicular a la pared se invierte, de +<i>mv</i><sub><i>x</i></sub> a −<i>mv</i><sub><i>x</i></sub>. La cantidad de movimiento se conserva, así que la pared gana lo que perdió el átomo:</p>
      <div class="eq">${tex(String.raw`\Delta p_\text{wall} = 2mv_x`)}</div>
      <p>La fuerza sobre la pared es la cantidad de movimiento que gana por unidad de tiempo, sumada sobre todos los átomos que chocan con ella. Repartida sobre el área de la pared, es la presión:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>Los átomos más rápidos dan a cada empujón más cantidad de movimiento <i>y</i> chocan más a menudo, así que la presión sube con la rapidez. Más átomos en la caja significa más choques, y también más presión.</p>
      <p>La presión no está solo en las paredes. Una superficie colocada en cualquier parte del gas recibe choques por ambos lados, así que la presión existe en todo el gas.</p>
      <p><b>Ejemplo.</b> Un átomo de argón (<i>m</i> = ${sci(M.M_AR)} kg) a ${f(M.V_KIN, 0)} m/s choca de frente con una pared. Le da a la pared</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta p &= 2(${tsci(M.M_AR)})(${f(M.V_KIN, 0)}) \\ &= ${tsci(M.DP_KIN)}\ \text{kg}\cdot\text{m/s}\end{aligned}`)}</div>
      <p>El átomo seguido en la figura choca con la pared derecha ${M.KIN_HITS} veces en cada vuelta; los otros átomos añaden sus propios empujones, más cortos los de los más lentos.</p>`,
    cam: { target: [ST.kin - 1.0, -0.1, 0], az: 18, el: 12, dist: 25 }, lit: 'wall', look: {}, scene: 'kin',
    fig: "Átomos que chocan con una pared",
  },
  {
    kicker: '16.2', title: "Teoría cinética de la temperatura", sub: "la energía cinética promedio de los átomos",
    body: `
      <p class="lede">La temperatura mide qué tan rápido se mueven los átomos de un gas. Más exactamente, la temperatura absoluta <i>T</i> es proporcional a la energía cinética promedio de los átomos:</p>
      <div class="eq">${tex(String.raw`K_\text{avg} = \tfrac{3}{2}k_BT = \tfrac{1}{2}mv_\text{rms}^2`)}</div>
      <p><i>k</i><sub>B</sub> = ${sci(M.KB)} J/K es la constante de Boltzmann, y <i>T</i> está en kelvin. <i>v</i><sub>rms</sub>, la <b>rapidez cuadrática media</b>, es la raíz cuadrada del promedio de <i>v</i><sup>2</sup>: la rapidez que tendría un átomo con la energía cinética promedio.</p>
      <p><b>Ejemplo.</b> Argón a ${M.MB.T1} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_\text{avg} &= \tfrac{3}{2}(${tsci(M.KB)})(${M.MB.T1}) \\ &= ${tsci(M.kAvg(M.MB.T1))}\ \text{J} \\ v_\text{rms} &= \sqrt{\frac{2K_\text{avg}}{m}} \\ &= \sqrt{\frac{2(${tsci(M.kAvg(M.MB.T1))})}{${tsci(M.M_AR)}}} \\ &= ${f(M.vrms(M.MB.T1), 0)}\ \text{m/s}\end{aligned}`)}</div>
      <p>Ningún átomo conserva una rapidez por mucho tiempo: las colisiones intercambian energía entre todos continuamente. En cada instante las rapideces se reparten según la <b>distribución de Maxwell–Boltzmann</b>: unos pocos átomos casi quietos, la mayoría cerca del medio y una larga cola de rápidos.</p>
      <p>Si calientas el gas, toda la curva se desplaza hacia rapideces mayores. Su pico se mueve a la derecha y baja, y se ensancha. El área bajo ella, el número de átomos, no cambia. A ${M.MB.hi} K, tres veces ${M.MB.T1} K, <i>v</i><sub>rms</sub> es √3 veces mayor: ${f(M.vrms(M.MB.hi), 0)} m/s.</p>
      <p>A una misma temperatura todos los gases tienen la misma <i>K</i><sub>prom</sub>, así que los átomos más ligeros se mueven más rápido: la <i>v</i><sub>rms</sub> del helio es ${f(M.RMS_HE, 2)} veces la del argón, porque los átomos de argón tienen diez veces más masa.</p>`,
    cam: { target: [ST.mb - 0.5, -0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'mbHot', look: {}, scene: 'mb',
    fig: "La dispersión de las rapideces",
  },
  {
    kicker: '16.3', title: "La ley de los gases ideales", sub: "PV = nRT",
    body: `
      <p class="lede">Un <b>gas ideal</b> es el modelo más sencillo de un gas, y los gases reales lo siguen bien a menos que sean muy densos o estén casi tan fríos como para condensarse. Supone que</p>
      <ul><li>los átomos se mueven en direcciones al azar con una dispersión de rapideces;</li><li>el volumen propio de los átomos es despreciable frente al volumen del gas;</li><li>las colisiones, entre ellos y con las paredes, son elásticas;</li><li>los átomos ejercen fuerzas entre sí solo mientras chocan.</li></ul>
      <p>Para un gas así, la presión, el volumen y la temperatura están ligados por la <b>ley de los gases ideales</b>:</p>
      <div class="eq">${tex(String.raw`PV = nRT = Nk_BT`)}</div>
      <p><i>n</i> es la cantidad en moles y <i>R</i> = ${M.R} J/(mol·K); o bien <i>N</i> es el número de átomos y <i>k</i><sub>B</sub> es la constante de Boltzmann. (<i>N</i> = <i>nN</i><sub>A</sub>, y <i>R</i> = <i>N</i><sub>A</sub><i>k</i><sub>B</sub>.) <i>P</i> en pascales, <i>V</i> en m³ y <i>T</i> en kelvin.</p>
      <p><b>Ejemplo.</b> ${f(M.LAW.n, 3)} mol de gas llena una caja rígida de ${L(M.LAW.V)} (${f(M.LAW.V / 1000, 4)} m³) a 0 °C = ${M.K0} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} = \frac{(${f(M.LAW.n, 3)})(${M.R})(${M.K0})}{${f(M.LAW.V / 1000, 4)}} \\ &= ${tsci(M.lawP(0))}\ \text{Pa}\end{aligned}`)}</div>
      <p>Mantén fijo el volumen y calienta el gas: la presión sube en proporción a la temperatura absoluta, ${f(M.lawP(0) / 1000)} kPa a 0 °C y ${f(M.lawP(100) / 1000)} kPa a 100 °C. Graficados contra <i>T</i> en °C, los puntos quedan sobre una recta. Prolóngala hacia temperaturas más bajas y llega a presión cero en −${M.K0} °C, y lo mismo hace la recta de cualquier otra cantidad de cualquier gas. Esa temperatura es el <b>cero absoluto</b>, 0 K, donde la energía cinética de los átomos sería cero.</p>`,
    cam: { target: [ST.law - 2.0, -0.3, 0], az: 6, el: 6, dist: 39 }, lit: 'zero', look: {}, scene: 'law',
    fig: "Presión contra temperatura",
  },
  {
    kicker: '16.4', title: "Transferencia de energía térmica y equilibrio", sub: "de lo caliente a lo frío, hasta que las temperaturas se igualan",
    body: `
      <p class="lede">Cuando dos objetos a distinta temperatura están en contacto térmico, la energía pasa del más caliente al más frío. La energía transferida de ese modo, por una diferencia de temperatura, es <b>calor</b>, <i>Q</i>.</p>
      <p>Puede ir de tres maneras:</p>
      <ul><li><b>Conducción:</b> los átomos en contacto chocan y, en promedio, los más rápidos ceden energía a los más lentos. En los sólidos, en una superficie de contacto.</li><li><b>Convección:</b> un fluido caliente se mueve y se lleva su energía, como el aire caliente que sube de un calentador.</li><li><b>Radiación:</b> ondas electromagnéticas llevan la energía, sin necesidad de ningún material en medio. La luz del Sol que calienta la Tierra.</li></ul>
      <p>El calor fluye de lo caliente a lo frío de forma espontánea, y nunca al revés por sí solo. Los átomos intercambian energía en ambos sentidos todo el tiempo; pero hay muchísimas más maneras de que la energía se reparta por igual que de que se quede concentrada en el objeto más caliente, así que el reparto uniforme es, con mucho, el estado más probable.</p>
      <p>Cuando las temperaturas son iguales, los dos objetos están en <b>equilibrio térmico</b>. La energía sigue pasando de un lado a otro en las colisiones, pero por igual en ambos sentidos: no hay transferencia <i>neta</i> y las dos temperaturas se mantienen.</p>
      <p><b>Ejemplo.</b> Dos bloques del mismo metal y de la misma masa, a ${M.EQ.TA} °C y a ${M.EQ.TB} °C, se juntan. Cada grado que pierde uno lo gana el otro, así que se encuentran a la mitad, a ${M.T_EQ} °C. El calor fluye más rápido al principio, cuando la diferencia es mayor, y se frena al acercarse las temperaturas.</p>`,
    cam: { target: [ST.equil + 0.4, -0.5, 0], az: 8, el: 8, dist: 34 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "Dos bloques llegan a una misma temperatura",
  },
  {
    kicker: '16.5', title: "La primera ley de la termodinámica", sub: "ΔU = Q + W",
    body: `
      <p class="lede">La <b>energía interna</b> <i>U</i> de un sistema es la energía cinética y potencial total de sus átomos y moléculas. Los átomos de un gas ideal no ejercen fuerzas entre sí entre una colisión y otra, así que no tiene energía potencial interna; para un gas ideal monoatómico</p>
      <div class="eq">${tex(String.raw`U = \tfrac{3}{2}nRT = \tfrac{3}{2}Nk_BT`)}</div>
      <p>Hay dos maneras de cambiar la energía interna de un gas: calentarlo o hacer trabajo sobre él. Esa es la <b>primera ley de la termodinámica</b>, la conservación de la energía:</p>
      <div class="eq">${tex(String.raw`\Delta U = Q + W`)}</div>
      <p><i>Q</i> es la energía transferida <i>al</i> gas por calentamiento (negativa si sale). <i>W</i> es el trabajo realizado <i>sobre</i> el gas. A presión constante (o promedio),</p>
      <div class="eq">${tex(String.raw`W = -P\,\Delta V`)}</div>
      <p>Cuando el gas se expande empuja el pistón hacia fuera y realiza trabajo sobre su entorno, así que el trabajo realizado sobre él es negativo. Si lo comprimes, <i>W</i> es positivo.</p>
      <p><b>Ejemplo.</b> ${f(P.n, 3)} mol de gas bajo un pistón con peso se mantiene a ${f(P.P / 1000, 0)} kPa mientras se calienta de ${L(P.VA)} a ${L(P.VB)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W &= -(${tsci(P.P, 2)})(${f((P.VB - P.VA) / 1000, 4)}) = ${t(M.W_AB, 0)}\ \text{J} \\ \Delta U &= \tfrac{3}{2}nR\Delta T = \tfrac{3}{2}P\Delta V \\ &= ${t(M.DU_AB, 0)}\ \text{J} \\ Q &= \Delta U - W = ${t(M.DU_AB, 0)} + ${t(-M.W_AB, 0)} \\ &= ${t(M.Q_AB, 0)}\ \text{J}\end{aligned}`)}</div>
      <p>De los ${f(M.Q_AB, 0)} J de calor, ${f(M.DU_AB, 0)} J se quedan en el gas como átomos más rápidos (su temperatura sube de ${f(M.T_A, 0)} K a ${f(M.T_B, 0)} K) y ${f(-M.W_AB, 0)} J salen como trabajo al levantar el peso. Si lo enfrías de regreso hasta A, todos los términos cambian de signo.</p>`,
    cam: { target: [ST.piston - 3.7, -0.6, 0], az: 12, el: 8, dist: 25 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "Calor, trabajo y energía interna",
  },
  {
    kicker: '16.6', title: "Procesos en un diagrama PV", sub: "el área bajo la trayectoria es el trabajo",
    body: `
      <p class="lede">El estado de un gas es un punto en una gráfica de presión contra volumen; un proceso es una trayectoria de un punto a otro. La magnitud del trabajo es el área bajo la trayectoria:</p>
      <div class="eq">${tex(String.raw`|W| = \text{area under the } P\text{–}V \text{ curve}`)}</div>
      <p>Al moverse a la derecha (expansión), el trabajo realizado sobre el gas es negativo; al moverse a la izquierda (compresión), positivo. Las curvas de temperatura constante, las <b>isotermas</b>, son hipérbolas, <i>PV</i> = constante; las isotermas más lejanas del origen son más calientes. Como <i>U</i> = (3/2)<i>PV</i> para un gas monoatómico, ΔU puede leerse en los puntos extremos.</p>
      <p>Cuatro procesos desde el estado A (${f(M.PV.PA, 0)} kPa, ${L(M.PV.VA)}):</p>
      <table class="data">
        <tr><th>proceso</th><th>se mantiene fijo</th><th><i>W</i> (J)</th><th>Δ<i>U</i> (J)</th><th><i>Q</i> (J)</th></tr>
        ${M.PROC.map(p => `<tr><td>${p.name}</td><td>${{ isobaric: "<i>P</i>", isothermal: "<i>T</i>", adiabatic: "<i>Q</i> = 0", isochoric: "<i>V</i>" }[p.key]}</td><td>${f(p.W, 0)}</td><td>${f(p.dU, 0)}</td><td>${f(p.Q, 0)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Isobárico</b> (presión constante): una trayectoria horizontal; <i>W</i> = −<i>P</i>Δ<i>V</i> = −(${f(M.PV.PA, 0)} kPa)(${f((M.PV.VB - M.PV.VA) / 1000, 3)} m³).</li>
      <li><b>Isovolumétrico</b> (volumen constante): una trayectoria vertical sin área, así que <i>W</i> = 0 y Δ<i>U</i> = <i>Q</i>.</li>
      <li><b>Isotérmico</b> (temperatura constante): a lo largo de una isoterma, así que Δ<i>U</i> = 0 y <i>Q</i> = −<i>W</i>: cada joule de trabajo realizado entra como calor.</li>
      <li><b>Adiabático</b> (sin calor, <i>Q</i> = 0): Δ<i>U</i> = <i>W</i>. Al expandirse, el gas realiza trabajo a costa de su propia energía interna y se enfría, así que su trayectoria cae más pronunciadamente que la isoterma.</li></ul>
      <p>Los mismos estados inicial y final pueden unirse con trayectorias distintas, con <i>W</i> y <i>Q</i> diferentes; Δ<i>U</i> depende solo de los estados extremos.</p>`,
    cam: { target: [ST.pv - 0.3, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pvNow', look: {}, scene: 'pv',
    fig: "Cuatro procesos desde un mismo estado",
  },
  {
    kicker: '16.7', title: "Calor específico y conductividad térmica", sub: "cuánto calor lo calienta, qué tan rápido pasa el calor",
    body: `
      <p class="lede">El calor necesario para cambiar la temperatura de un objeto es proporcional a su masa y al cambio de temperatura:</p>
      <div class="eq">${tex(String.raw`Q = mc\,\Delta T`)}</div>
      <p><i>c</i>, el <b>calor específico</b>, es la energía para calentar 1 kg en 1 K (o 1 °C). Es una propiedad del material, la misma para cualquier muestra de él; aquí se toma como constante con la temperatura.</p>
      <table class="data">
        <tr><th>material</th>${Object.keys(M.C_SP).map(k => `<td>${k}</td>`).join('')}</tr>
        <tr><th><i>c</i> (J/(kg·K))</th>${Object.values(M.C_SP).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p><b>Ejemplo.</b> ${f(M.HEAT.Q / 1000, 1)} kJ entran en ${f(M.HEAT.m, 3)} kg de cada uno, agua y aluminio: el agua sube Δ<i>T</i> = ${f(M.HEAT.Q, 0)}/((${f(M.HEAT.m, 3)})(${M.C_SP.water})) = ${f(M.heatDT(M.HEAT.Q, 'water'))} K, el aluminio ${f(M.heatDT(M.HEAT.Q, 'aluminum'))} K. El gran calor específico del agua es la razón de que se caliente y se enfríe despacio.</p>
      <p>El calor se conduce por una placa o una barra con una rapidez que depende del material y de la forma:</p>
      <div class="eq">${tex(String.raw`\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L}`)}</div>
      <p><i>A</i> es el área de la sección transversal, <i>L</i> la longitud que recorre el calor, Δ<i>T</i> la diferencia de temperatura entre los extremos y <i>k</i> la <b>conductividad térmica</b> del material: cobre ${M.K_TH.copper}, aluminio ${M.K_TH.aluminum}, vidrio ${f(M.K_TH.glass, 2)}, madera ${f(M.K_TH.wood, 2)} W/(m·K).</p>
      <p><b>Ejemplo.</b> Una barra de cobre con <i>A</i> = ${sci(M.ROD.A, 1)} m² y <i>L</i> = ${f(M.ROD.L, 2)} m une ${M.ROD.TH} °C con ${M.ROD.TC} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{Q}{\Delta t} &= \frac{(${M.ROD.k})(${tsci(M.ROD.A, 1)})(${M.ROD.TH - M.ROD.TC})}{${f(M.ROD.L, 2)}} \\ &= ${f(M.ROD_RATE)}\ \text{W}\end{aligned}`)}</div>
      <p>La misma barra de vidrio dejaría pasar solo ${f(M.ROD_GLASS, 4)} W. Si duplicas el área, la rapidez se duplica; si duplicas la longitud, se reduce a la mitad.</p>`,
    cam: { target: [ST.cond - 1.3, -0.4, 0], az: 6, el: 8, dist: 34 }, lit: 'rod', look: {}, scene: 'cond',
    fig: "Igual calor, aumentos distintos; calor a lo largo de una barra",
  },
  {
    kicker: '16.8', title: "La entropía y la segunda ley de la termodinámica", sub: "la energía se dispersa y se queda dispersa",
    body: `
      <p class="lede">Levanta la división y el gas se esparce por la mitad vacía de la caja. Nada lo empuja hacia allá: los átomos simplemente se mueven, y hay muchísimas más maneras de que ${M.ENT.n} átomos estén repartidos por toda la caja que reunidos en una mitad. La probabilidad de encontrar los ${M.ENT.n} de vuelta en la mitad izquierda a la vez es (½)<sup>${M.ENT.n}</sup>, alrededor de ${sci(M.ALL_LEFT, 0)}.</p>
      <p>La <b>entropía</b> mide qué tan dispersa está la energía de un sistema, entre sus átomos y en el espacio. Es una función de estado: depende solo del estado del sistema, no de cómo llegó a él. Un sistema dejado solo se mueve hacia el estado de mayor entropía, que es el equilibrio.</p>
      <p>La <b>segunda ley de la termodinámica</b>: la entropía total de un sistema aislado nunca disminuye. En un proceso irreversible, como el gas que se esparce, el calor que fluye de lo caliente a lo frío o la fricción, aumenta. Solo permanece constante en un proceso reversible ideal.</p>
      <p>Por eso el calor fluye por sí solo de lo caliente a lo frío. La energía repartida entre los dos objetos tiene más entropía que la energía concentrada en el caliente.</p>
      <p>La entropía de un sistema que <i>no</i> está aislado puede disminuir, siempre que la entropía de su entorno aumente al menos otro tanto. El agua que se congela en un congelador pierde entropía; el calor del congelador, liberado en la cocina, aumenta la de la cocina en más.</p>`,
    cam: { target: [ST.entropy - 1.5, -0.2, 0], az: 10, el: 10, dist: 27 }, lit: 'sbar', look: {}, scene: 'entropy',
    fig: "Un gas se esparce en el vacío",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`, J = x => `${f(x, 0)} J`;
export const PLATES = {
  gasbox: { text: `Argón a ${M.KIN.T} K. Cada átomo se mueve en línea recta hasta chocar con una pared (o, en un gas real, con otro átomo), y rebota de forma elástica.`, facts: () => [['temperature', K(M.KIN.T)], ['v_rms', `${f(M.V_KIN, 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.KIN.T))} J`]] },
  tracer: { text: "Un átomo, seguido. Entre rebotes su velocidad (azul) es constante; en una pared la componente perpendicular a ella se invierte y las otras no cambian.", facts: s => { const g = M.KIN_GAS[0], l = M.kinLaps(s.c); return [["moviéndose en x", M.going(g, l) > 0 ? "hacia la pared derecha" : "hacia la pared izquierda"], ["choques con la pared derecha por vuelta", `${M.KIN_HITS}`]]; } },
  wall: { text: "Cada rebote invierte la cantidad de movimiento del átomo perpendicular a la pared, así que la pared gana 2mvₓ. La fuerza es la cantidad de movimiento ganada por segundo con todos los rebotes; la presión es esa fuerza por unidad de área.", facts: () => [["empujón de un rebote de frente", `${sci(M.DP_KIN)} kg·m/s`], ['P', 'F⊥/A']] },
  mbCold: { text: `Las rapideces de los átomos de argón a ${M.MB.T1} K. La altura de la curva es cuántos átomos tienen cada rapidez; el área bajo ella es el número de átomos.`, facts: () => [["rapidez más probable", `${f(M.vPeak(M.MB.T1), 0)} m/s`], ['v_rms', `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  mbHot: { text: "El mismo gas a una temperatura que sube y baja. Más caliente: el pico se mueve a rapideces mayores y baja, y la curva se ensancha. El área, el número de átomos, no cambia.", facts: s => [['T', K(M.mbT(s.c))], ['v_rms', `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.mbT(s.c)))} J`]] },
  vrms: { text: "La rapidez cuadrática media: la rapidez de un átomo con la energía cinética promedio. Va como √T, así que al cuadruplicar la temperatura se duplica.", facts: s => [["v_rms ahora", `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ["a 300 K", `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  rigid: { text: `${M.LAW.n.toFixed(3)} mol de gas, ${f(M.LAW_N / 1e23, 2)} × 10²³ átomos, en una caja que no puede cambiar de tamaño. Al calentarlo, sus átomos se aceleran y chocan con las paredes con más fuerza y más a menudo.`, facts: s => [['T', `${M.lawT(s.c).toFixed(0)} °C = ${(M.lawT(s.c) + M.K0).toFixed(0)} K`], ['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  pushes: { text: "La fuerza del gas sobre cada pared, la misma por metro cuadrado en todas direcciones. A volumen constante es proporcional a la temperatura absoluta.", facts: s => [['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  ptLine: { text: `Presión contra temperatura para ${M.LAW.n.toFixed(3)} mol en ${L(M.LAW.V)}, medida entre 0 °C y 100 °C. Una recta.`, facts: () => [["a 0 °C", `${f(M.lawP(0) / 1000)} kPa`], ["a 100 °C", `${f(M.lawP(100) / 1000)} kPa`]] },
  ptLine2: { text: `La mitad de gas en la misma caja: la mitad de la presión a cada temperatura. Otra pendiente, el mismo cero.`, facts: () => [["a 0 °C", `${f(M.lawP(0, M.LAW.n2) / 1000)} kPa`], ["a 100 °C", `${f(M.lawP(100, M.LAW.n2) / 1000)} kPa`]] },
  zero: { text: "Las dos rectas, prolongadas, llegan a presión cero a la misma temperatura, −273 °C. Cualquier gas lo hace. Ese es el cero absoluto, 0 K, el cero de la escala kelvin.", facts: () => [["cero absoluto", `−${M.K0} °C = 0 K`]] },
  blockA: { text: `El bloque más caliente. Sus átomos vibran en torno a lugares fijos, con más fuerza que los del bloque B; en el contacto pasan energía a los átomos de B.`, facts: s => [['temperature', `${f(M.tA(s.c))} °C`]] },
  blockB: { text: "El bloque más frío, del mismo metal y masa que A. Gana exactamente la energía que pierde A.", facts: s => [['temperature', `${f(M.tB(s.c))} °C`]] },
  flow: { text: "El flujo neto de energía, de lo más caliente a lo más frío. Es mayor cuando las temperaturas difieren más y se detiene cuando son iguales: equilibrio térmico.", facts: s => [["A − B", `${f(M.tA(s.c) - M.tB(s.c))} °C`], ["flujo neto", M.tA(s.c) - M.tB(s.c) > 0.5 ? "A → B" : "ninguno: equilibrio"]] },
  tgraph: { text: "Las dos temperaturas contra el tiempo. Se acercan rápido al principio y luego más despacio, hacia la misma temperatura final.", facts: s => [['A', `${f(M.tA(s.c))} °C`], ['B', `${f(M.tB(s.c))} °C`], ['final', `${M.T_EQ} °C`]] },
  cylinder: { text: `${P.n.toFixed(3)} mol de un gas ideal monoatómico. Su energía interna es solo la energía cinética de sus átomos, U = (3/2)nRT, así que sube y baja con la temperatura.`, facts: s => [['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))], ['U', J(1.5 * P.n * M.R * M.pistT(s.c))]] },
  piston: { text: `Un pistón libre bajo un peso. Haga lo que haga el gas, el peso mantiene su presión en ${f(P.P / 1000, 0)} kPa: el proceso es isobárico.`, facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))]] },
  heatQ: { text: "Calor que entra al gas mientras se expande de A a B; calor que sale mientras se comprime de regreso.", facts: s => [["Q desde A", J(M.pistQ(M.pistV(s.c)))]] },
  bars: { text: "La primera ley, desde el estado A: el calor que entra (Q) más el trabajo realizado sobre el gas (W) es el cambio de su energía interna (ΔU). Al expandirse, W es negativo: el gas realiza trabajo al levantar el peso.", facts: s => { const v = M.pistV(s.c); return [['Q', J(M.pistQ(v))], ['W', J(M.pistW(v))], ["ΔU = Q + W", J(M.pistDU(v))]]; } },
  pvPath: { text: "El estado del gas, en una gráfica de presión contra volumen. A presión constante se mueve por una línea horizontal, cruzando isotermas cada vez más calientes al expandirse.", facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))]] },
  work: { text: "El área bajo la trayectoria: la magnitud del trabajo, PΔV. Al expandirse, el trabajo realizado sobre el gas es negativo.", facts: s => [['W', J(M.pistW(M.pistV(s.c)))]] },
  isobaric: { text: "Presión constante. El gas se expande y se calienta: el calor que entra es el aumento de U más el trabajo que realiza el gas.", facts: () => [['W', J(PR.isobaric.W)], ['ΔU', J(PR.isobaric.dU)], ['Q', J(PR.isobaric.Q)]] },
  isothermal: { text: "Temperatura constante, a lo largo de una isoterma PV = constante. U no cambia, así que el calor que entra es igual al trabajo que realiza el gas.", facts: () => [['W', J(PR.isothermal.W)], ['ΔU', "0 J"], ['Q', J(PR.isothermal.Q)]] },
  adiabatic: { text: "Sin calor que entre ni salga. El gas realiza su trabajo a costa de su propia energía interna, así que se enfría: la trayectoria cae por debajo de la isoterma.", facts: () => [['W', J(PR.adiabatic.W)], ['ΔU', J(PR.adiabatic.dU)], ['Q', "0 J"]] },
  isochoric: { text: "Volumen constante: una trayectoria vertical, sin área, sin trabajo. Cada joule de calor entra en U o sale de ella.", facts: () => [['W', "0 J"], ["ΔU = Q", J(PR.isochoric.dU)]] },
  pvNow: { text: "El proceso que se ejecuta ahora y el área bajo su trayectoria: la magnitud del trabajo. Va desde A y luego regresa por la misma trayectoria, el proceso inverso, en el que todos los signos cambian.", facts: s => { const p = M.PROC[M.pvStage(s.c)], u = M.pvU(s.c); return [['process', p.name], ["W hasta ahora", J(M.pvWork(p, u))], ["W en total", J(p.W)]]; } },
  water: { text: `${M.HEAT.m.toFixed(3)} kg de agua. Su calor específico es grande, así que el mismo calor la calienta menos.`, facts: s => [["Q que entra", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'water'))} K`], ['c', `${M.C_SP.water} J/(kg·K)`]] },
  alum: { text: `${M.HEAT.m.toFixed(3)} kg de aluminio. El mismo calor que el del agua lo calienta ${f(M.C_SP.water / M.C_SP.aluminum, 2)} veces más.`, facts: s => [["Q que entra", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'aluminum'))} K`], ['c', `${M.C_SP.aluminum} J/(kg·K)`]] },
  hot: { text: `Un depósito mantenido a ${M.ROD.TH} °C: suministra calor sin enfriarse.`, facts: () => [['T', `${M.ROD.TH} °C`]] },
  cold: { text: `Un depósito mantenido a ${M.ROD.TC} °C: absorbe calor sin calentarse.`, facts: () => [['T', `${M.ROD.TC} °C`]] },
  rod: { text: "El calor se conduce a lo largo de la barra, de átomo en átomo, del extremo caliente al frío. En estado estacionario, la misma energía pasa por cada sección transversal cada segundo.", facts: () => [["Q/Δt = kAΔT/L", `${f(M.ROD_RATE)} W`], ["k (cobre)", `${M.ROD.k} W/(m·K)`], ["en vidrio, en cambio", `${f(M.ROD_GLASS, 4)} W`]] },
  gradient: { text: "La temperatura a lo largo de la barra cae en línea recta de caliente a frío. Cuanto más empinada es la caída (mayor ΔT, menor L), más rápido fluye el calor.", facts: () => [['ΔT/L', `${f((M.ROD.TH - M.ROD.TC) / M.ROD.L, 0)} K/m`]] },
  expand: { text: `${M.ENT.n} átomos. Una vez quitada la división, nada les impide cruzar; se esparcen por toda la caja y se quedan esparcidos.`, facts: s => [["en la mitad izquierda", `${M.entLeft(s.c)}`], ["en la mitad derecha", `${M.ENT.n - M.entLeft(s.c)}`]] },
  partition: { text: "Levantarla no realiza trabajo sobre el gas ni le añade calor. La dispersión ocurre por sí sola: un proceso irreversible.", facts: () => [] },
  sbar: { text: "La entropía del gas sube al esparcirse y se queda en su máximo, el equilibrio. La caja está aislada, así que nunca puede volver a bajar.", facts: s => [['spread', `${(100 * M.entSpread(s.c)).toFixed(0)}%`], ["probabilidad de que todos vuelvan a la izquierda", `${sci(M.ALL_LEFT, 0)}`]] },
};
