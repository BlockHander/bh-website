// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = x => f(x * 100, 0) + '%';
const C = M.CUNI, P = M.PBSN, X = M.PBSN_EX, F = M.FEC;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Diagramas de fases", sub: "la regla de la palanca, los eutécticos y el acero",
    body: `
      <p class="lede">Funde cobre y níquel juntos y déjalos enfriar. Durante un rato la olla contiene sólido y líquido a la vez, y no tienen la misma composición. Un diagrama de fases dice exactamente qué hay.</p>
      <p>La figura enfría una aleación de cobre–níquel. Su punto (rojo) baja por el diagrama; al entrar en la región central, aparecen granos de sólido en el líquido (el disco de la derecha, una vista por el microscopio) y crecen hasta que se acaba el líquido.</p>
      <p>Un <b>diagrama de fases</b> indica qué fases son estables a cada temperatura y composición. De él se puede leer qué fases están presentes, de qué está hecha cada una y cuánto hay de cada una. Esas tres respuestas deciden la microestructura, y la microestructura decide las propiedades. Este capítulo lee tres diagramas: una aleación que se mezcla por completo (cobre–níquel), una con un eutéctico (plomo–estaño, la soldadura) y el más importante de todos, hierro–carbono, el diagrama del acero.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'micro', look: {}, scene: 'cuni',
    fig: "Una aleación que se enfría recorriendo un diagrama de fases",
  },
  {
    kicker: '5.1', title: "Fases y solubilidad", sub: "cuánto se puede disolver y qué es una fase",
    body: `
      <p class="lede">Revuelve azúcar en agua y al principio todo se disuelve. Pasado cierto punto, el azúcar de más se queda en el fondo. Ese punto es el <b>límite de solubilidad</b>.</p>
      <p>Un <b>componente</b> es una sustancia pura de la que está hecha una aleación (cobre y níquel; azúcar y agua). Una <b>fase</b> es una parte uniforme del sistema, con la misma estructura y composición en todo su volumen, separada de las otras fases por una frontera. El jarabe es una fase; el jarabe con azúcar sólido en el fondo son dos.</p>
      <p>El límite de solubilidad depende de la temperatura. La sacarosa se disuelve en agua hasta ${f(M.SUGAR20, 1)} % en masa a 20 °C y ${f(M.wtPct(M.SUGAR.at(-1)[1]), 1)} % en masa a 100 °C (recta roja). La figura enfría una mezcla de 72 % en masa: por encima de la recta todo es jarabe, y cuando se enfría por debajo de unos ${f(M.SUGAR_72, 0)} °C, sale azúcar sólido.</p>
      <p>Un sistema está en <b>equilibrio</b> cuando su energía libre es la más baja posible y nada cambia con el tiempo. Los diagramas de fases muestran el equilibrio; el procesamiento real suele ser demasiado rápido para alcanzarlo, algo que reaparece con el acero en 5.9.</p>`,
    cam: { target: [ST.sugar - 2.6, 0, 0], az: 0, el: 4, dist: 35 }, lit: 'limit', look: {}, scene: 'sugar',
    fig: "El límite de solubilidad del azúcar en agua",
  },
  {
    kicker: '5.2', title: "Sistemas isomorfos", sub: "el cobre y el níquel se mezclan en cualquier proporción",
    body: `
      <p class="lede">El cobre y el níquel se disuelven por completo uno en el otro, tanto como líquidos como como sólidos. Ambos son FCC, sus átomos tienen casi el mismo tamaño y sus electronegatividades y valencias son cercanas (las reglas de Hume-Rothery del capítulo 2). Un diagrama como el suyo, con una sola fase sólida en todo el intervalo, es <b>isomorfo</b>.</p>
      <p>La temperatura va por el lado y la composición por abajo, del cobre puro (que funde a ${C.tmCu} °C) al níquel puro (${C.tmNi} °C). Dos líneas lo dividen:</p>
      <ul><li>por encima del <b>liquidus</b>, la aleación es toda líquida, L;</li>
        <li>por debajo del <b>solidus</b>, es toda sólida α, una solución sólida sustitucional;</li>
        <li>entre ambos (rojo), coexisten sólido y líquido: α + L.</li></ul>
      <p>Un metal puro funde a una sola temperatura; una aleación funde en un intervalo. La aleación de ${C.c0} % en masa de Ni de la figura empieza a solidificar a unos ${f(M.CUNI_TL, 0)} °C, donde toca el liquidus, y es totalmente sólida a unos ${f(M.CUNI_TS, 0)} °C, en el solidus.</p>
      <p>Si se enfría lentamente, cada grano uniformiza su composición por difusión mientras crece. Si se enfría rápido, los centros de los granos quedan más ricos en níquel que sus bordes: una estructura <b>segregada</b> (con núcleos), que puede fundirse antes en los límites al recalentarse.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'lines', look: {}, scene: 'cuni',
    fig: "El diagrama de fases cobre–níquel",
  },
  {
    kicker: '5.3', title: "La regla de la palanca", sub: "de qué está hecha cada fase y cuánto hay de cada una",
    body: `
      <p class="lede">En una región de una sola fase la respuesta es sencilla: la fase tiene la composición de la aleación. En una región de dos fases, traza una <b>línea de unión</b>.</p>
      <p>Una línea de unión es la recta horizontal a la temperatura de interés, a través de la región de dos fases. Donde toca las fronteras a ambos lados, se leen las composiciones de las dos fases (azul). Para la aleación de ${C.c0} % en masa de Ni a ${C.tie} °C, el líquido tiene <i>C</i><sub>L</sub> = ${C.cL} % en masa de Ni y el sólido <i>C</i><sub>α</sub> = ${C.cA} % en masa de Ni.</p>
      <p>Las cantidades salen de la <b>regla de la palanca</b>. Trata la línea de unión como una palanca en equilibrio en la composición de la aleación <i>C</i><sub>0</sub>: la fracción de cada fase es la longitud del brazo del lado <i>opuesto</i> entre la longitud total.</p>
      <div class="eq">${tex(String.raw`W_L = \frac{C_\alpha - C_0}{C_\alpha - C_L} = \frac{${C.cA} - ${C.c0}}{${C.cA} - ${C.cL}} = ${f(M.CUNI_W.a)},\qquad W_\alpha = \frac{C_0 - C_L}{C_\alpha - C_L} = ${f(M.CUNI_W.b)}`)}</div>
      <p>Así que a ${C.tie} °C la aleación es ${pc(M.CUNI_W.a)} líquido y ${pc(M.CUNI_W.b)} sólido, en masa. La regla se deduce de conservar cada elemento: el níquel de las dos fases debe sumar el níquel de la aleación.</p>`,
    cam: { target: [ST.cuni - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'tie', look: {}, scene: 'cuni',
    fig: "Una línea de unión a 1250 °C",
  },
  {
    kicker: '5.4', title: "Sistemas eutécticos binarios", sub: "plomo y estaño, y la soldadura",
    body: `
      <p class="lede">El plomo y el estaño no se mezclan por completo como sólidos. El plomo disuelve un poco de estaño (la fase α), el estaño un poco de plomo (β), y en medio el sólido es una mezcla de ambas.</p>
      <p>El diagrama plomo–estaño tiene tres regiones de una fase (L, α, β) y tres regiones de dos fases (α + L, β + L, α + β). Las líneas de <b>solvus</b> delimitan cuánto puede disolver cada sólido: α contiene como máximo ${P.aMax} % en masa de Sn, a ${P.tE} °C, y menos al enfriarse.</p>
      <p>Las líneas de liquidus bajan desde ambos puntos de fusión (plomo ${P.tmPb} °C, estaño ${P.tmSn} °C) y se encuentran en el <b>punto eutéctico</b> (rojo), ${P.cE} % en masa de Sn y ${P.tE} °C. Un líquido con esa composición se congela a una sola temperatura, más baja que la de cualquiera de los dos metales, en ambos sólidos a la vez:</p>
      <div class="eq">${tex(String.raw`L\,(${P.cE}\ \text{wt\% Sn}) \;\xrightarrow{\text{cooling}}\; \alpha\,(${P.aMax}\ \text{wt\% Sn}) + \beta\,(${P.bMax}\ \text{wt\% Sn})`)}</div>
      <p>Ese punto de fusión bajo y definido es la razón por la que las soldaduras de plomo–estaño se hacían cerca de la composición eutéctica.</p>
      <p><b>Ejemplo.</b> Una aleación de ${X.c0} % en masa de Sn a ${X.t} °C está en α + β. La línea de unión da <i>C</i><sub>α</sub> = ${X.cA} y <i>C</i><sub>β</sub> = ${X.cB} % en masa de Sn, así que</p>
      <div class="eq">${tex(String.raw`W_\alpha = \frac{${X.cB} - ${X.c0}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.a)},\qquad W_\beta = \frac{${X.c0} - ${X.cA}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.b)}`)}</div>`,
    cam: { target: [ST.pbsn - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'eutectic', look: {}, scene: 'pbsn',
    fig: "El diagrama de fases plomo–estaño",
  },
  {
    kicker: '5.5', title: "Microestructuras eutécticas", sub: "capas y granos primarios",
    body: `
      <p class="lede">En el eutéctico, el líquido se convierte a la vez en dos sólidos de composiciones muy distintas. Los átomos de plomo y de estaño solo tienen que moverse una distancia corta, así que los dos sólidos crecen lado a lado como capas delgadas alternadas: la <b>estructura eutéctica</b>.</p>
      <p>Una aleación con menos estaño que el eutéctico (<b>hipoeutéctica</b>) se enfría de otra manera. Sigue la aleación de ${X.c0} % en masa de Sn de la figura:</p>
      <ul><li>por encima de unos ${f(M.liqA(X.c0), 0)} °C es toda líquida;</li>
        <li>al cruzar el liquidus, empiezan a formarse granos de α (rojo). Al crecer, el líquido que los rodea se enriquece en estaño y baja por el liquidus hacia el eutéctico;</li>
        <li>justo por encima de ${P.tE} °C el líquido restante tiene la composición eutéctica, y a ${P.tE} °C todo se congela en capas de α y β.</li></ul>
      <p>El resultado es <b>α primaria</b> (también llamada α proeutéctica) rodeada de eutéctico. La regla de la palanca justo por encima de la temperatura eutéctica da las cantidades, con ${P.aMax} y ${P.cE} % en masa de Sn como extremos:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${P.cE} - ${X.c0}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_PRIMARY)},\qquad W_e = \frac{${X.c0} - ${P.aMax}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_EUT)}`)}</div>
      <p>Una aleación más rica en estaño que el eutéctico (<b>hipereutéctica</b>) hace lo mismo con β primaria.</p>`,
    cam: { target: [ST.pbsn + 3.5, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'pbsnmicro', look: {}, scene: 'pbsn',
    fig: "α primaria en un eutéctico",
  },
  {
    kicker: '5.6', title: "El sistema hierro–carbono", sub: "ferrita, austenita y cementita",
    body: `
      <p class="lede">El acero y el hierro fundido son hierro con carbono. Su diagrama de fases es el más importante de la ingeniería.</p>
      <p>El hierro puro cambia de estructura cristalina al calentarse: <b>ferrita</b> BCC (α) hasta ${F.a3Fe} °C, <b>austenita</b> FCC (γ) hasta ${F.d} °C, y de nuevo ferrita δ BCC hasta su punto de fusión, ${F.tmFe} °C. El carbono cabe en los huecos entre los átomos de hierro (intersticialmente), mucho mejor en la austenita FCC (hasta ${F.gMax} % en masa de C, a ${F.tEt} °C) que en la ferrita BCC (como máximo ${F.aMax} % en masa, a ${F.tEd} °C).</p>
      <p>El carbono que excede lo que el hierro puede disolver forma <b>cementita</b>, carburo de hierro Fe<sub>3</sub>C, con ${F.cFe3C} % en masa de C: muy dura y frágil. El diagrama se dibuja del hierro puro al Fe<sub>3</sub>C, y tiene dos puntos invariantes:</p>
      <ul><li>un <b>eutéctico</b> en ${F.cEt} % en masa de C y ${F.tEt} °C: L → γ + Fe<sub>3</sub>C;</li>
        <li>un <b>eutectoide</b> (rojo) en ${F.cEd} % en masa de C y ${F.tEd} °C: γ → α + Fe<sub>3</sub>C. Aquí un <i>sólido</i> se convierte en otros dos sólidos.</li></ul>
      <p>Las aleaciones de hierro con hasta ${F.gMax} % en masa de C son <b>aceros</b> (la mayoría tiene menos de 1 % en masa); de ${F.gMax} a ${F.cFe3C} % en masa de C son <b>hierros fundidos</b>.</p>`,
    cam: { target: [ST.fec - 2.7, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'eutectoid', look: {}, scene: 'fec',
    fig: "El diagrama de fases hierro–carburo de hierro",
  },
  {
    kicker: '5.7', title: "Perlita", sub: "la reacción eutectoide en el acero",
    body: `
      <p class="lede">Enfría un acero de exactamente ${F.cEd} % en masa de C a través de ${F.tEd} °C y su austenita se convierte en dos fases a la vez, en placas.</p>
      <p>La austenita con ${F.cEd} % en masa de C se convierte en ferrita con casi nada (${F.aMax} % en masa) y cementita con ${F.cFe3C} % en masa. El carbono tiene que reacomodarse, y lo hace con saltos cortos en el frente de crecimiento: placas alternadas de ferrita (papel) y cementita (rojo) crecen juntas dentro de la austenita. La estructura en capas es la <b>perlita</b>; al microscopio brilla como la madreperla.</p>
      <p>La regla de la palanca a través del eutectoide da su composición:</p>
      <div class="eq">${tex(String.raw`W_{\text{Fe}_3\text{C}} = \frac{${F.cEd} - ${F.aMax}}{${F.cFe3C} - ${F.aMax}} = ${f(M.PEARL_C)},\qquad W_\alpha = ${f(1 - M.PEARL_C)}`)}</div>
      <p>Cerca de ${pc(1 - M.PEARL_C)} es ferrita, así que las placas de ferrita son unas ocho veces más gruesas que las de cementita. La perlita combina ferrita dúctil con cementita dura: más resistente que la ferrita, más dúctil que la cementita. Si se enfría despacio forma placas gruesas (perlita gruesa); más rápido, placas delgadas (perlita fina), que es más resistente y más dura.</p>`,
    cam: { target: [ST.pearlite, 0, 0], az: 30, el: 10, dist: 22 }, lit: 'cementite', look: {}, scene: 'pearlite',
    fig: "Perlita que crece dentro de la austenita",
  },
  {
    kicker: '5.8', title: "Aceros hipoeutectoides e hipereutectoides", sub: "ferrita o cementita proeutectoide, y luego perlita",
    body: `
      <p class="lede">La mayoría de los aceros tienen menos carbono que el eutectoide. Forman primero algo de ferrita y luego perlita.</p>
      <p>Sigue el acero de ${M.FEC_C0} % en masa de C de la figura. Es toda austenita por encima de unos ${f(M.a3At(M.FEC_C0), 0)} °C, y cruza a α + γ: se forman granos de ferrita en los límites de grano de la austenita (rojo), y la austenita restante se enriquece en carbono. Justo por encima de ${F.tEd} °C esa austenita tiene ${F.cEd} % en masa de C, y a ${F.tEd} °C se convierte en perlita. La ferrita que se formó primero es la <b>ferrita proeutectoide</b>.</p>
      <p>Las cantidades, con la regla de la palanca justo por debajo de ${F.tEd} °C:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${F.cEd} - ${M.FEC_C0}}{${F.cEd} - ${F.aMax}} = ${f(M.PRO_A)},\qquad W_p = \frac{${M.FEC_C0} - ${F.aMax}}{${F.cEd} - ${F.aMax}} = ${f(M.PEARL)}`)}</div>
      <p>Si se cuenta toda la ferrita (también la de la perlita) frente a toda la cementita, una línea de unión de ${F.aMax} a ${F.cFe3C} % en masa de C da ${pc(M.TOT_A)} de ferrita y ${pc(M.TOT_C)} de cementita.</p>
      <p>Un acero <b>hipereutectoide</b>, con más de ${F.cEd} % en masa de C, forma primero <b>cementita proeutectoide</b> a lo largo de los límites de grano de la austenita. Con ${M.FEC_C1} % en masa de C eso es (${M.FEC_C1} − ${F.cEd})/(${F.cFe3C} − ${F.cEd}) = ${f(M.PRO_C, 3)} del acero, y el resto se convierte en perlita. Más carbono significa más cementita: más duro y más resistente, menos dúctil.</p>`,
    cam: { target: [ST.fec + 0.2, 0, 0], az: 0, el: 4, dist: 46 }, lit: 'fecmicro', look: {}, scene: 'fec',
    fig: "Ferrita proeutectoide y perlita",
  },
  {
    kicker: '5.9', title: "Tratamiento térmico del acero", sub: "tiempo, temperatura y martensita",
    body: `
      <p class="lede">El diagrama de fases dice qué se forma si hay tiempo. El tratamiento térmico consiste en no darle tiempo.</p>
      <p>Un <b>diagrama de transformación isotérmica</b> (TTT, de tiempo–temperatura–transformación) se obtiene templando muestras pequeñas de austenita hasta una temperatura, manteniéndolas ahí y midiendo el tiempo de la transformación. En una escala logarítmica de tiempo, las curvas de inicio (rojo) y de fin tienen forma de C. Justo por debajo de ${M.TTT.tE} °C la transformación es lenta, porque el impulso para transformarse es pequeño; a baja temperatura es lenta porque el carbono se difunde despacio. Es más rápida en la <b>nariz</b> intermedia. (Las curvas de aquí son hipotéticas, con la forma de las de un acero eutectoide.)</p>
      <ul><li>Si se mantiene por encima de la nariz (trayectoria roja, ${M.HOLD.t} °C), la austenita se convierte en <b>perlita gruesa</b>; si se mantiene justo debajo de la nariz, en <b>perlita fina</b>.</li>
        <li>Si se mantiene por debajo de la nariz se convierte en <b>bainita</b>: agujas finas de ferrita con partículas de cementita.</li>
        <li>Al <b>templarla</b> más allá de la nariz (azul) hasta por debajo de <i>M</i><sub>s</sub>, no hay tiempo para que haya difusión. La austenita FCC se cizalla en <b>martensita</b>, un hierro tetragonal centrado en el cuerpo con todo el carbono atrapado dentro. El cambio no necesita difusión y ocurre casi al instante.</li></ul>
      <p>La martensita es la microestructura más dura y más resistente de un acero, y la más frágil. Por eso se <b>revenida</b>: se recalienta entre 250 y 650 °C, donde precipitan finas partículas de cementita. La <b>martensita revenida</b> cede un poco de resistencia a cambio de mucha más ductilidad y tenacidad, y es como se usan la mayoría de las piezas de acero de alta resistencia.</p>`,
    cam: { target: [ST.ttt + 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'start', look: {}, scene: 'ttt',
    fig: "Un diagrama de transformación isotérmica",
  },
];

export const PLATES = {
  limit: { text: "El límite de solubilidad de la sacarosa en agua: lo máximo que se disuelve a cada temperatura.", facts: () => M.SUGAR.filter((_, i) => i % 2 === 0 || i === 5).map(([t, g]) => [`${t} °C`, `${f(M.wtPct(g), 1)} wt%`]) },
  onephase: { text: "Por debajo del límite: una fase, jarabe. Todo el azúcar está disuelto.", facts: () => [] },
  twophase: { text: "Por encima del límite: dos fases, un jarabe saturado y azúcar sólido.", facts: () => [] },
  mixture: { text: "Una mezcla de 72 % en masa de azúcar, enfriándose. Es un jarabe transparente mientras está caliente y suelta azúcar sólido al pasar el límite.", facts: s => { const t = M.sweep(M.U(s, 'sugar'), 80, 20); return [['T', `${f(t, 0)} °C`], ["límite ahí", `${f(M.sugarLimit(t), 1)} wt%`]]; } },
  lines: { text: "El liquidus (arriba) y el solidus (abajo) del cobre–níquel, trazados por la línea de unión del libro a 1250 °C.", facts: () => [["Funde el Cu", `${C.tmCu} °C`], ["Funde el Ni", `${C.tmNi} °C`]] },
  alphaL: { text: "La región de dos fases α + L: una aleación aquí es en parte sólida y en parte líquida.", facts: () => [['at ' + C.c0 + " % en masa de Ni", `${f(M.CUNI_TS, 0)}–${f(M.CUNI_TL, 0)} °C`]] },
  alloy: { text: `Una aleación de cobre con ${C.c0} % en masa de níquel, que se enfría lentamente desde el fundido.`, facts: s => { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return [['T', `${f(t, 0)} °C`], ['phases', st.phase], ['solid', pc(st.wA)]]; } },
  tie: { text: "La línea de unión a través de α + L a la temperatura de la aleación. Sus extremos dan las composiciones de las fases; la regla de la palanca da sus cantidades.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return st.phase === 'α + L' ? [['C_L', `${f(st.cL, 1)} % en masa de Ni`], ['C_α', `${f(st.cA, 1)} % en masa de Ni`], ['W_α', f(st.wA)]] : [['phases', st.phase]]; } },
  micro: { text: "La aleación al microscopio: granos sólidos de α (rojo) que crecen en el líquido hasta agotarlo.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return [['solid', pc(st.wA)]]; } },
  pbsnlines: { text: "El diagrama plomo–estaño: líneas de liquidus que bajan hasta el eutéctico, líneas de solidus y las líneas de solvus que delimitan cuánto pueden disolver α y β.", facts: () => [["Funde el Pb", `${P.tmPb} °C`], ["Funde el Sn", `${P.tmSn} °C`], ["α máx.", `${P.aMax} % en masa de Sn`], ["β mín.", `${P.bMax} % en masa de Sn`]] },
  eutectic: { text: "El punto eutéctico: el punto de fusión más bajo de cualquier aleación de plomo–estaño. La isoterma que pasa por él va del límite de solubilidad de α al de β.", facts: () => [['composition', `${P.cE} % en masa de Sn`], ['T_E', `${P.tE} °C`]] },
  alloy40: { text: `La aleación de ${X.c0} % en masa de Sn de 5.4 y 5.5, que se enfría desde el fundido.`, facts: s => { const t = M.pbsnT(M.U(s, 'pbsn')); return [['T', `${f(t, 0)} °C`], ['stage', M.pbsnState(t).stage]]; } },
  pbsnmicro: { text: "Al microscopio: granos de α primaria (rojo) y, después de 183 °C, el eutéctico a su alrededor, capas finas de α y β (oscuro).", facts: () => [['W_α′', f(M.PBSN_PRIMARY)], ['W_eutectic', f(M.PBSN_EUT)]] },
  feclines: { text: "El diagrama hierro–carburo de hierro, dibujado con rectas entre sus puntos clave; se omite la pequeña esquina de ferrita δ de arriba a la izquierda.", facts: () => [["C máx. de α", `${F.aMax} wt%`], ["C máx. de γ", `${F.gMax} wt%`], ['Fe₃C', `${F.cFe3C} % en masa de C`]] },
  eutectoid: { text: "El eutectoide: la austenita de esta composición se convierte en ferrita y cementita a una sola temperatura.", facts: () => [['composition', `${F.cEd} % en masa de C`], ['T', `${F.tEd} °C`]] },
  austenite: { text: "El campo de la austenita (γ): hierro FCC con carbono disuelto. Los aceros se calientan hasta él antes del tratamiento térmico.", facts: () => [["α ↔ γ, Fe puro", `${F.a3Fe} °C`], ["C máx. de γ", `${F.gMax} % en masa a ${F.tEt} °C`]] },
  steel: { text: `Un acero de ${M.FEC_C0} % en masa de C que se enfría lentamente desde la austenita.`, facts: s => { const t = M.fecT(M.U(s, 'fec')); return [['T', `${f(t, 0)} °C`], ['stage', M.fecState(t).stage]]; } },
  fecmicro: { text: "Al microscopio: primero se forma la ferrita proeutectoide (rojo), y luego la austenita restante se convierte en perlita (capas oscuras).", facts: () => [["primero la ferrita", f(M.PRO_A)], ['pearlite', f(M.PEARL)]] },
  gamma: { text: "Austenita de composición eutectoide, justo por debajo de 727 °C, donde ya no es estable.", facts: () => [['C', `${F.cEd} wt%`]] },
  ferrite: { text: "Placas de ferrita: hierro BCC que casi no contiene carbono.", facts: () => [["en la perlita", pc(1 - M.PEARL_C)]] },
  cementite: { text: "Placas de cementita, Fe₃C: dura y frágil, con casi todo el carbono.", facts: () => [["en la perlita", pc(M.PEARL_C)], ['C', `${F.cFe3C} wt%`]] },
  carbon: { text: "Átomos de carbono que dan saltos cortos en el frente de crecimiento, de la ferrita nueva a la cementita nueva.", facts: () => [] },
  start: { text: "La curva de inicio: cuándo comienza la transformación a cada temperatura de mantenimiento. Hipotética.", facts: () => [['nose', `${M.TTT.nose} °C, unos ${f(10 ** M.tttStart(M.TTT.nose), 0)} s`]] },
  finish: { text: "La curva de fin: el tiempo en que la transformación está completa.", facts: () => [] },
  ms: { text: "La temperatura de inicio de la martensita (continua) y la temperatura a la que se completa 90% (tenue). Valores hipotéticos.", facts: () => [['M_s', `${M.TTT.ms} °C`], ['M_90', `${M.TTT.mf} °C`]] },
  te: { text: "La temperatura eutectoide: por encima de ella, la austenita es estable y nada se transforma.", facts: () => [['T', `${M.TTT.tE} °C`]] },
  quench: { text: "Un temple: enfriado lo bastante rápido para pasar de largo la nariz, y luego por debajo de M_s. El resultado es martensita.", facts: () => [] },
  hold: { text: "Enfriado hasta 650 °C y mantenido: el acero cruza primero la curva de inicio y luego la de fin, y se convierte en perlita gruesa.", facts: () => [["empieza después de", `${f(10 ** M.tttStart(M.HOLD.t), 0)} s`], ["termina después de", `${f(10 ** M.tttFinish(M.HOLD.t), 0)} s`]] },
};
