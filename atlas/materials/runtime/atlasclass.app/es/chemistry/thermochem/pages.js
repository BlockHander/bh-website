// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 1) => (x > 0 ? '+' : '') + f(x, n);                              // with its sign either way
const S = M.SALTS, CAL = M.CAL, EQ = M.EQ, D = M.DHF;
const H2O = "H<sub>2</sub>O", CO2 = "CO<sub>2</sub>", CH4 = "CH<sub>4</sub>", O2 = "O<sub>2</sub>", H2 = "H<sub>2</sub>";
const kJr = "kJ/mol<sub>rxn</sub>";

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Termoquímica", sub: "el calor de una reacción",
    body: `
      <p class="lede">Toda reacción química y todo cambio de estado transfiere energía entre las sustancias que cambian y todo lo que las rodea. La termoquímica mide esa energía como calor.</p>
      <p>En el vaso reaccionan un ácido y una base. La energía que libera la reacción pasa al agua, y el termómetro sube ${f(M.CAL_DT)} °C. A partir de ese aumento, la masa del agua y el calor que el agua necesita por grado, se puede calcular el calor de la reacción.</p>
      <p>Este capítulo sigue la energía en forma de calor: hacia dónde fluye, cómo se mide, qué hace durante la fusión y la ebullición, y cómo el calor de una reacción sale de los enlaces, de tablas de entalpías de formación y de sumar reacciones.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 16, el: 10, dist: 31 }, lit: 'thermo', look: {}, scene: 'cal',
    fig: "Una reacción calienta el agua",
  },
  {
    kicker: '6.1', title: "Procesos endotérmicos y exotérmicos", sub: "en qué sentido fluye el calor",
    body: `
      <p class="lede">El <b>sistema</b> son las sustancias que se estudian: la sal y el agua en la que se disuelve, por ejemplo. Los <b>alrededores</b> son todo lo demás. La energía que gana el sistema la pierden los alrededores, y viceversa.</p>
      <p>Un proceso es <b>endotérmico</b> cuando el sistema absorbe calor de los alrededores, y <b>exotérmico</b> cuando libera calor hacia ellos. El termómetro mide los alrededores: baja en un proceso endotérmico y sube en uno exotérmico.</p>
      <p>Romper enlaces o separar partículas contra sus atracciones siempre requiere energía. Formar enlaces o atracciones siempre la libera. Un proceso es exotérmico cuando lo que forma libera más de lo que cuesta lo que rompe.</p>
      <p>Esto vale tanto para cambios físicos como para reacciones. La fusión y la ebullición son endotérmicas; la congelación y la condensación son exotérmicas. Disolver puede ir en cualquier sentido: el NH<sub>4</sub>NO<sub>3</sub> absorbe ${f(S.cold.dH)} kJ por mol disuelto, y el CaCl<sub>2</sub> libera ${f(-S.hot.dH)} kJ por mol.</p>
      <p><b>Ejemplo.</b> ${f(M.PACK.salt)} g de ${S.cold.html} (${S.cold.M} g/mol) se disuelven en ${f(M.PACK.water)} g de agua a ${f(M.PACK.T0)} °C. Absorbe calor (<i>q</i> > 0), que sale de los ${f(M.PACK.salt + M.PACK.water)} g de disolución, así que el ΔT de la disolución es negativo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.PACK.salt)}}{${S.cold.M}} = ${M.packN('cold').toFixed(3)}\ \text{mol} \\ q &= ${M.packN('cold').toFixed(3)} \times ${f(S.cold.dH)} = ${M.packQ('cold').toFixed(2)}\ \text{kJ} \\ \Delta T &= \frac{-${(M.packQ('cold') * 1000).toFixed(0)}}{(${f(M.PACK.salt + M.PACK.water)})(${M.C_WATER})} = ${t(M.packDT('cold'))}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>La compresa fría baja a ${f(M.PACK.T0 + M.packDT('cold'))} °C. La misma masa de ${S.hot.html} calienta su agua ${f(M.packDT('hot'))} °C, hasta ${f(M.PACK.T0 + M.packDT('hot'))} °C.</p>`,
    cam: { target: [ST.exo, 0.7, 0], az: 0, el: 8, dist: 31 }, lit: 'heatOut', look: {}, scene: 'exo',
    fig: "Entra calor, sale calor",
  },
  {
    kicker: '6.2', title: "Diagramas de energía", sub: "reactivos, productos y la subida entre ellos",
    body: `
      <p class="lede">Un diagrama de energía grafica la entalpía <i>H</i> de un sistema en reacción contra el avance de la reacción. Los reactivos están a la izquierda y los productos a la derecha.</p>
      <p>La diferencia de altura entre ellos es la <b>entalpía de reacción</b>:</p>
      <div class="eq">${tex(String.raw`\Delta H = H_\text{products} - H_\text{reactants}`)}</div>
      <p>En una reacción exotérmica los productos quedan más abajo, así que Δ<i>H</i> < 0; la energía que falta salió como calor. La combustión del metano, ${CH4} + 2 ${O2} → ${CO2} + 2 ${H2O}(l), tiene Δ<i>H</i> = ${f(M.DH_COMB)} ${kJr}.</p>
      <p>En una reacción endotérmica los productos quedan más arriba, así que Δ<i>H</i> > 0. N<sub>2</sub> + ${O2} → 2 NO tiene Δ<i>H</i> = ${sg(M.DH_NO)} ${kJr}.</p>
      <p>Entre los dos niveles hay una barrera. Su altura sobre los reactivos es la <b>energía de activación</b>, <i>E</i><sub>a</sub>: la energía que necesitan las partículas al chocar para reordenarse. Determina qué tan rápido ocurre la reacción, no cuánto calor libera. Δ<i>H</i> solo depende de dónde empieza y termina el sistema.</p>`,
    cam: { target: [ST.diag, 0.4, 0], az: 0, el: 4, dist: 43 }, lit: 'dHexo', look: {}, scene: 'diag',
    fig: "Exotérmico y endotérmico",
  },
  {
    kicker: '6.3', title: "Transferencia de calor y equilibrio térmico", sub: "de caliente a frío, hasta que las temperaturas se igualan",
    body: `
      <p class="lede">La temperatura mide la energía cinética promedio de las partículas de una sustancia. Cuando un objeto caliente toca uno frío, sus partículas chocan en la frontera, y en promedio las más rápidas ceden energía a las más lentas.</p>
      <p>Esa transferencia de energía debida a una diferencia de temperatura es el <b>calor</b>. Siempre fluye de la temperatura más alta a la más baja, y se detiene cuando ambas llegan a la misma temperatura: el <b>equilibrio térmico</b>.</p>
      <p>Si no escapa calor, cada joule que pierde el objeto caliente lo gana el frío:</p>
      <div class="eq">${tex(String.raw`q_\text{hot} = -q_\text{cold}`)}</div>
      <p><b>Ejemplo.</b> ${f(EQ.mCu)} g de cobre (<i>c</i> = ${M.C_CU} J/g °C) a ${f(EQ.TCu)} °C se echan en ${f(EQ.mW)} g de agua a ${f(EQ.TW)} °C. Iguala el calor perdido con el calor ganado y despeja la temperatura final:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&(${f(EQ.mCu)})(${M.C_CU})(${f(EQ.TCu)} - T_f) \\ &\quad = (${f(EQ.mW)})(${M.C_WATER})(T_f - ${f(EQ.TW)}) \\ &T_f = ${M.T_FINAL.toFixed(1)}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>El cobre baja ${f(EQ.TCu - M.T_FINAL)} °C; el agua sube solo ${f(M.T_FINAL - EQ.TW)} °C. Ambos participaron en los mismos ${(M.Q_EQ / 1000).toFixed(2)} kJ de calor, pero el agua necesita mucha más energía por grado.</p>`,
    cam: { target: [ST.equil, 0.2, 0], az: 8, el: 6, dist: 30 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "El cobre y el agua llegan a una misma temperatura",
  },
  {
    kicker: '6.4', title: "Capacidad calorífica y calorimetría", sub: "q = mcΔT",
    body: `
      <p class="lede">El calor necesario para calentar una muestra es proporcional a su masa y al aumento de su temperatura:</p>
      <div class="eq">${tex(String.raw`q = mc\,\Delta T`)}</div>
      <p><i>c</i> es el <b>calor específico</b>, el calor para calentar 1 g por 1 °C. La <b>capacidad calorífica</b> <i>C</i> = <i>mc</i> es el calor para calentar todo el objeto 1 °C. Una <i>q</i> positiva significa que la muestra ganó calor.</p>
      <table class="data">
        <tr><th>sustancia</th><td>agua</td><td>aluminio</td><td>hierro</td><td>cobre</td></tr>
        <tr><th><i>c</i> (J/g °C)</th><td>${M.C_WATER}</td><td>${M.C_AL}</td><td>${M.C_FE}</td><td>${M.C_CU}</td></tr>
      </table>
      <p>Un <b>calorímetro</b> realiza un proceso dentro de una masa conocida de agua y mide cuánto cambia la temperatura del agua. En un calorímetro de vaso de unicel, los vasos retienen el calor, así que el calor que libera la reacción es el calor que gana la disolución: <i>q</i><sub>rxn</sub> = −<i>q</i><sub>soln</sub>.</p>
      <p><b>Ejemplo.</b> Se mezclan ${f(CAL.V)} mL de HCl ${CAL.M.toFixed(2)} M y ${f(CAL.V)} mL de NaOH ${CAL.M.toFixed(2)} M, ambos a ${f(CAL.Ti)} °C. La temperatura sube a ${f(CAL.Tf)} °C. Toma la disolución como ${f(M.CAL_MASS)} g de agua:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_\text{soln} &= (${f(M.CAL_MASS)})(${M.C_WATER})(${f(M.CAL_DT)}) \\ &= ${M.CAL_Q.toFixed(0)}\ \text{J} \\ n_{\text{H}_2\text{O}} &= (${(CAL.V / 1000).toFixed(3)})(${CAL.M.toFixed(2)}) = ${M.CAL_N.toFixed(4)}\ \text{mol} \\ \Delta H &= \frac{-${(M.CAL_Q / 1000).toFixed(2)}\ \text{kJ}}{${M.CAL_N.toFixed(4)}\ \text{mol}} \\ &= ${t(M.CAL_DH)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>El signo es negativo porque la reacción liberó el calor que ganó el agua. El calor que se pierde por el vaso o al aire hace que el Δ<i>T</i> medido sea demasiado pequeño y, por tanto, que el valor de Δ<i>H</i> sea demasiado pequeño.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 6, el: 6, dist: 29 }, lit: 'tcurve', look: {}, scene: 'cal',
    fig: "Un calorímetro de vaso de café",
  },
  {
    kicker: '6.5', title: "Energía de los cambios de fase", sub: "tramos planos de la curva de calentamiento",
    body: `
      <p class="lede">Calienta ${f(M.HEAT.m)} g de hielo a un ritmo constante desde ${f(M.HEAT.T0)} °C hasta vapor a ${f(M.HEAT.T1)} °C. La temperatura sube, se detiene mientras el hielo se funde, vuelve a subir y se detiene otra vez mientras el agua hierve.</p>
      <p>En los tramos inclinados el calor acelera las partículas: <i>q</i> = <i>mc</i>Δ<i>T</i>, con su propio <i>c</i> en cada fase. En los tramos planos el calor se usa para separar las partículas venciendo sus atracciones, no como energía cinética, así que la temperatura se mantiene. Ahí <i>q</i> = <i>n</i>Δ<i>H</i>, con la <b>entalpía de fusión</b> Δ<i>H</i><sub>fus</sub> = ${M.DH_FUS} kJ/mol y la <b>entalpía de vaporización</b> Δ<i>H</i><sub>vap</sub> = ${M.DH_VAP} kJ/mol.</p>
      <table class="data">
        <tr><th>paso</th><th>cómo</th><th><i>q</i> (kJ)</th></tr>
        ${M.HEAT_STEPS.map(([name, q], i) => `<tr><td>${name}</td><td>${[`<i>mc</i><sub>hielo</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>fus</sub>`, `<i>mc</i><sub>agua</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>vap</sub>`, `<i>mc</i><sub>vapor</sub>Δ<i>T</i>`][i]}</td><td>${q.toFixed(2)}</td></tr>`).join('')}
        <tr><th>total</th><td></td><td>${M.HEAT_TOTAL.toFixed(1)}</td></tr>
      </table>
      <p>Aquí <i>n</i> = ${f(M.HEAT.m)}/${M.M_H2O} = ${M.HEAT_N.toFixed(3)} mol. La ebullición requiere por mucho la mayor cantidad: la fusión solo afloja las atracciones, mientras que la ebullición separa por completo las moléculas.</p>
      <p>En sentido inverso, cada paso libera el mismo calor: condensarse y congelarse son exotérmicos, con Δ<i>H</i> = −Δ<i>H</i><sub>vap</sub> y −Δ<i>H</i><sub>fus</sub>.</p>`,
    cam: { target: [ST.phase - 0.3, 0.5, 0], az: 4, el: 5, dist: 35 }, lit: 'hcurve', look: {}, scene: 'phase',
    fig: "La curva de calentamiento del agua",
  },
  {
    kicker: '6.6', title: "Entalpía de reacción", sub: "ΔH corresponde a la ecuación tal como está escrita",
    body: `
      <p class="lede">A presión constante, el calor que una reacción absorbe o libera es su <b>cambio de entalpía</b>, Δ<i>H</i>. Se expresa por mol de reacción: una vez la ecuación balanceada tal como está escrita, con sus coeficientes en moles.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}2\,\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\,\text{H}_2\text{O}(l) \\ \Delta H = ${t(M.DH_H2)}\ \text{kJ/mol}_\text{rxn}\end{gathered}`)}</div>
      <p>Es decir, se liberan ${f(-M.DH_H2)} kJ por cada 2 mol de ${H2} y 1 mol de ${O2} que se usan, o por cada 2 mol de agua que se forman. Si cambias la ecuación, Δ<i>H</i> cambia con ella:</p>
      <table class="data">
        <tr><th>ecuación</th><th>Δ<i>H</i> (kJ)</th></tr>
        <tr><td>2 ${H2} + ${O2} → 2 ${H2O}</td><td>${f(M.DH_H2)}</td></tr>
        <tr><td>${H2} + ½ ${O2} → ${H2O}</td><td>${f(M.DH_H2 / 2)}</td></tr>
        <tr><td>2 ${H2O} → 2 ${H2} + ${O2}</td><td>${sg(-M.DH_H2)}</td></tr>
      </table>
      <p>Si reduces los coeficientes a la mitad, Δ<i>H</i> se reduce a la mitad; si inviertes la reacción, Δ<i>H</i> cambia de signo.</p>
      <p><b>Ejemplo.</b> ¿Cuánto calor libera la combustión de ${f(M.BURN.g)} g de ${H2}?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{H}_2} &= \frac{${f(M.BURN.g)}}{${M.M_H2}} = ${(M.BURN.g / M.M_H2).toFixed(3)}\ \text{mol} \\ n_\text{rxn} &= \frac{${(M.BURN.g / M.M_H2).toFixed(3)}}{2} = ${M.BURN_NRXN.toFixed(3)}\ \text{mol} \\ q &= ${M.BURN_NRXN.toFixed(3)} \times (${t(M.DH_H2)}) \\ &= ${t(M.BURN_Q, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Salen unos ${f(-M.BURN_Q, 0)} kJ en forma de calor. En la figura cada evento es un mol de reacción, y cada uno suma ${f(-M.DH_H2)} kJ al calor liberado.</p>`,
    cam: { target: [ST.rxn - 0.3, 0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'heatbar', look: {}, scene: 'rxn',
    fig: "Cada mol de reacción, el mismo calor",
  },
  {
    kicker: '6.7', title: "Entalpías de enlace", sub: "se requiere energía para romper, se libera al formar",
    body: `
      <p class="lede">Una reacción puede imaginarse en dos etapas: se rompen todos los enlaces de los reactivos y después se forman todos los enlaces de los productos. Romper enlaces cuesta energía; formarlos la libera.</p>
      <p>La <b>entalpía de enlace</b> es la energía necesaria para romper un mol de un enlace en fase gaseosa. Las tablas dan promedios de muchas moléculas:</p>
      <table class="data">
        <tr><th>enlace</th>${Object.keys(M.BE).map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>kJ/mol</th>${Object.values(M.BE).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H = &\textstyle\sum(\text{bonds broken}) \\ &- \textstyle\sum(\text{bonds formed})\end{aligned}`)}</div>
      <p><b>Ejemplo.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(g). Dibuja las estructuras y cuenta los enlaces: se rompen 4 C–H y 2 O=O; se forman 2 C=O y 4 O–H. En kJ por mol de reacción:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in} &= 4(${M.BE['C–H']}) + 2(${M.BE['O=O']}) = ${M.BE_IN} \\ \text{out} &= 2(${M.BE['C=O']}) + 4(${M.BE['O–H']}) = ${M.BE_OUT} \\ \Delta H &= ${M.BE_IN} - ${M.BE_OUT} = ${M.DH_BOND}\ \text{kJ}\end{aligned}`)}</div>
      <p>Los enlaces que se forman son más fuertes que los que se rompen, así que la reacción es exotérmica. El valor medido es ${f(M.DH_COMB_G)} kJ: la estimación se acerca, pero no es exacta, porque cada valor de la tabla es un promedio y no el enlace de esta molécula.</p>`,
    cam: { target: [ST.bond + 1.2, 0.6, 0], az: 0, el: 5, dist: 34 }, lit: 'dHbond', look: {}, scene: 'bond',
    fig: "Enlaces rotos, enlaces formados",
  },
  {
    kicker: '6.8', title: "Entalpía de formación", sub: "cada compuesto medido a partir de sus elementos",
    body: `
      <p class="lede">La <b>entalpía estándar de formación</b>, Δ<i>H</i>°<sub>f</sub>, es el cambio de entalpía cuando se forma un mol de un compuesto a partir de sus elementos en su estado estándar (1 atm, normalmente 25 °C).</p>
      <p>Para un elemento en su estado estándar, como ${O2}(g), ${H2}(g) o C(s, grafito), Δ<i>H</i>°<sub>f</sub> = 0. La formación se define a partir de los elementos, así que los elementos son el cero.</p>
      <table class="data">
        <tr><th>sustancia</th><td>${CH4}(g)</td><td>${CO2}(g)</td><td>${H2O}(l)</td><td>${H2O}(g)</td></tr>
        <tr><th>Δ<i>H</i>°<sub>f</sub> (kJ/mol)</th><td>${f(D.CH4)}</td><td>${f(D.CO2)}</td><td>${f(D.H2Ol)}</td><td>${f(D.H2Og)}</td></tr>
      </table>
      <p>Cualquier reacción puede realizarse, en papel, descomponiendo los reactivos en elementos y formando después los productos. Eso da</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ_\text{rxn} = &\textstyle\sum n\,\Delta H^\circ_f(\text{products}) \\ &- \textstyle\sum n\,\Delta H^\circ_f(\text{reactants})\end{aligned}`)}</div>
      <p><b>Ejemplo.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(l):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ &= [${t(D.CO2)} + 2(${t(D.H2Ol)})] \\ &\quad - [${t(D.CH4)} + 2(0)] \\ &= ${t(M.DH_COMB)}\ \text{kJ/mol}_\text{rxn}\end{aligned}`)}</div>
      <p>Multiplica cada Δ<i>H</i>°<sub>f</sub> por su coeficiente y fíjate en el estado: con agua gaseosa se obtiene ${f(M.DH_COMB_G)} kJ.</p>`,
    cam: { target: [ST.form + 1.2, 0.2, 0], az: 0, el: 5, dist: 36 }, lit: 'dHform', look: {}, scene: 'form',
    fig: "A través de los elementos",
  },
  {
    kicker: '6.9', title: "Ley de Hess", sub: "suma los pasos, suma sus ΔH",
    body: `
      <p class="lede">La entalpía es una <b>función de estado</b>: Δ<i>H</i> depende solo del estado inicial y del final, no del camino. Así, si una reacción es la suma de varios pasos, su Δ<i>H</i> es la suma de los de ellos. Esa es la <b>ley de Hess</b>.</p>
      <p>El carbono puede quemarse directamente hasta ${CO2}, o primero hasta CO y luego hasta ${CO2}:</p>
      <table class="data">
        <tr><td>C(s) + ½ ${O2}(g) → CO(g)</td><td>${f(M.HESS.co)} kJ</td></tr>
        <tr><td>CO(g) + ½ ${O2}(g) → ${CO2}(g)</td><td>${f(M.HESS_2)} kJ</td></tr>
        <tr><th>C(s) + ${O2}(g) → ${CO2}(g)</th><th>${f(M.HESS.co2)} kJ</th></tr>
      </table>
      <p>Para que varias ecuaciones sumen una ecuación objetivo: <b>invierte</b> una y cambia el signo de su Δ<i>H</i>; <b>multiplica</b> una por un factor y multiplica su Δ<i>H</i> por el mismo factor; después suma, cancelando lo que aparece en ambos lados.</p>
      <p><b>Ejemplo.</b> Encuentra Δ<i>H</i> para 2 C(s) + ${H2}(g) → C<sub>2</sub>H<sub>2</sub>(g) a partir de tres combustiones:</p>
      <table class="data">
        <tr><td>(1) C(s) + ${O2} → ${CO2}</td><td>${f(M.ACET.c)}</td><td>× 2</td></tr>
        <tr><td>(2) ${H2} + ½ ${O2} → ${H2O}(l)</td><td>${f(M.ACET.h2)}</td><td>sin cambio</td></tr>
        <tr><td>(3) C<sub>2</sub>H<sub>2</sub> + ⁵⁄₂ ${O2} → 2 ${CO2} + ${H2O}(l)</td><td>${f(M.ACET.c2h2)}</td><td>invertida</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= 2(${t(M.ACET.c)}) + (${t(M.ACET.h2)}) \\ &\quad + ${t(-M.ACET.c2h2)} \\ &= ${sg(M.ACET_DH).replace('−', '-')}\ \text{kJ}\end{aligned}`)}</div>
      <p>El ${CO2}, el agua y el ⁵⁄₂ ${O2} se cancelan, y queda la ecuación objetivo. La respuesta es positiva: el acetileno está ${f(M.ACET_DH)} kJ por encima de sus elementos.</p>`,
    cam: { target: [ST.hess + 0.4, 0.2, 0], az: 0, el: 5, dist: 32 }, lit: 'direct', look: {}, scene: 'hess',
    fig: "Dos caminos, un mismo ΔH",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const T1 = x => `${x.toFixed(1)} °C`;
