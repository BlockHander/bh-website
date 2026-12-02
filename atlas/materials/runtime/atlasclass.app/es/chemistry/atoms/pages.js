// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n - 1)}\\times10^{${e}}`; };
const { MASS: A } = M;
const pctH = 100 - M.PCT_C;
const ion = (el, q) => `${el}<sup>${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '+' : '−'}</sup>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Estructura atómica y propiedades", sub: "el mol, la capa, el espectro",
    body: `
      <p class="lede">Los átomos son demasiado pequeños para contarlos uno por uno. La química los cuenta pesando y explica lo que hacen según dónde están sus electrones.</p>
      <p>La figura es el <b>modelo de capas</b> de un átomo. El núcleo contiene los protones (rojo) y los neutrones. Los electrones están en capas a su alrededor, retenidos por su atracción hacia el núcleo. Como la figura agrega un protón y un electrón a la vez, va del hidrógeno, <i>Z</i> = 1, al calcio, <i>Z</i> = 20.</p>
      <p>Los electrones de la capa más externa son los <b>electrones de valencia</b> (rojo). Son los que un átomo pierde, gana o comparte, así que determinan cómo se comporta un elemento.</p>
      <p>Este capítulo cuenta átomos con el mol, lee isótopos en un espectro de masas y calcula la composición de compuestos y mezclas. Luego construye los átomos capa por capa con la ley de Coulomb, comprueba las capas con espectros fotoelectrónicos y explica las tendencias periódicas y las cargas de los iones.</p>`,
    cam: { target: [ST.shell + 1.0, 0, 0], az: 16, el: 10, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "Un átomo, construido un electrón a la vez",
  },
  {
    kicker: '1.1', title: "Contar átomos pesando", sub: "moles y masa molar",
    body: `
      <p class="lede">Cada platillo recibe el mismo número de átomos, carbono a la izquierda y magnesio a la derecha. El platillo de magnesio siempre pesa ${f(A.Mg / A.C)} veces más.</p>
      <p>Los átomos tienen masas diminutas, por lo que se miden en <b>unidades de masa atómica</b> (uma): 1 uma = ${sci(M.AMU_G, 5)} g. Un átomo promedio de carbono tiene una masa de ${A.C} uma, y uno de magnesio, ${A.Mg} uma.</p>
      <p>Un <b>mol</b> son ${sci(M.NA, 4)} partículas, el <b>número de Avogadro</b> <i>N</i><sub>A</sub>. Se elige de modo que un mol de átomos tenga una masa en gramos igual a la masa de un átomo en uma. Esa masa es la <b>masa molar</b>: ${A.C} g/mol para el carbono y ${A.Mg} g/mol para el magnesio.</p>
      <div class="eq">${tex(String.raw`n = \frac{m}{M} \qquad N = n\,N_\text{A}`)}</div>
      <p>Aquí <i>n</i> es la cantidad en moles, <i>m</i> la masa, <i>M</i> la masa molar y <i>N</i> el número de partículas. ¿Cuántos átomos hay en ${f(M.EX1.g)} g de magnesio?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.EX1.g)}\ \text{g}}{${A.Mg}\ \text{g/mol}} = ${M.EX1.mol.toFixed(4)}\ \text{mol} \\ N &= ${M.EX1.mol.toFixed(4)} \times ${sciT(M.NA, 4)} = ${sciT(M.EX1.atoms)}\end{aligned}`)}</div>
      <p>La masa molar de un compuesto es la suma de las masas molares de sus átomos: H<sub>2</sub>O es 2(${A.H}) + ${f(A.O)} = ${f(M.molar({ H: 2, O: 1 }))} g/mol.</p>`,
    cam: { target: [ST.mole, -0.2, 0], az: 10, el: 14, dist: 25 }, lit: 'pileMg', look: {}, scene: 'mole',
    fig: "El mismo número de átomos, masas distintas",
  },
  {
    kicker: '1.2', title: "Isótopos y masa promedio", sub: "el espectro de masas de un elemento",
    body: `
      <p class="lede">Los átomos de un elemento tienen todos el mismo número de protones, pero no siempre el mismo número de neutrones. Estas versiones son <b>isótopos</b> y difieren en masa.</p>
      <p>Un <b>espectro de masas</b> de un elemento muestra un pico por cada isótopo. La posición del pico es la masa del isótopo; su altura es la <b>abundancia relativa</b> del isótopo, el porcentaje de los átomos que son de ese isótopo. El magnesio tiene tres:</p>
      <table class="data">
        <tr><th>isótopo</th>${M.MG_ISO.map(i => `<td><sup>${i.A}</sup>Mg</td>`).join('')}</tr>
        <tr><th>masa (uma)</th>${M.MG_ISO.map(i => `<td>${i.m.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>abundancia (%)</th>${M.MG_ISO.map(i => `<td>${i.pct.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>La <b>masa atómica promedio</b> de la tabla periódica es la media de todos los átomos, así que cada isótopo cuenta según su abundancia:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${M.MG_ISO.map(i => `${i.m.toFixed(3)}(${(i.pct / 100).toFixed(4)})`).join(' \\ &+ ')} \\ &= ${M.MG_AVG.toFixed(2)}\ \text{amu}\end{aligned}`)}</div>
      <p>En la figura los átomos se cuentan uno por uno. Al principio los picos y el promedio rojo saltan de un lado a otro; a medida que crece la cuenta se estabilizan en el espectro real y en ${M.MG_AVG.toFixed(2)} uma.</p>
      <p>Ningún átomo de magnesio tiene una masa de ${M.MG_AVG.toFixed(2)} uma: es un promedio. El promedio queda más cerca del isótopo más abundante. El cloro es ${M.CL_ISO[0].pct}% <sup>35</sup>Cl y ${M.CL_ISO[1].pct}% <sup>37</sup>Cl, así que su promedio, ${M.CL_AVG.toFixed(2)} uma, queda mucho más cerca de 35 que de 37.</p>`,
    cam: { target: [ST.ms, 0.1, 0], az: -6, el: 4, dist: 25 }, lit: 'avg', look: {}, scene: 'ms',
    fig: "El espectro de masas del magnesio",
  },
  {
    kicker: '1.3', title: "Composición fija", sub: "porcentaje en masa y fórmula empírica",
    body: `
      <p class="lede">Un compuesto puro tiene la misma composición en cada muestra: los mismos elementos en la misma proporción en masa. Esta es la <b>ley de las proporciones definidas</b>.</p>
      <p>El <b>porcentaje en masa</b> de un elemento en un compuesto es la masa de ese elemento en un mol del compuesto entre la masa molar. Para el eteno, C<sub>2</sub>H<sub>4</sub>:</p>
      <div class="eq">${tex(String.raw`\%\,\text{C} = \frac{2(${A.C})}{${f(M.molar(M.ETHENE))}} \times 100 = ${M.PCT_C.toFixed(1)}\%`)}</div>
      <p>La <b>fórmula empírica</b> da la razón entera más simple de átomos. El eteno y el ciclopropano, C<sub>3</sub>H<sub>6</sub>, se descomponen ambos en unidades de CH<sub>2</sub>, así que los dos tienen la fórmula empírica CH<sub>2</sub> y los mismos porcentajes en masa, ${M.PCT_C.toFixed(1)}% de C y ${pctH.toFixed(1)}% de H. Solo con datos de masa se halla la fórmula empírica, no la molecular.</p>
      <p>De los porcentajes en masa a una fórmula: toma 100 g, de modo que cada porcentaje son gramos; convierte a moles; divide entre el menor. Un compuesto tiene ${M.EX3.pct.C}% de C, ${M.EX3.pct.H}% de H y ${M.EX3.pct.O}% de O:</p>
      <table class="data">
        <tr><th></th><th>gramos</th><th>moles</th><th>÷ el menor</th></tr>
        ${Object.entries(M.EX3.pct).map(([el, p]) => `<tr><th>${el}</th><td>${p}</td><td>${p} / ${A[el]} = ${M.EX3.mol[el].toFixed(3)}</td><td>${(M.EX3.mol[el] / M.EX3.min).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>La razón es 1 : 2 : 1, así que la fórmula empírica es CH<sub>2</sub>O. La glucosa, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, tiene esta composición.</p>`,
    cam: { target: [ST.comp + 0.6, 0.3, 0], az: 8, el: 8, dist: 26 }, lit: 'massbar', look: {}, scene: 'comp',
    fig: "Dos compuestos, una fórmula empírica",
  },
  {
    kicker: '1.4', title: "Las mezclas varían", sub: "la composición de las mezclas",
    body: `
      <p class="lede">Una <b>mezcla</b> es la unión de dos o más sustancias que no están combinadas químicamente. A diferencia de un compuesto puro, su composición puede variar de una muestra a otra.</p>
      <p>La muestra de la figura es una mezcla de cloruro de sodio y cloruro de potasio. Cada sal pura tiene su propio porcentaje fijo de cloro en masa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{NaCl:}\ \frac{${A.Cl}}{${f(M.NACL)}} &= ${M.CL_NACL.toFixed(2)}\%\ \text{Cl} \\ \text{KCl:}\ \frac{${A.Cl}}{${f(M.KCL)}} &= ${M.CL_KCL.toFixed(2)}\%\ \text{Cl}\end{aligned}`)}</div>
      <p>Al cambiar la mezcla, el porcentaje de cloro se desplaza sobre una recta entre esos dos valores. Si <i>x</i> es la fracción en masa de NaCl:</p>
      <div class="eq">${tex(String.raw`\%\,\text{Cl} = ${M.CL_NACL.toFixed(2)}\,x + ${M.CL_KCL.toFixed(2)}\,(1 - x)`)}</div>
      <p>El análisis elemental funciona al revés. Se encuentra que una muestra tiene ${f(M.EX4.pctCl, 1)} % de Cl en masa. Entonces</p>
      <div class="eq">${tex(String.raw`x = \frac{${f(M.EX4.pctCl, 1)} - ${M.CL_KCL.toFixed(2)}}{${M.CL_NACL.toFixed(2)} - ${M.CL_KCL.toFixed(2)}} = ${M.EX4.x.toFixed(3)}`)}</div>
      <p>por lo que la muestra tiene ${f(100 * M.EX4.x, 1)} % de NaCl en masa. El mismo razonamiento sirve para hallar la pureza de una muestra: si una impureza no contiene nada del elemento medido, la impureza reduce el porcentaje en masa por debajo del valor del compuesto puro.</p>`,
    cam: { target: [ST.mix - 0.3, 0.2, 0], az: 0, el: 4, dist: 37 }, lit: 'clLine', look: {}, scene: 'mix',
    fig: "Una mezcla cuya composición cambia",
  },
  {
    kicker: '1.5', title: "Electrones en capas", sub: "Ley de Coulomb y configuración electrónica",
    body: `
      <p class="lede">Un átomo es un núcleo positivo, pequeño y denso, con electrones negativos a su alrededor. El número atómico <i>Z</i> es el número de protones, y en un átomo neutro también es el número de electrones.</p>
      <p>Lo que retiene a un electrón es su atracción electrostática hacia el núcleo. La <b>ley de Coulomb</b> dice que la fuerza entre dos cargas crece con las cargas y disminuye con el cuadrado de la distancia entre ellas:</p>
      <div class="eq">${tex(String.raw`F \propto \frac{q_1 q_2}{r^2}`)}</div>
      <p>Así, un electrón está más fuertemente retenido, y se necesita más energía para quitarlo, cuando el núcleo tiene más protones o cuando el electrón está más cerca de él.</p>
      <p>Los electrones ocupan <b>capas</b> (<i>n</i> = 1, 2, 3, …) a distancias cada vez mayores, y cada capa tiene <b>subcapas</b>: s contiene 2 electrones, p contiene 6. Los electrones llenan primero las subcapas de menor energía (el <b>principio de aufbau</b>), en el orden 1s, 2s, 2p, 3s, 3p, 4s. El diagrama de orbitales de la derecha muestra cada orbital como una casilla con un máximo de dos electrones de espín opuesto. El resultado es la <b>configuración electrónica</b>:</p>
      <table class="data">
        ${[7, 11, 17, 20].map(z => `<tr><th>${M.SYM[z]} (<i>Z</i> = ${z})</th><td>${M.configText(z)}</td></tr>`).join('')}
      </table>
      <p>Las capas internas llenas son los <b>electrones de core</b>. Están entre el núcleo y los electrones de valencia y los <b>apantallan</b>: el único electrón 3s del sodio siente sus 11 protones parcialmente cancelados por 10 electrones internos, por lo que está débilmente retenido.</p>
      <p>La configuración de un ion se deduce de su número de electrones: Na<sup>+</sup> tiene 10 electrones, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>, y Cl<sup>−</sup> tiene 18, la configuración del argón.</p>`,
    cam: { target: [ST.shell + 1.1, 0, 0], az: 6, el: 6, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "Llenado de capas y subcapas",
  },
  {
    kicker: '1.6', title: "Medición de las capas", sub: "espectroscopia fotoelectrónica",
    body: `
      <p class="lede">La espectroscopía de fotoelectrones (PES) pone a prueba directamente el modelo de capas. Fotones de alta energía arrancan electrones de los átomos y se mide la energía que necesitó cada electrón para escapar.</p>
      <p>Esa energía es la <b>energía de enlace</b> del electrón. La energía del fotón se conoce, así que la energía cinética del electrón al salir la determina: energía de enlace = energía del fotón − energía cinética.</p>
      <p>Los electrones de la misma subcapa tienen la misma energía de enlace, así que cada subcapa produce un pico. La <b>posición</b> de un pico es su energía de enlace: qué tan fuertemente está retenida esa subcapa. Su <b>altura</b> es proporcional al número de electrones que contiene. Silicio:</p>
      <table class="data">
        <tr><th>subcapa</th>${M.PES.Si.map(([l]) => `<td>${l}</td>`).join('')}</tr>
        <tr><th>energía de enlace (MJ/mol)</th>${M.PES.Si.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>altura relativa</th>${M.PES.Si.map(([, , k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>La energía de enlace se grafica aumentando hacia la izquierda y, en la figura, en escala logarítmica para que 178 y 0.79 quepan en un solo eje. Cinco picos son cinco subcapas, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>2</sup>; las alturas suman ${M.SI_ELECTRONS}, el número atómico del silicio.</p>
      <p>El espectro sigue la ley de Coulomb. Los electrones 1s están más cerca del núcleo y sin apantallar, por eso su pico queda muy a la izquierda. La misma subcapa tiene mayor energía de enlace en un elemento con más protones: 1s es ${M.PES.Na[0][1]} MJ/mol en el sodio y ${M.PES.Mg[0][1]} MJ/mol en el magnesio.</p>`,
    cam: { target: [ST.pes - 1.3, 0.1, 0], az: -4, el: 5, dist: 33 }, lit: 'spectrum', look: {}, scene: 'pes',
    fig: "El espectro fotoelectrónico del silicio",
  },
  {
    kicker: '1.7', title: "Tendencias periódicas", sub: "tamaño, energía de ionización y electronegatividad",
    body: `
      <p class="lede">A lo largo de un periodo los átomos se hacen más pequeños y retienen sus electrones con más fuerza. Al bajar por un grupo se hacen más grandes y los retienen con menos fuerza. La ley de Coulomb y el modelo de capas explican ambas cosas.</p>
      <p><b>A lo largo de un periodo</b> cada elemento tiene un protón más, pero el nuevo electrón entra en la misma capa. El núcleo atómico interno no cambia, así que el apantallamiento casi no varía y los electrones de valencia son atraídos con más fuerza. <b>Al bajar por un grupo</b> cada elemento agrega una capa: los electrones de valencia están más lejos y apantallados por más electrones internos.</p>
      <table class="data">
        <tr><th>periodo 3</th>${M.ROWS[1].map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>radio (pm)</th>${M.ROWS[1].map(s => `<td>${M.RADIUS[s]}</td>`).join('')}</tr>
        <tr><th><i>IE</i><sub>1</sub> (kJ/mol)</th>${M.ROWS[1].map(s => `<td>${M.IE1[M.zOf(s)]}</td>`).join('')}</tr>
      </table>
      <p>El <b>radio atómico</b> disminuye a lo largo de un periodo y aumenta al bajar por un grupo. La <b>primera energía de ionización</b>, la energía para quitar un electrón a un átomo gaseoso, hace lo contrario: es la más baja en los metales alcalinos y la más alta en los gases nobles. Dos pequeñas caídas, en el boro y en el oxígeno del periodo 2 (aluminio y azufre en el periodo 3), provienen de la estructura de las subcapas; el patrón general es el coulombiano.</p>
      <p>La <b>electronegatividad</b>, la atracción de un átomo sobre los electrones de un enlace que comparte, sigue a la energía de ionización: aumenta a lo largo de un periodo y disminuye al bajar por un grupo, por lo que el flúor es el elemento más electronegativo. La <b>afinidad electrónica</b>, el cambio de energía cuando un átomo gana un electrón, también tiende a ser más favorable a lo largo de un periodo.</p>
      <p>Los iones difieren de sus átomos en tamaño: un catión es más pequeño que su átomo, pues perdió sus electrones externos, y un anión es más grande, porque los demás electrones repelen a su electrón extra.</p>
    `,
    cam: { target: [ST.trend, -0.5, 0], az: 0, el: 3, dist: 38 }, lit: 'radii', look: {}, scene: 'trend',
    fig: "Radio atómico y primera energía de ionización",
  },
  {
    kicker: '1.8', title: "Los electrones de valencia forman iones", sub: "cargas y fórmulas de los compuestos iónicos",
    body: `
      <p class="lede">El sodio tiene un electrón de valencia y el cloro tiene siete. Cuando reaccionan, el sodio pierde su electrón, el cloro lo gana y los dos iones se atraen.</p>
      <p>En un elemento de los grupos principales, el número de electrones de valencia se deduce de su grupo, y la carga típica de su ion se deduce de ese número. Los metales pierden sus electrones de valencia; los no metales ganan los necesarios para llenar su capa de valencia. De cualquier modo, el ion tiene la configuración electrónica de un gas noble.</p>
      <table class="data">
        <tr><th>grupo</th><td>1</td><td>2</td><td>13</td><td>15</td><td>16</td><td>17</td></tr>
        <tr><th>electrones de valencia</th><td>1</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td></tr>
        <tr><th>ion</th><td>${ion("Na", 1)}</td><td>${ion("Mg", 2)}</td><td>${ion("Al", 3)}</td><td>${ion('N', -3)}</td><td>${ion('O', -2)}</td><td>${ion("Cl", -1)}</td></tr>
      </table>
      <p>El sodio se detiene en +1 porque su siguiente electrón es un electrón interno. Su primera energía de ionización es ${M.IE_NA[0]} kJ/mol, pero la segunda es ${M.IE_NA[1]} kJ/mol: ese electrón está en la segunda capa, más cerca del núcleo y sin el apantallamiento del electrón 3s que se fue.</p>
      <p>La atracción entre los iones es de nuevo coulombiana, y un compuesto iónico no tiene carga neta, así que su fórmula equilibra las cargas: NaCl, MgCl<sub>2</sub>, Na<sub>2</sub>O, Al<sub>2</sub>O<sub>3</sub>. Los elementos del mismo grupo forman iones con la misma carga y, por tanto, compuestos de la misma forma: Na<sub>2</sub>O y K<sub>2</sub>O, MgCl<sub>2</sub> y CaCl<sub>2</sub>.</p>
      <p>En el sólido, los iones de carga opuesta se rodean entre sí en una <b>red cristalina</b>: en el cloruro de sodio cada Na<sup>+</sup> tiene seis vecinos Cl<sup>−</sup>, y cada Cl<sup>−</sup> seis Na<sup>+</sup>.</p>`,
    cam: { target: [ST.ionic - 0.6, 0, 0], az: 4, el: 8, dist: 31 }, lit: 'transfer', look: {}, scene: 'ionic',
    fig: "Un electrón se mueve; dos iones se atraen",
  },
];

const F = (x, n = 2) => f(x, n);
const shellFacts = (s, pick) => { const z = M.shellZ(s.c), sh = M.shells(z), nv = sh.findLastIndex(k => k > 0); return pick(z, sh, nv); };
export const PLATES = {
  scales: { text: "Dos básculas. Cada platillo se hunde en proporción a la masa de su pila, así que el platillo de magnesio siempre se hunde casi el doble.", facts: s => { const n = M.moleN(s.c); return [["cada montón", `${F(n, 3)} mol`], ['carbon', `${F(n * A.C)} g`], ['magnesium', `${F(n * A.Mg)} g`]]; } },
  pileC: { text: `Átomos de carbono, con masa promedio de ${A.C} uma cada uno. Un mol de ellos tiene una masa de ${A.C} g. Cada bola representa ${M.MOLE.per} mol.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['atoms', n ? sci(n * M.NA) : '0'], ['mass', `${F(n * A.C)} g`]]; } },
  pileMg: { text: `Átomos de magnesio, con masa promedio de ${A.Mg} uma cada uno, es decir, ${A.Mg} g por mol. El mismo número de átomos que la pila de carbono, con ${f(A.Mg / A.C)} veces la masa.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['mass', `${F(n * A.Mg)} g`], ["razón de masas Mg : C", f(A.Mg / A.C)]]; } },
  peaks: { text: "Un pico por cada isótopo del magnesio. Conforme se cuentan más átomos, las alturas se estabilizan en las abundancias de los isótopos.", facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return M.MG_ISO.map((i, k) => [`${i.A}Mg (${i.m.toFixed(3)} uma)`, t ? `${n[k]} de ${t} contados` : '—']); } },
  avg: { text: `La línea roja es la masa promedio de los átomos contados hasta ahora; la línea azul delgada es la masa atómica promedio, ${M.MG_AVG.toFixed(2)} uma. El promedio está ponderado por la abundancia, por eso queda cerca del ²⁴Mg.`, facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return [["iones contados", `${t}`], ["promedio acumulado", t ? `${M.msAvg(n).toFixed(3)} amu` : '—'], ["masa atómica promedio", `${M.MG_AVG.toFixed(3)} amu`]]; } },
  ethene: { text: "Eteno, C₂H₄: dos carbonos unidos por un doble enlace, con dos hidrógenos en cada uno. Se separa en dos unidades CH₂.", facts: () => [["masa molar", `${f(M.molar(M.ETHENE))} g/mol`], ["fórmula empírica", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  cyclo: { text: "Ciclopropano, C₃H₆: un anillo de tres carbonos, con dos hidrógenos en cada uno. Tres unidades CH₂: una molécula distinta con la misma composición que el eteno.", facts: () => [["masa molar", `${f(M.molar(M.CYCLO))} g/mol`], ["fórmula empírica", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  massbar: { text: "La masa de un compuesto CH₂, dividida por elemento. Toda muestra de eteno, y toda muestra de ciclopropano, tiene esta división: la ley de las proporciones definidas.", facts: () => [['C', `${M.PCT_C.toFixed(1)} %`], ['H', `${pctH.toFixed(1)} %`], ['CH₂', `${f(M.molar({ C: 1, H: 2 }))} g/mol`]] },
  sample: { text: "Una mezcla de unidades fórmula de NaCl (Na⁺ rojo) y KCl (K⁺ azul), cada una con su Cl⁻. Los números varían: una mezcla no tiene composición fija.", facts: s => { const k = M.mixK(s.c); return [["unidades de NaCl", `${k}`], ["unidades de KCl", `${M.MIX.units - k}`], ["NaCl en masa", `${F(100 * M.massFracNaCl(k), 1)} %`]]; } },
  clLine: { text: `Porcentaje de Cl contra porcentaje de NaCl en masa: una recta desde el KCl puro (${M.CL_KCL.toFixed(2)} %) hasta el NaCl puro (${M.CL_NACL.toFixed(2)} %). El punto rojo es la muestra.`, facts: s => { const x = M.massFracNaCl(M.mixK(s.c)); return [["NaCl en masa", `${F(100 * x, 1)} %`], ["Cl en masa", `${F(M.pctCl(x))} %`]]; } },
  nucleus: { text: "Protones (rojos) y neutrones, agrupados en un núcleo de unos 10⁻¹⁵ m de diámetro, mucho más pequeño que el átomo. La carga de los protones es lo que retiene a los electrones.", facts: s => { const z = M.shellZ(s.c); return [['element', M.SYM[z]], ['protons', `${z}`], ["neutrones (isótopo más común)", `${M.NEUTRONS[z]}`]]; } },
  core: { text: "Los electrones internos llenan las capas interiores. Están entre el núcleo y los electrones de valencia, y los protegen de parte de su carga.", facts: s => shellFacts(s, (z, sh, nv) => [["electrones internos", `${sh.slice(0, nv).reduce((a, b) => a + b, 0)}`], ["capas llenas", `${nv}`]]) },
  valence: { text: "Los electrones de valencia están en la capa ocupada más externa. Son los más alejados del núcleo y están protegidos por los electrones internos, así que son los más fáciles de quitar y participan en el enlace.", facts: s => shellFacts(s, (z, sh, nv) => [['element', `${M.SYM[z]} (Z = ${z})`], ["capa de valencia", `n = ${nv + 1}`], ["electrones de valencia", `${sh[nv]}`]]) },
  orbitals: { text: "Cada casilla es un orbital, que contiene dos electrones de espín opuesto. Los subniveles se llenan en orden de energía; en un subnivel p los electrones se reparten uno por casilla antes de aparearse.", facts: s => { const z = M.shellZ(s.c); return [['electrons', `${z}`], ['configuration', M.configText(z).replace(/<sup>(\d+)<\/sup>/g, (_, d) => d.replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]))]]; } },
  siatom: { text: "Un átomo de silicio: 14 electrones en tres capas, 1s² 2s² 2p⁶ 3s² 3p². Cada fotón que lo golpea arranca un electrón.", facts: () => [['configuration', "1s² 2s² 2p⁶ 3s² 3p²"], ["electrones de valencia", '4']] },
  photo: { text: "Entran fotones de energía conocida (rojo) y salen electrones (azul). Cada electrón sale con la energía del fotón menos su energía de enlace, así que los electrones lentos estaban fuertemente ligados.", facts: s => { const n = M.pesCounts(s.c); return [["electrones detectados", `${n.reduce((a, b) => a + b, 0)} of ${M.PES_SEQ.length}`]]; } },
  spectrum: { text: "El espectro fotoelectrónico: un pico por subnivel. De izquierda a derecha: 1s, 2s, 2p, 3s, 3p. El pico 2p es tres veces mayor que los demás: seis electrones frente a dos.", facts: s => { const n = M.pesCounts(s.c); return M.PES.Si.map(([l, e], i) => [`${l}, ${e} MJ/mol`, F(n[i] / M.PES_RUN.atoms, 1)]); } },
  radii: { text: "Átomos a escala según el radio covalente: los periodos 2 y 3 arriba, el potasio y el calcio abajo. Cada radio disminuye a lo largo de su fila y aumenta al bajar por cada columna.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['radius', `${M.RADIUS[e]} pm`], ["electrones de valencia", `${M.valence(e)}`], ["capa de valencia", `n = ${M.ROW_OF(e)}`]]; } },
  ieplot: { text: "Primera energía de ionización frente al número atómico. Picos en los gases nobles, valles en los metales alcalinos, una forma de diente de sierra que sube a lo largo de cada periodo.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['IE₁', `${M.IE1[M.zOf(e)]} kJ/mol`]]; } },
  na: { text: `Sodio, 2, 8, 1. Pierde su único electrón 3s (${M.IE_NA[0]} kJ/mol) y se convierte en Na⁺, con la configuración del neón y una capa menos, por lo que es más pequeño.`, facts: () => [["radio atómico", `${M.RADIUS.Na} pm`], ["radio del Na⁺", `${M.ION_R.Na} pm`]] },
  cl: { text: "Cloro, 2, 8, 7. Gana un electrón para llenar su tercera capa y se convierte en Cl⁻, con la configuración del argón; el electrón extra lo hace más grande.", facts: () => [["radio atómico", `${M.RADIUS.Cl} pm`], ["radio del Cl⁻", `${M.ION_R.Cl} pm`]] },
  transfer: { text: "El electrón que se mueve: el electrón 3s del sodio, el que está débilmente retenido. Termina en la tercera capa del cloro y la completa con ocho.", facts: s => { const t = M.ionicT(s.c); return [['stage', t < 2 ? "en el sodio" : t < 4 ? 'crossing' : t < 5 ? "en el cloro" : "iones que se atraen"]]; } },
  lattice: { text: "Cloruro de sodio sólido: Na⁺ (rojo) y Cl⁻ se alternan en tres direcciones, y cada ion tiene seis vecinos de carga opuesta. La fórmula NaCl es la proporción, 1 : 1.", facts: () => [['ratio', "Na⁺ : Cl⁻ = 1 : 1"], ["vecinos de cada ion", '6']] },
};
export const PRACTICE = {};   // the paid questions are in problems/atoms.mjs
