// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return e === 0 ? `${+m.toFixed(1)}` : `${+m.toFixed(1)} × 10<sup>${e}</sup>`; };
const B = M.BAR, K = M.MM;
const ddG = B.uncat - B.cat, up = M.speedup(ddG);
const S4 = 4 * K.Km, v4 = M.v(S4);
const alphaI = 1 + 10 / M.KI;                       // [I] = 10 µM against Ki = 10 µM: α = 2
const kmApp = alphaI * K.Km;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Enzimas", sub: "qué tan rápido ocurren y cómo frenarlas",
    body: `
      <p class="lede">Casi toda reacción de una célula la cataliza una enzima. Sin ellas, la mayoría tardaría años; con ellas, milisegundos.</p>
      <p>La figura sigue la energía libre de una reacción desde el sustrato (S) hasta el producto (P). El gris es el camino sin la enzima; el rojo, el camino con ella. Ambos empiezan y terminan en los mismos niveles: la enzima cambia qué tan rápido va la reacción, no hasta dónde llega.</p>
      <p>Este capítulo pregunta cómo una enzima reduce la barrera y luego mide el resultado. La <b>ecuación de Michaelis–Menten</b> describe cómo depende la velocidad de la concentración de sustrato, con dos constantes, <i>K</i><sub>m</sub> y <i>V</i><sub>max</sub>, que caracterizan a cada enzima. Graficadas de otra manera, esas constantes revelan cómo actúan los <b>inhibidores</b>, entre ellos muchos fármacos. El capítulo termina con las enzimas que no siguen la ecuación sencilla: las enzimas <b>alostéricas</b> que controlan las vías metabólicas.</p>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'cat', look: {}, scene: 'barrier',
    fig: "Dos caminos sobre la barrera",
  },
  {
    kicker: '3.1', title: "Bajar la barrera", sub: "unir el estado de transición",
    body: `
      <p class="lede">La velocidad de una reacción depende de la altura de su barrera, la energía de activación Δ<i>G</i><sup>‡</sup>. Una enzima la reduce al unir el estado de transición con más fuerza que el sustrato.</p>
      <p>La constante de velocidad disminuye exponencialmente con la barrera, de modo que cada ${f1(M.perTenfold)} kJ/mol de barrera eliminados a ${M.T} K hacen la reacción diez veces más rápida:</p>
      <div class="eq">${tex(String.raw`\frac{k_\text{cat}}{k_\text{uncat}} = e^{\Delta\Delta G^\ddagger/RT}, \qquad RT = ${f2(M.RT)}\ \text{kJ/mol}`)}</div>
      <p><b>Ejemplo resuelto.</b> En la figura, la enzima reduce la barrera de ${B.uncat} a ${B.cat} kJ/mol, es decir, en ${ddG} kJ/mol. La velocidad aumenta en <i>e</i><sup>${ddG}/${f2(M.RT)}</sup> ≈ ${sci(up)}. Las enzimas reales aceleran las reacciones en factores de 10<sup>6</sup> a 10<sup>17</sup>.</p>
      <p>El Δ<i>G</i> global (${B.dG} kJ/mol aquí) no cambia, así que el equilibrio no cambia: una enzima acelera la reacción directa y la inversa por el mismo factor.</p>
      <p>Cómo lo logra un sitio activo:</p>
      <ul>
        <li><b>Energía de unión.</b> Muchas interacciones débiles con el sustrato solo se forman por completo en el estado de transición, con lo que se paga la distorsión y se mantienen los grupos reactivos en el lugar correcto.</li>
        <li><b>Catálisis ácido-base.</b> Cadenas laterales como la histidina donan o aceptan protones.</li>
        <li><b>Catálisis covalente.</b> Una cadena lateral forma un enlace covalente de corta vida con el sustrato. En la quimotripsina, la Ser195 ataca el enlace peptídico, vuelto reactivo por la His57 y el Asp102: la <b>tríada catalítica</b>.</li>
        <li>Los <b>iones metálicos</b> orientan los sustratos y estabilizan cargas.</li>
      </ul>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'ea', look: {}, scene: 'barrier',
    fig: "Una energía de activación menor",
  },
  {
    kicker: '3.2', title: "Cinética de Michaelis–Menten", sub: "velocidad frente a sustrato",
    body: `
      <p class="lede">La enzima une el sustrato y luego lo convierte: E + S ⇌ ES → E + P. Al subir [S], más enzima está ocupada, hasta que toda lo está y la velocidad se aplana.</p>
      <div class="eq">${tex(String.raw`v_0 = \frac{V_\text{max}[\mathrm{S}]}{K_m + [\mathrm{S}]}`)}</div>
      <p><i>v</i><sub>0</sub> es la <b>velocidad inicial</b>, medida antes de que se acumule mucho producto. <b><i>V</i><sub>max</sub></b> es la velocidad con todas las moléculas de enzima ocupadas. <b><i>K</i><sub>m</sub></b>, la constante de Michaelis, es la concentración de sustrato que da la mitad de <i>V</i><sub>max</sub>: si [S] = <i>K</i><sub>m</sub>, entonces <i>v</i><sub>0</sub> = <i>V</i><sub>max</sub>/2.</p>
      <p>La ecuación se apoya en la <b>suposición de estado estacionario</b>: [ES] se mantiene constante porque se forma tan rápido como se descompone. Entonces <i>K</i><sub>m</sub> = (<i>k</i><sub>−1</sub> + <i>k</i><sub>2</sub>)/<i>k</i><sub>1</sub>. Cuando <i>k</i><sub>2</sub> es mucho menor que <i>k</i><sub>−1</sub>, <i>K</i><sub>m</sub> se acerca a la constante de disociación de ES, y una <i>K</i><sub>m</sub> baja significa una unión fuerte; en general, no es una afinidad pura.</p>
      <ul>
        <li>Con [S] mucho menor que <i>K</i><sub>m</sub>, la velocidad es casi proporcional a [S] (primer orden).</li>
        <li>Con [S] mucho mayor que <i>K</i><sub>m</sub>, la velocidad es casi <i>V</i><sub>max</sub> sea cual sea [S] (orden cero).</li>
      </ul>
      <p><b>Ejemplo resuelto.</b> La enzima de la figura (hipotética) tiene <i>K</i><sub>m</sub> = ${K.Km} µM y <i>V</i><sub>max</sub> = ${K.Vmax} µM/s. Con [S] = ${S4} µM, cuatro veces <i>K</i><sub>m</sub>, <i>v</i><sub>0</sub> = ${K.Vmax} × ${S4}/(${K.Km} + ${S4}) = ${f1(v4)} µM/s, ${Math.round(v4 / K.Vmax * 100)}% de <i>V</i><sub>max</sub>.</p>`,
    cam: { target: [ST.mm, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'km', look: {}, scene: 'mm',
    fig: "La curva de Michaelis–Menten",
  },
  {
    kicker: '3.3', title: "Recambio y eficiencia", sub: "kcat y kcat/Km",
    body: `
      <p class="lede"><i>V</i><sub>max</sub> depende de cuánta enzima hay. Si la divides entre esa cantidad, obtienes una propiedad de la enzima misma: cuántos sustratos convierte un sitio activo cada segundo.</p>
      <div class="eq">${tex(String.raw`k_\text{cat} = \frac{V_\text{max}}{[\mathrm{E}]_t}`)}</div>
      <p><i>k</i><sub>cat</sub> es el <b>número de recambio</b>. <b>Ejemplo resuelto.</b> La <i>V</i><sub>max</sub> de ${K.Vmax} µM/s de la figura con ${M.E_TOTAL} µM de enzima da <i>k</i><sub>cat</sub> = ${K.Vmax}/${M.E_TOTAL} = ${M.kcat.toLocaleString('en-US')} s<sup>−1</sup>: cada molécula de enzima produce ${M.kcat.toLocaleString('en-US')} productos por segundo, uno cada ${1000 / M.kcat} ms.</p>
      <table class="data">
        <tr><th>enzima</th><th>sustrato</th><th><i>k</i><sub>cat</sub> (s<sup>−1</sup>)</th></tr>
        ${M.KCAT.map(([e, s, k]) => `<tr><td>${e}</td><td>${s}</td><td>${sci(k)}</td></tr>`).join('')}
      </table>
      <p>En una célula, los sustratos suelen estar muy por debajo de <i>K</i><sub>m</sub>. Ahí la velocidad es <i>v</i><sub>0</sub> = (<i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub>)[E][S], de modo que <b><i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub></b>, la <b>constante de especificidad</b>, mide qué tan bien trabaja una enzima con poco sustrato y permite comparar su preferencia entre dos sustratos.</p>
      <p>No puede superar la velocidad a la que enzima y sustrato se encuentran por difusión, de unos 10<sup>8</sup> a 10<sup>9</sup> M<sup>−1</sup>s<sup>−1</sup>. Algunas enzimas, entre ellas la acetilcolinesterasa, la anhidrasa carbónica, la fumarasa y la triosa fosfato isomerasa, se acercan a ese límite: convierten casi todo sustrato que tocan. Son <b>catalíticamente perfectas</b>.</p>`,
    cam: { target: [ST.es + 1, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'site', look: {}, scene: 'es',
    fig: "Un sitio activo, en recambio",
  },
  {
    kicker: '3.4', title: "El diagrama de dobles recíprocos", sub: "Lineweaver–Burk",
    body: `
      <p class="lede">Tomar el recíproco de ambos lados de la ecuación de Michaelis–Menten convierte su curva en una recta, lo que permite leer con facilidad <i>K</i><sub>m</sub> y <i>V</i><sub>max</sub>.</p>
      <div class="eq">${tex(String.raw`\frac{1}{v_0} = \frac{K_m}{V_\text{max}}\cdot\frac{1}{[\mathrm{S}]} + \frac{1}{V_\text{max}}`)}</div>
      <p>Grafica 1/<i>v</i><sub>0</sub> frente a 1/[S]:</p>
      <ul>
        <li>la <b>ordenada al origen</b> es 1/<i>V</i><sub>max</sub> (sustrato infinito);</li>
        <li>la <b>abscisa al origen</b> es −1/<i>K</i><sub>m</sub>;</li>
        <li>la <b>pendiente</b> es <i>K</i><sub>m</sub>/<i>V</i><sub>max</sub>.</li>
      </ul>
      <p>Para la enzima de la figura: ordenada al origen 1/${K.Vmax} = ${f2(1 / K.Vmax)} s/µM, abscisa al origen −1/${K.Km} = ${f2(-1 / K.Km)} µM<sup>−1</sup>, pendiente ${K.Km}/${K.Vmax} = ${f2(K.Km / K.Vmax)} s.</p>
      <p>El diagrama tiene una debilidad: los puntos con la [S] más baja son los menos precisos y quedan más lejos, donde más arrastran la recta. Hoy <i>K</i><sub>m</sub> y <i>V</i><sub>max</sub> se ajustan directamente a la curva con computadora. El diagrama de dobles recíprocos sobrevive porque muestra de un vistazo cómo actúa un inhibidor, que es el tema de la página siguiente.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'none', look: {}, scene: 'lb',
    fig: "Los recíprocos dan una recta",
  },
  {
    kicker: '3.5', title: "Inhibidores", sub: "competitivos, acompetitivos, mixtos e irreversibles",
    body: `
      <p class="lede">Un inhibidor reversible se une a la enzima y luego se suelta. El lugar donde se une decide qué constante cambia, y cada tipo deja su propia marca en el diagrama de dobles recíprocos.</p>
      <p>Define <i>α</i> = 1 + [I]/<i>K</i><sub>I</sub> (para la unión a E) y <i>α</i>′ = 1 + [I]/<i>K</i><sub>I</sub>′ (para la unión a ES).</p>
      <table class="data">
        <tr><th>inhibidor</th><th>se une a</th><th><i>K</i><sub>m</sub> aparente</th><th><i>V</i><sub>max</sub> aparente</th><th>rectas</th></tr>
        <tr><td>competitivo</td><td>E (el sitio activo)</td><td><i>αK</i><sub>m</sub></td><td>sin cambio</td><td>se cruzan en el eje y</td></tr>
        <tr><td>acompetitivo</td><td>solo ES</td><td><i>K</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>paralelas</td></tr>
        <tr><td>mixto</td><td>E y ES</td><td><i>αK</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>se cruzan a la izquierda del eje y</td></tr>
      </table>
      <p>Un inhibidor <b>competitivo</b> puede ser superado: con [S] suficientemente alta, la enzima todavía alcanza <i>V</i><sub>max</sub>. Así se trata la intoxicación por metanol, con etanol que compite por la alcohol deshidrogenasa. La inhibición mixta con <i>α</i> = <i>α</i>′ se llama <b>no competitiva</b>: <i>V</i><sub>max</sub> disminuye pero <i>K</i><sub>m</sub> no cambia.</p>
      <p><b>Ejemplo resuelto.</b> Un inhibidor competitivo con <i>K</i><sub>I</sub> = ${M.KI} µM está presente a 10 µM, así que <i>α</i> = 1 + 10/${M.KI} = ${alphaI}. La <i>K</i><sub>m</sub> aparente se duplica a ${kmApp} µM; la <i>V</i><sub>max</sub> se mantiene en ${K.Vmax} µM/s.</p>
      <p>Los inhibidores <b>irreversibles</b> se unen de forma covalente o tan fuerte que nunca se van. La aspirina acetila una serina de la ciclooxigenasa; la penicilina acila la transpeptidasa que construye las paredes celulares bacterianas.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'comp', look: {}, scene: 'lb',
    fig: "Cómo los inhibidores mueven las rectas",
  },
  {
    kicker: '3.6', title: "Enzimas reguladoras", sub: "control alostérico e interruptores covalentes",
    body: `
      <p class="lede">Las enzimas que controlan una vía no siguen la cinética de Michaelis–Menten. Sus curvas son sigmoideas y otras moléculas las desplazan.</p>
      <p>Una enzima <b>alostérica</b> suele tener varias subunidades y sitios activos que cooperan, como los hemos de la hemoglobina. Su velocidad sube bruscamente en un intervalo estrecho de [S], de modo que un pequeño cambio de sustrato produce un gran cambio de velocidad. Como su curva no es una hipérbola, su concentración de semisaturación se llama <i>K</i><sub>0.5</sub>, no <i>K</i><sub>m</sub>.</p>
      <p>Los <b>efectores</b> (moduladores) se unen en <b>sitios reguladores</b> lejos del sitio activo. Un activador estabiliza la forma activa y desplaza la curva a la izquierda; un inhibidor la desplaza a la derecha. En la figura (números hipotéticos), <i>K</i><sub>0.5</sub> se mueve entre ${M.ALLO.act} y ${M.ALLO.inh} mM. Con ${M.ALLO.K} mM de sustrato, la velocidad oscila de ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.act) * 100)}% a ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.inh) * 100)}% de <i>V</i><sub>max</sub> sin ningún cambio en el sustrato.</p>
      <p>A menudo el inhibidor es el propio producto final de la vía: <b>inhibición por retroalimentación</b>. En <i>E. coli</i>, el CTP, final de la vía de las pirimidinas, inhibe la aspartato transcarbamoilasa, su primer paso comprometido; el ATP la activa y mantiene en equilibrio los suministros de purinas y pirimidinas.</p>
      <p>Las enzimas también se activan o desactivan por <b>modificación covalente</b>, sobre todo la fosforilación de serina, treonina o tirosina por cinasas (que las fosfatasas retiran); por el corte de un <b>zimógeno</b> inactivo para obtener la enzima activa (tripsinógeno a tripsina); y por el cambio en la cantidad de enzima que produce la célula.</p>`,
    cam: { target: [ST.allo, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'effector', look: {}, scene: 'allo',
    fig: "Los efectores desplazan la curva",
  },
];

export const PLATES = {
  uncat: { text: "La reacción sin enzima: una barrera alta, así que pocas moléculas la cruzan cada segundo.", facts: () => [["Ea", `${B.uncat} kJ/mol`]] },
  cat: { text: "La misma reacción en el sitio activo: la barrera es menor porque la enzima une con fuerza el estado de transición.", facts: () => [["Ea", `${B.cat} kJ/mol`], ["más rápido por un factor de", sci(up)]] },
  ea: { text: "Energías de activación, medidas desde los reactivos hasta la cima de cada joroba.", facts: () => [["reducida en", `${ddG} kJ/mol`], ["por factor de 10", `${f1(M.perTenfold)} kJ/mol`]] },
  dg: { text: "El cambio global de energía libre: la enzima no lo altera, así que el equilibrio no cambia.", facts: () => [['ΔG', `${B.dG} kJ/mol`]] },
  mmCurve: { text: "La velocidad inicial a cada concentración de sustrato. Hiperbólica: primer orden con [S] baja, orden cero con [S] alta.", facts: s => { const S = M.sNow(s.c); return [['[S]', `${f1(S)} µM`], ['v₀', `${f1(M.v(S))} µM/s`]]; } },
  vmax: { text: "Vmax: toda la enzima ocupada. La curva se acerca a ella pero nunca la alcanza.", facts: () => [["Vmax", `${K.Vmax} µM/s`]] },
  km: { text: "Km: la concentración de sustrato que da la mitad de Vmax.", facts: () => [["Km", `${K.Km} µM`]] },
  enzyme: { text: "Una molécula de enzima. Gran parte de ella es andamiaje que mantiene la forma del sitio activo.", facts: () => [["recambios hasta ahora", `${LIVE.made}`]] },
  site: { text: "El sitio activo: una cavidad revestida de cadenas laterales que unen el sustrato y catalizan.", facts: () => [["en la figura", `un recambio cada ${M.ES.step} s`]] },
  substrates: { text: "El sustrato (azul) se difunde hacia adentro y se une; el producto (rojo) se libera y el sitio queda libre otra vez.", facts: () => [] },
  none: { text: "La enzima sin inhibir en un diagrama de dobles recíprocos.", facts: () => [['slope', `${f2(K.Km / K.Vmax)} s`], ['y-intercept', `${f2(1 / K.Vmax)} s/µM`], ['x-intercept', `${f2(-1 / K.Km)} µM⁻¹`]] },
  comp: { text: "Inhibidor competitivo: se une al sitio activo de la enzima libre. La Km aparente aumenta por α; Vmax no cambia, así que las rectas se cruzan en el eje y.", facts: s => [['α', f2(M.alphaNow(s.c))], ["Km aparente", `${f1(M.alphaNow(s.c) * K.Km)} µM`]] },
  uncomp: { text: "Inhibidor acompetitivo: se une solo al complejo ES. Km y Vmax disminuyen por α′, así que la pendiente no cambia y las rectas son paralelas.", facts: s => [['α′', f2(M.alphaNow(s.c))], ["Vmax aparente", `${f1(K.Vmax / M.alphaNow(s.c))} µM/s`]] },
  noEff: { text: "Una enzima alostérica sin efector unido: una curva sigmoidea.", facts: () => [['K0.5', `${M.ALLO.K} mM`]] },
  effector: { text: "La misma enzima con un efector unido. Los activadores reducen K0.5; los inhibidores la aumentan.", facts: s => [["K0.5 ahora", `${f1(M.kNow(s.c))} mM`]] },
};