export const PLATES = {
  coldpack: { text: `${M.PACK.salt.toFixed(1)} g de NH₄NO₃ disolviéndose en ${M.PACK.water.toFixed(1)} g de agua. Al disolverse absorbe calor, así que el agua a su alrededor se enfría: endotérmico.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["ΔH de disolución", `+${S.cold.dH} kJ/mol`], ['temperature', T1(M.packT('cold', s.c))]] },
  hotpack: { text: `${M.PACK.salt.toFixed(1)} g de CaCl₂ disolviéndose en ${M.PACK.water.toFixed(1)} g de agua. Sus iones atraen con fuerza al agua; formar esas atracciones libera más energía de la que cuesta romper el cristal, así que el agua se calienta: exotérmico.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["ΔH de disolución", `${f(S.hot.dH)} kJ/mol`], ['temperature', T1(M.packT('hot', s.c))]] },
  heatIn: { text: "Calor que fluye del entorno hacia el sistema. Fluye solo mientras la sal se disuelve.", facts: s => [["calor absorbido hasta ahora", `${(M.packQ('cold') * M.packU(s.c)).toFixed(2)} kJ`]] },
  heatOut: { text: "Calor que fluye del sistema hacia el entorno. El termómetro mide el entorno, así que la lectura sube.", facts: s => [["calor liberado hasta ahora", `${(-M.packQ('hot') * M.packU(s.c)).toFixed(2)} kJ`]] },
  exoDiag: { text: "Metano en combustión. Los productos quedan por debajo de los reactivos; la diferencia se libera como calor.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol de reacción`]] },
  endoDiag: { text: "Nitrógeno y oxígeno formando NO, como en un motor caliente. Los productos quedan por encima de los reactivos; la diferencia se absorbió como calor.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol de reacción`]] },
  dHexo: { text: "ΔH = H(productos) − H(reactivos). Hacia abajo: negativo, exotérmico.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol de reacción`]] },
  dHendo: { text: "ΔH = H(productos) − H(reactivos). Hacia arriba: positivo, endotérmico.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol de reacción`]] },
  eaExo: { text: "La energía de activación: cuánto se eleva la barrera por encima de los reactivos. Determina la rapidez, no ΔH.", facts: () => [] },
  eaEndo: { text: "La energía de activación de una reacción endotérmica es al menos tan grande como su ΔH, porque la barrera queda por encima de los productos.", facts: () => [] },
  tgraph: { text: "Ambas temperaturas en función del tiempo. Se acercan a la misma temperatura final y luego permanecen en ella: equilibrio térmico.", facts: s => [['copper', T1(M.tCu(s.c))], ['water', T1(M.tW(s.c))], ['final', T1(M.T_FINAL)]] },
  copper: { text: `${EQ.mCu.toFixed(1)} g de cobre, c = ${M.C_CU} J/g °C. Su capacidad calorífica es de solo ${M.CCU.toFixed(1)} J/°C, así que cambia de temperatura con facilidad.`, facts: s => [['temperature', T1(M.tCu(s.c))], ["capacidad calorífica mc", `${M.CCU.toFixed(1)} J/°C`]] },
  water: { text: `${EQ.mW.toFixed(1)} g de agua, c = ${M.C_WATER} J/g °C: una capacidad calorífica de ${M.CW.toFixed(0)} J/°C, más de veinte veces la del cobre.`, facts: s => [['temperature', T1(M.tW(s.c))], ["capacidad calorífica mc", `${M.CW.toFixed(0)} J/°C`]] },
  flow: { text: "Calor: energía que pasan las partículas más rápidas del cuerpo caliente a las más lentas del cuerpo frío, mediante colisiones en la frontera. Disminuye a medida que las temperaturas se acercan y se detiene cuando son iguales.", facts: s => [["calor transferido hasta ahora", `${M.eqQ(s.c).toFixed(0)} J`], ["en total", `${M.Q_EQ.toFixed(0)} J`]] },
  cup: { text: "Dos vasos de espuma anidados y una tapa. La espuma conduce mal el calor, así que casi todo el calor de la reacción se queda en la disolución. La capacidad calorífica del propio vaso se considera despreciable.", facts: () => [] },
  soln: { text: `${M.CAL_MASS.toFixed(1)} g de disolución, con el calor específico del agua. El H₃O⁺ (rojo) y el OH⁻ (azul) se encuentran y forman agua, liberando calor en ella.`, facts: s => [['temperature', T1(M.calT(s.c))], ["calor ganado hasta ahora", `${(M.CAL_MASS * M.C_WATER * (M.calT(s.c) - CAL.Ti)).toFixed(0)} J`]] },
  thermo: { text: "El termómetro mide la disolución, el entorno de la reacción. Si la temperatura sube, la reacción es exotérmica.", facts: s => [['reading', T1(M.calT(s.c))]] },
  tcurve: { text: `La temperatura, constante en ${CAL.Ti.toFixed(1)} °C hasta que se mezclan las disoluciones, y luego sube rápidamente hasta ${CAL.Tf.toFixed(1)} °C.`, facts: s => [["T ahora", T1(M.calT(s.c))], ['ΔT', `${M.CAL_DT.toFixed(1)} °C`], ["q = mcΔT", `${M.CAL_Q.toFixed(0)} J`]] },
  hcurve: { text: "Temperatura en función del calor suministrado. Inclinada mientras se calienta una fase; plana a 0 °C y 100 °C durante los cambios de fase.", facts: s => { const q = M.heatQ(s.c); return [["calor agregado", `${q.toFixed(1)} kJ`], ['temperature', T1(M.heatT(q))], ['now', M.heatStage(q)]]; } },
  sample: { text: "Las moléculas del agua: fijas en una red que vibra, luego deslizándose unas sobre otras, luego volando libres. El calor de los tramos planos se usa para separarlas.", facts: s => { const q = M.heatQ(s.c); return [["líquido o gas", `${(100 * M.melted(q)).toFixed(0)}%`], ['gas', `${(100 * M.boiled(q)).toFixed(0)}%`]]; } },
  mix: { text: "Dos H₂ y un O₂ se convierten en dos H₂O: una vez la ecuación tal como está escrita. Cada destello es el calor liberado.", facts: s => [["moles de reacción", M.rxnDone(s.c).toFixed(2)]] },
  heatbar: { text: `El calor liberado: ${f(-M.DH_H2)} kJ por mol de reacción, así que crece en pasos iguales.`, facts: s => [['released', `${(-M.DH_H2 * M.rxnDone(s.c)).toFixed(1)} kJ`], ['ΔH', `${f(M.DH_H2)} kJ/mol de reacción`]] },
  atoms: { text: "El metano y dos moléculas de oxígeno se separan en átomos, que luego se unen para formar dióxido de carbono y dos moléculas de agua.", facts: s => { const b = M.bondStep(s.c); return [["enlaces rotos", `${Math.min(Math.floor(b), 6)} de 6`], ["enlaces formados", `${Math.max(Math.floor(b) - 6, 0)} de 6`]]; } },
  ladder: { text: "La entalpía, paso a paso: sube con la entalpía de cada enlace que se rompe y baja con la de cada enlace que se forma.", facts: s => [["H ahora", `${f(M.bondH(M.bondStep(s.c)), 0)} kJ`], ["arriba (átomos libres)", `+${M.BE_IN} kJ`]] },
  dHbond: { text: "Donde termina la escalera: enlaces rotos menos enlaces formados.", facts: () => [['broken', `${M.BE_IN} kJ`], ['formed', `${M.BE_OUT} kJ`], ['ΔH', `${M.DH_BOND} kJ`]] },
  elements: { text: "Carbono, hidrógeno y oxígeno en sus estados estándar. Su entalpía de formación es cero por definición: es el nivel a partir del cual se mide cada ΔH°f.", facts: () => [['ΔH°f', '0']] },
  reactants: { text: "Un mol de CH₄ y dos de O₂.", facts: () => [["Σ nΔH°f", `${f(D.CH4)} kJ`]] },
  products: { text: "Un mol de CO₂ y dos de H₂O líquida.", facts: () => [["Σ nΔH°f", `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  formPath: { text: "Arriba: descomponer el CH₄ en sus elementos, lo inverso de su formación. Abajo: formar CO₂ y dos H₂O a partir de los elementos.", facts: () => [['up', `+${f(-D.CH4)} kJ`], ['down', `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  dHform: { text: "La reacción va directo de los reactivos a los productos; el ΔH es el mismo que por el camino a través de los elementos.", facts: () => [['ΔH°rxn', `${f(M.DH_COMB)} kJ`]] },
  hessTop: { text: "Grafito y oxígeno: elementos, H = 0.", facts: () => [] },
  hessMid: { text: "Monóxido de carbono y el oxígeno que aún falta por reaccionar. No todos los caminos tienen que pasar por aquí.", facts: () => [["ΔH°f del CO", `${f(D.CO)} kJ/mol`]] },
  hessBot: { text: "Dióxido de carbono.", facts: () => [["ΔH°f del CO₂", `${f(D.CO2)} kJ/mol`]] },
  direct: { text: "Carbono quemado directamente a CO₂.", facts: () => [['ΔH', `${f(M.HESS.co2)} kJ`]] },
  twostep: { text: "De carbono a CO, y luego de CO a CO₂. Los dos pasos suman el total: mismo inicio, mismo final, mismo ΔH.", facts: () => [["paso 1", `${f(M.HESS.co)} kJ`], ["paso 2", `${f(M.HESS_2)} kJ`], ['sum', `${f(M.HESS.co + M.HESS_2)} kJ`]] },
};
