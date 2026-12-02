// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[0-9]/g, ch => '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]);   // plain-text exponent

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = (x, n = 1) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const ts = (x, n = 1) => (x < 0 ? '-' : '+') + Math.abs(x).toFixed(n);
const C = M.CACO3, W = M.WATER;
const eHalf = h => `${h.ion} + ${h.n > 1 ? h.n : ''}e<sup>−</sup> → ${h.metal || h.key}`;

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Termodinámica y electroquímica", sub: "en qué sentido avanza una reacción y el trabajo que puede realizar",
    body: `
      <p class="lede">Algunas reacciones ocurren por sí solas y otras no. Dos cantidades deciden cuáles: la energía que una reacción libera como calor y cuánto dispersa la materia y la energía.</p>
      <p>En la figura, el zinc cede electrones a los iones de cobre. Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu ocurre por sí sola, así que se puede dividir en dos: el zinc pierde electrones en un vaso, los iones de cobre los ganan en el otro, y los electrones (rojos) se hacen viajar por un alambre en el camino. Ahí pueden hacer trabajo: encender un foco, hacer funcionar un teléfono. El voltímetro mide el empuje, ${f(M.E_ZNCU)} V.</p>
      <p>Este capítulo mide la dispersión, la <b>entropía</b>; la combina con la entalpía en la <b>energía libre de Gibbs</b>, que dice si un proceso es espontáneo; relaciona la energía libre con la constante de equilibrio; y luego con el voltaje de una celda, en condiciones estándar y no estándar. Termina con lo inverso: hacer pasar una corriente para impulsar una reacción que no ocurriría por sí sola.</p>
    `,
    cam: { target: [ST.cell, 0.9, 0], az: 18, el: 10, dist: 31 }, lit: 'electrons', look: {}, scene: 'cell',
    fig: "Una celda galvánica de zinc y cobre",
  },
  {
    kicker: '9.1', title: "Entropía", sub: "la dispersión de la materia y la energía",
    body: `
      <p class="lede">La <b>entropía</b>, <i>S</i>, mide qué tan dispersas están la materia y la energía de un sistema: de cuántas maneras, llamadas <b>microestados</b>, se pueden arreglar sus partículas y su energía con la misma energía total.</p>
      <p>Deja que las ${M.NGAS} partículas de gas de la parte inferior izquierda ocupen el doble de volumen. Ahora cada partícula tiene el doble de lugares donde estar, así que hay 2<sup>${M.NGAS}</sup> = ${M.WAYS.toLocaleString('en-US')} veces más arreglos. La probabilidad de encontrar las ${M.NGAS} de nuevo en la mitad izquierda en un instante es de 1 en ${M.WAYS.toLocaleString('en-US')}. Los gases se expanden porque los arreglos dispersos superan por mucho a los concentrados.</p>
      <p>La entropía aumenta cuando</p>
      <table class="data">
        <tr><th>cambio</th><th>por qué</th></tr>
        <tr><td>sólido → líquido → gas</td><td>las partículas ganan libertad de movimiento: <i>S</i>(s) &lt; <i>S</i>(l) &lt; <i>S</i>(g)</td></tr>
        <tr><td>un gas se expande</td><td>hay más volumen donde dispersarse</td></tr>
        <tr><td>sube la temperatura</td><td>las partículas tienen una gama más amplia de energías cinéticas</td></tr>
        <tr><td>una reacción produce más moles de gas</td><td>las partículas de gas son, con mucho, las más dispersas</td></tr>
      </table>
      <p>Así, CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) tiene Δ<i>S</i> &gt; 0 (un gas a partir de un sólido), y N<sub>2</sub>(g) + 3H<sub>2</sub>(g) → 2NH<sub>3</sub>(g) tiene Δ<i>S</i> &lt; 0 (4 mol de gas pasan a ser 2).</p>
    `,
    cam: { target: [ST.spread, -0.1, 0], az: 14, el: 10, dist: 27 }, lit: 'gasfull', look: {}, scene: 'spread',
    fig: "Más espacio, más arreglos",
  },
  {
    kicker: '9.2', title: "Entropía absoluta y cambio de entropía", sub: "ΔS° = ΣS°(productos) − ΣS°(reactivos)",
    body: `
      <p class="lede">Un cristal perfecto a 0 K tiene un solo arreglo y entropía cero. Toda sustancia por encima de 0 K tiene una <b>entropía molar estándar</b> positiva, <i>S</i>°, en J/(mol·K).</p>
      <p>El punto rojo sigue al agua mientras se calienta. <i>S</i>° sube de manera constante dentro de cada fase y salta en cada cambio de fase: en Δ<i>S</i><sub>fus</sub> = Δ<i>H</i><sub>fus</sub>/<i>T</i> = ${(W.Hfus / 1000).toFixed(2)} kJ ÷ ${W.tm.toFixed(0)} K = ${M.dSfus.toFixed(1)} J/(mol·K) al fundirse, y en ${M.dSvap.toFixed(1)} J/(mol·K) al hervir. La ebullición dispersa las partículas mucho más que la fusión.</p>
      <p>A diferencia de Δ<i>H</i><sub>f</sub>°, la <i>S</i>° de un elemento no es cero. Con la tabla, el cambio de entropía de una reacción es productos menos reactivos, cada uno multiplicado por su coeficiente:</p>
      <table class="data">
        <tr><th></th><th>N<sub>2</sub>(g)</th><th>H<sub>2</sub>(g)</th><th>NH<sub>3</sub>(g)</th></tr>
        <tr><th><i>S</i>° (J/mol·K)</th><td>${M.S0.N2}</td><td>${M.S0.H2}</td><td>${M.S0.NH3}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S^\circ &= 2(${M.S0.NH3}) \\ &\quad - [${M.S0.N2} + 3(${M.S0.H2})] \\ &= ${M.SP.toFixed(1)} - ${M.SR.toFixed(1)} \\ &= ${t(M.DS_NH3, 1)}\ \text{J/K}\end{aligned}`)}</div>
      <p>Negativo, como predijo 9.1: cuatro moles de gas pasan a ser dos.</p>
    `,
    cam: { target: [ST.abs + 0.3, -0.45, 0], az: -6, el: 4, dist: 39 }, lit: 'scurve', look: {}, scene: 'abs',
    fig: "La entropía del agua, de 0 a 600 K",
  },
  {
    kicker: '9.3', title: "Energía libre de Gibbs", sub: "ΔG° = ΔH° − TΔS°",
    body: `
      <p class="lede">Un proceso es <b>termodinámicamente favorable</b> cuando Δ<i>G</i>° &lt; 0, donde el cambio de <b>energía libre de Gibbs</b> combina ambos factores:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = \Delta H^\circ - T\,\Delta S^\circ`)}</div>
      <p>Liberar calor (Δ<i>H</i>° &lt; 0) y dispersarse (Δ<i>S</i>° &gt; 0) hacen que Δ<i>G</i>° sea negativo. La temperatura determina cuánto pesa el término de entropía:</p>
      <table class="data">
        <tr><th>Δ<i>H</i>°</th><th>Δ<i>S</i>°</th><th>favorable</th></tr>
        <tr><td>−</td><td>+</td><td>a cualquier <i>T</i></td></tr>
        <tr><td>+</td><td>−</td><td>a ninguna <i>T</i></td></tr>
        <tr><td>−</td><td>−</td><td>a <i>T</i> baja</td></tr>
        <tr><td>+</td><td>+</td><td>a <i>T</i> alta</td></tr>
      </table>
      <p><b>Ejemplo.</b> La caliza, CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g), tiene Δ<i>H</i>° = ${sg(M.DH)} kJ y Δ<i>S</i>° = ${sg(M.DS)} J/K. Primero convierte J a kJ. A 298 K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${M.DH.toFixed(1)} - (298)(${(M.DS / 1000).toFixed(4)}) \\ &= ${ts(M.dG(298))}\ \text{kJ}\end{aligned}`)}</div><p>Positivo: no es favorable a 298 K.</p>
      <p>Se vuelve favorable por encima de la temperatura en que Δ<i>G</i>° = 0, <i>T</i> = Δ<i>H</i>°/Δ<i>S</i>° = ${M.TX.toFixed(0)} K, suponiendo que Δ<i>H</i>° y Δ<i>S</i>° no cambian mucho con <i>T</i>. Por eso los hornos de cal funcionan a alta temperatura. Δ<i>G</i>° también puede obtenerse de tablas: Δ<i>G</i>°<sub>rxn</sub> = ΣΔ<i>G</i><sub>f</sub>°(productos) − ΣΔ<i>G</i><sub>f</sub>°(reactivos).</p>`,
    cam: { target: [ST.gibbs, 0, 0], az: -6, el: 3, dist: 29 }, lit: 'dgline', look: {}, scene: 'gibbs',
    fig: "ΔG° en función de la temperatura",
  },
  {
    kicker: '9.4', title: "Control termodinámico y control cinético", sub: "favorecida no es lo mismo que rápida",
    body: `
      <p class="lede">Δ<i>G</i>° dice si un proceso puede ocurrir, no qué tan rápido. Un proceso favorable que no ocurre a una velocidad medible está bajo <b>control cinético</b>: su energía de activación es demasiado alta.</p>
      <p>En la figura los productos están por debajo de los reactivos, así que Δ<i>G</i>° &lt; 0. Pero los reactivos rojos se mecen en su pozo y nunca llegan a la cima de la barrera: a esta temperatura casi ninguna colisión tiene energía <i>E</i><sub>a</sub>. En el camino catalizado (azul) la barrera es menor y la reacción avanza. El catalizador cambia solo la velocidad; Δ<i>G</i>° y <i>K</i> son iguales en ambos caminos.</p>
      <p><b>Ejemplos.</b> La transformación de diamante en grafito tiene Δ<i>G</i>° = ${f(M.DIAMOND.dG, 1)} kJ/mol, y aun así los diamantes duran. Una mezcla de metano y oxígeno es estable durante años, aunque la combustión es muy favorable, hasta que una chispa aporta la energía de activación.</p>
      <p>Lo contrario no se cumple: un catalizador no hace que ocurra un proceso con Δ<i>G</i>° &gt; 0. Necesita energía externa (9.7).</p>`,
    cam: { target: [ST.kin, -0.95, 0], az: -6, el: 3, dist: 28 }, lit: 'uncat', look: {}, scene: 'kin',
    fig: "Favorecida, pero detenida",
  },
  {
    kicker: '9.5', title: "Energía libre y equilibrio", sub: "ΔG° = −RT ln K",
    body: `
      <p class="lede">Una mezcla de reacción desciende en <i>G</i> hasta llegar al mínimo: la mezcla en equilibrio. Δ<i>G</i>° decide dónde queda ese mínimo.</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -RT \ln K`)}</div>
      <table class="data">
        <tr><th>Δ<i>G</i>°</th><th><i>K</i></th><th>en el equilibrio</th></tr>
        <tr><td>&lt; 0</td><td>&gt; 1</td><td>sobre todo productos</td></tr>
        <tr><td>= 0</td><td>= 1</td><td>cantidades comparables</td></tr>
        <tr><td>&gt; 0</td><td>&lt; 1</td><td>sobre todo reactivos</td></tr>
      </table>
      <p>En la figura, al variar Δ<i>G</i>° de A ⇌ B, el mínimo (negro) se desplaza entre todo A y todo B. A 298 K, <i>RT</i> = ${(M.RT / 1000).toFixed(2)} kJ/mol, así que <i>K</i> cambia diez veces por cada ${(M.RT * Math.LN10 / 1000).toFixed(1)} kJ/mol de Δ<i>G</i>°. Un Δ<i>G</i>° de unos pocos kJ da una <i>K</i> cercana a 1; decenas de kJ dan una <i>K</i> muy lejos de 1.</p>
      <p><b>Ejemplo.</b> N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2NO<sub>2</sub>(g), Δ<i>G</i>° = ${sg(M.N2O4.dG)} kJ/mol. Con <i>R</i> en J, Δ<i>G</i>° debe estar en J:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K &= e^{-\Delta G^\circ/RT} = e^{-${(M.N2O4.dG * 1000).toFixed(0)}/(8.314)(298)} \\ &= ${M.K_N2O4.toFixed(3)}\end{aligned}`)}</div>
      <p>Δ<i>G</i>° fija <i>K</i>; Δ<i>G</i> (sin signo de grado) depende de dónde está la mezcla ahora. Si <i>Q</i> &lt; <i>K</i>, Δ<i>G</i> &lt; 0 y avanza la reacción directa; en el equilibrio, <i>Q</i> = <i>K</i> y Δ<i>G</i> = 0.</p>`,
    cam: { target: [ST.equil, -0.9, 0], az: -6, el: 3, dist: 35 }, lit: 'gcurve', look: {}, scene: 'equil',
    fig: "El mínimo de G es el equilibrio",
  },
  {
    kicker: '9.6', title: "Energía libre de disolución", sub: "por qué algunas sales se disuelven y otras no",
    body: `
      <p class="lede">Disolver es un proceso como cualquier otro: es favorable cuando Δ<i>G</i>° &lt; 0, y tanto la entalpía como la entropía influyen.</p>
      <p><b>Entalpía.</b> Separar los iones de la red y apartar las moléculas de agua requiere energía. Las moléculas de agua que se agrupan alrededor de cada ion (atracciones ion–dipolo) liberan energía. Ambas son de tamaño parecido, así que el Δ<i>H</i>° de disolución puede ser pequeño, de cualquier signo y difícil de predecir.</p>
      <p><b>Entropía.</b> Los iones que dejan un cristal ordenado y pasan a toda la disolución aumentan la entropía. Pero cada ion mantiene en su lugar una capa de moléculas de agua, lo que la disminuye, más en los iones pequeños y muy cargados. El Δ<i>S</i>° neto también puede tener cualquier signo.</p>
      <p><b>Ejemplo.</b> NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${ts(M.NACL.dH)} - (298)(${(M.NACL.dS / 1000).toFixed(4)}) \\ &= ${ts(M.NACL.dH)} - ${M.NACL_TDS.toFixed(1)} = ${ts(M.NACL_DG)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Disolver sal es ligeramente endotérmico; el aumento de entropía lo hace favorable. En la figura la disolución está saturada: los iones salen de la red y regresan a la misma velocidad.</p>`,
    cam: { target: [ST.diss, 0.0, 0], az: 18, el: 12, dist: 26 }, lit: 'hydrated', look: {}, scene: 'diss',
    fig: "Una sal disolviéndose en agua",
  },
  {
    kicker: '9.7', title: "Reacciones acopladas", sub: "una reacción favorable puede impulsar una no favorable",
    body: `
      <p class="lede">Una reacción con Δ<i>G</i>° &gt; 0 puede lograrse acoplándola a otra con un Δ<i>G</i>° negativo mayor, mediante un intermediario compartido. Las energías libres de reacciones que se suman, se suman.</p>
      <p>El cobre puede extraerse de Cu<sub>2</sub>S, pero no solo calentándolo:</p>
      <table class="data">
        <tr><th>reacción</th><th>Δ<i>G</i>° (kJ)</th></tr>
        <tr><td>Cu<sub>2</sub>S(s) → 2Cu(s) + S(s)</td><td>${sg(M.COUPLE.up)}</td></tr>
        <tr><td>S(s) + O<sub>2</sub>(g) → SO<sub>2</sub>(g)</td><td>${sg(M.COUPLE.down)}</td></tr>
        <tr><th>Cu<sub>2</sub>S(s) + O<sub>2</sub>(g) → 2Cu(s) + SO<sub>2</sub>(g)</th><th>${sg(M.COUPLE_NET)}</th></tr>
      </table>
      <p>El azufre, producido en el primer paso y usado en el segundo, es el intermediario común; se cancela al sumar las reacciones. La reacción global es favorable. Como <i>K</i> = <i>e</i><sup>−Δ<i>G</i>°/<i>RT</i></sup>, sumar valores de Δ<i>G</i>° equivale a multiplicar los valores de <i>K</i>.</p>
      <p>Las células vivas acoplan de la misma manera: producir glutamina a partir de glutamato (Δ<i>G</i>° ≈ ${sg(M.ATP.glu)} kJ/mol) se acopla con la hidrólisis del ATP (${sg(M.ATP.atp)}), para un total de ${sg(M.ATP.glu + M.ATP.atp)}. Una fuente externa de energía también puede impulsar un proceso no favorable: la luz en la fotosíntesis, una corriente eléctrica en la electrólisis (9.11).</p>`,
    cam: { target: [ST.couple, -1.2, 0], az: -6, el: 3, dist: 28 }, lit: 'downhill', look: {}, scene: 'couple',
    fig: "Lo que sube se paga con lo que baja",
  },
  {
    kicker: '9.8', title: "Celdas galvánicas y electrolíticas", sub: "reacciones redox divididas en dos",
    body: `
      <p class="lede">En una celda electroquímica, la oxidación y la reducción ocurren en electrodos separados, y los electrones pasan de uno a otro por un cable.</p>
      <p>La <b>oxidación</b> (pérdida de electrones) ocurre en el <b>ánodo</b>; la <b>reducción</b> (ganancia), en el <b>cátodo</b>. En el cable externo, los electrones siempre fluyen del ánodo al cátodo.</p>
      <p>En esta celda <b>galvánica</b> (voltaica) la reacción es favorable, así que ocurre sola y realiza trabajo eléctrico:</p>
      <table class="data">
        <tr><td>ánodo (zinc)</td><td>Zn(s) → Zn<sup>2+</sup>(aq) + 2e<sup>−</sup></td><td>el electrodo pierde masa</td></tr>
        <tr><td>cátodo (cobre)</td><td>Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> → Cu(s)</td><td>el cobre se deposita; el azul se desvanece</td></tr>
      </table>
      <p>Sin el <b>puente salino</b> se acumularía carga (iones positivos en el vaso del ánodo, muy pocos en el del cátodo) y la corriente se detendría de inmediato. Sus iones se mueven para equilibrarla: los aniones (NO<sub>3</sub><sup>−</sup>) hacia el ánodo, los cationes (K<sup>+</sup>) hacia el cátodo.</p>
      <p>En una celda <b>electrolítica</b> una fuente externa fuerza una reacción no favorable (9.11). Los nombres conservan su significado, oxidación en el ánodo, pero los signos se invierten: en una celda galvánica el ánodo es el electrodo negativo; en una electrolítica se conecta al terminal positivo.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 30 }, lit: 'anode', look: {}, scene: 'cell',
    fig: "Oxidación aquí, reducción allá",
  },
  {
    kicker: '9.9', title: "Potencial de celda y energía libre", sub: "ΔG° = −nFE°",
    body: `
      <p class="lede">El potencial estándar de una celda es qué tan fuerte atrae electrones la semirreacción del cátodo, menos qué tan fuerte lo hace la del ánodo:</p>
      <div class="eq">${tex(String.raw`E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}`)}</div>
      <p>Ambos se toman de una tabla de potenciales estándar de <b>reducción</b>. La especie más alta se reduce; la más baja es el ánodo, y su semirreacción va en sentido inverso. Un potencial no se multiplica cuando se multiplica una semirreacción: es una propiedad de la sustancia, no de cuánta hay.</p>
      <p>Un <i>E</i>°<sub>celda</sub> positivo indica una reacción favorable, una celda galvánica:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -nFE^\circ`)}</div>
      <p>donde <i>n</i> son los moles de electrones transferidos y <i>F</i> = ${M.F.toLocaleString('en-US')} C/mol e<sup>−</sup>, la carga de un mol de electrones.</p>
      <p><b>Ejemplo.</b> Zn | Cu: <i>E</i>° = ${f(M.half('Cu').E)} − (${f(M.half('Zn').E)}) = ${f(M.E_ZNCU)} V, <i>n</i> = 2.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= -(2)(${M.F})(${f(M.E_ZNCU)}) \\ &= ${t(M.DG_ZNCU * 1000, 0)}\ \text{J} = ${t(M.DG_ZNCU, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>E</i>°</th><th>Δ<i>G</i>°</th><th><i>K</i></th><th>celda</th></tr>
        <tr><td>&gt; 0</td><td>&lt; 0</td><td>&gt; 1</td><td>galvánica</td></tr>
        <tr><td>&lt; 0</td><td>&gt; 0</td><td>&lt; 1</td><td>necesita una fuente: electrolítica</td></tr>
      </table>`,
    cam: { target: [ST.ladder + 0.2, -0.45, 0], az: -6, el: 3, dist: 30 }, lit: 'ecell', look: {}, scene: 'ladder',
    fig: "Potenciales estándar de reducción",
  },
  {
    kicker: '9.10', title: "Potencial de celda en condiciones no estándar", sub: "una batería se agota",
    body: `
      <p class="lede"><i>E</i>° es el potencial a 1 M y 1 atm. Fuera de esas condiciones, el potencial de la celda depende del cociente de reacción, según la <b>ecuación de Nernst</b>:</p>
      <div class="eq">${tex(String.raw`E = E^\circ - \frac{RT}{nF}\ln Q`)}</div>
      <p>Para Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, <i>Q</i> = [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>]. Razona con Le Chatelier: más reactivo (<i>Q</i> &lt; 1) empuja con más fuerza, <i>E</i> &gt; <i>E</i>°; más producto (<i>Q</i> &gt; 1), <i>E</i> &lt; <i>E</i>°.</p>
      <p><b>Ejemplo.</b> [Zn<sup>2+</sup>] = ${M.NEX.zn.toFixed(2)} M, [Cu<sup>2+</sup>] = ${M.NEX.cu.toFixed(1)} M, así que <i>Q</i> = ${M.NEX.zn / M.NEX.cu}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= ${f(M.E_ZNCU)} - \frac{(8.314)(298)}{(2)(${M.F})}\ln ${M.NEX.zn / M.NEX.cu} \\ &= ${f(M.E_NEX, 3)}\ \text{V}\end{aligned}`)}</div>
      <p>Mientras la celda funciona, el Zn<sup>2+</sup> se acumula y el Cu<sup>2+</sup> se agota, así que <i>Q</i> aumenta y <i>E</i> disminuye. El punto rojo sigue a una celda que empieza con [Zn<sup>2+</sup>] = ${M.NERNST.zn0} M. Cuando <i>Q</i> llega a <i>K</i>, <i>E</i> = 0 y Δ<i>G</i> = 0: la celda está en equilibrio, una pila agotada.</p>
      <p>Una <b>celda de concentración</b> tiene la misma semirreacción en ambos lados, así que <i>E</i>° = 0, pero produce un voltaje cuando las concentraciones son distintas. El lado diluido es el ánodo: la oxidación ahí aumenta la concentración de sus iones, y la celda funciona hasta que ambas se igualan.</p>
    `,
    cam: { target: [ST.nernst - 0.4, -0.2, 0], az: -6, el: 3, dist: 29 }, lit: 'nline', look: {}, scene: 'nernst',
    fig: "E disminuye conforme Q aumenta hasta K",
  },
  {
    kicker: '9.11', title: "Electrólisis y ley de Faraday", sub: "contar electrones con un amperímetro y un reloj",
    body: `
      <p class="lede">En la <b>electrólisis</b> una fuente externa empuja electrones por una celda en el sentido contrario al de la reacción, y así impulsa una reacción con Δ<i>G</i>° &gt; 0. Debe suministrar al menos el valor de <i>E</i>°<sub>celda</sub>, y en la práctica más.</p>
      <p>En la figura, la batería saca electrones del electrodo izquierdo, el ánodo, donde el cobre se oxida a Cu<sup>2+</sup>, y los empuja hacia el electrodo derecho, el cátodo, donde el Cu<sup>2+</sup> se reduce y se deposita. Así se refina el cobre y se galvanizan objetos.</p>
      <p>La carga es la corriente por el tiempo, <i>q</i> = <i>It</i>, y cada mol de electrones transporta <i>F</i> coulombs. Luego, los coeficientes de la semirreacción convierten moles de electrones en moles de producto.</p>
      <p><b>Ejemplo.</b> ${M.CU.I.toFixed(2)} A durante ${M.CU.min.toFixed(1)} min a través de Cu<sup>2+</sup>(ac). Tiempo en segundos:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q &= (${M.CU.I.toFixed(2)})(${M.CU.min * 60}) = ${M.CU_Q}\ \text{C} \\ n_{e^-} &= ${M.CU_Q}/${M.F} = ${M.CU_MOLE.toFixed(4)}\ \text{mol} \\ n_\text{Cu} &= ${M.CU_MOLE.toFixed(4)}/2 = ${(M.CU_MOLE / 2).toFixed(4)}\ \text{mol} \\ m &= (${(M.CU_MOLE / 2).toFixed(4)})(${M.CU.M}) = ${M.CU_MASS.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p>Dos electrones por cada Cu<sup>2+</sup>; uno por cada Ag<sup>+</sup>. La misma corriente deposita el doble de moles de plata que de cobre.</p>
    `,
    cam: { target: [ST.electro, 0.9, 0], az: 10, el: 8, dist: 26 }, lit: 'ecath', look: {}, scene: 'electro',
    fig: "Una celda electrolítica",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  anode: { text: "El ánodo de zinc. Cada átomo de zinc cede dos electrones y sale como ion Zn²⁺, así que el electrodo pierde masa poco a poco y [Zn²⁺] aumenta.", facts: () => [['half-reaction', "Zn → Zn²⁺ + 2e⁻"], ["E° (como reducción)", `${f(M.half('Zn').E)} V`], ['sign', "electrodo negativo"]] },
  cathode: { text: "El cátodo de cobre. Los iones Cu²⁺ de la disolución toman dos electrones cada uno y se depositan como cobre metálico: el electrodo gana masa y la disolución azul se aclara.", facts: () => [['half-reaction', "Cu²⁺ + 2e⁻ → Cu"], ['E°', `${f(M.half('Cu').E)} V`], ['sign', "electrodo positivo"]] },
  electrons: { text: "Los electrones salen del zinc, donde se liberan, y viajan por el cable y el medidor hasta el cobre, donde son captados. Los iones, no los electrones, transportan la carga a través de las disoluciones.", facts: () => [['direction', "ánodo → cátodo"], ["por átomo de Zn", "2 e⁻"]] },
  meter: { text: "El voltímetro mide el potencial de la celda. Con disoluciones 1 M a 25 °C marca el potencial estándar.", facts: () => [['E°cell', `${f(M.E_ZNCU)} V`], ["ΔG° = −nFE°", `${f(M.DG_ZNCU, 0)} kJ`]] },
  bridge: { text: "Un tubo con disolución de KNO₃. Sus iones mantienen neutros ambos vasos: el NO₃⁻ se mueve hacia el ánodo, donde se produce Zn²⁺; el K⁺ hacia el cátodo, donde se consume Cu²⁺.", facts: () => [["aniones →", 'anode'], ["cationes →", 'cathode']] },
  solid: { text: "En un sólido, cada partícula vibra alrededor de un lugar fijo de la red: pocos arreglos, entropía baja.", facts: () => [['entropy', 'lowest']] },
  liquid: { text: "Las partículas de un líquido están tan juntas como las de un sólido, pero se deslizan unas junto a otras, así que hay muchos más arreglos.", facts: () => [['entropy', "mayor que la del sólido"]] },
  gashalf: { text: `${M.NGAS} partículas de gas confinadas por una pared en la mitad de la caja.`, facts: () => [['particles', `${M.NGAS}`], ['volume', 'V']] },
  gasfull: { text: `Las mismas ${M.NGAS} partículas en el doble de volumen. Cada una tiene el doble de espacio, así que hay 2${sup(M.NGAS)} veces más arreglos: la entropía es mayor.`, facts: () => [['volume', '2V'], ["arreglos ×", M.WAYS.toLocaleString('en-US')], ["todo a la izquierda", `1 entre ${M.WAYS.toLocaleString('en-US')}`]] },
  scurve: { text: "La entropía molar estándar del agua desde 0 K. Aumenta dentro de cada fase y salta a 273 K y 373 K. (El tramo del hielo se dibuja como una recta; la curva real empieza más plana.)", facts: s => { const T = M.absT(s.c); return [['T', `${T.toFixed(0)} K`], ['phase', M.phase(T)], ['S°', `${M.Sw(T).toFixed(1)} J/(mol·K)`]]; } },
  dsbars: { text: "Entropía estándar total de cada lado de N₂ + 3H₂ → 2NH₃, con los coeficientes incluidos. Los productos tienen menos: ΔS° es negativa.", facts: () => [["ΣS° reactivos", `${M.SR.toFixed(1)} J/K`], ["ΣS° productos", `${M.SP.toFixed(1)} J/K`], ['ΔS°', `${f(M.DS_NH3, 1)} J/K`]] },
  dgline: { text: "ΔG° = ΔH° − TΔS° para la descomposición de la caliza. Es endotérmica pero impulsada por la entropía: solo es favorable por encima de la temperatura de cruce.", facts: s => { const T = M.gibbsT(s.c), g = M.dG(T); return [['T', `${T.toFixed(0)} K`], ['ΔG°', `${f(g, 1)} kJ`], ['favoured', g < 0 ? 'yes' : 'no'], ['crossover', `${M.TX.toFixed(0)} K`]]; } },
  cases: { text: "Los otros tres casos de signos, rotulados (ΔH°, ΔS°). (−, +) es favorable a toda T; (+, −) a ninguna; (−, −) solo por debajo de su cruce.", facts: () => [["pendiente de cada recta", '−ΔS°'], ["valor en T = 0", 'ΔH°']] },
  uncat: { text: "El camino propio de la reacción. Los productos tienen menor energía libre, pero la barrera es alta: los reactivos oscilan en su pozo y casi nunca la superan. La reacción está bajo control cinético.", facts: () => [['ΔG°', '< 0'], ['Eₐ', 'large'], ['rate', "inmensurablemente lenta"]] },
  cat: { text: "El camino con catalizador: una barrera más baja, así que las partículas la superan con frecuencia. El inicio y el final son los mismos, por lo que ΔG° y K no cambian.", facts: () => [['ΔG°', 'unchanged'], ['Eₐ', 'lower'], ['rate', 'faster']] },
  gcurve: { text: "La energía libre de una mezcla de A y B, de todo A (izquierda) a todo B (derecha). Mezclar reduce G, así que la curva tiene un mínimo entre los extremos: la mezcla en equilibrio.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ['K', M.Kof(g).toPrecision(3)], ["fracción de B en el equilibrio", M.xiEq(g).toFixed(3)]]; } },
  klink: { text: "ΔG° contra log K a 298 K: una recta que pasa por K = 1, ΔG° = 0. Con ΔG° negativa, K es mayor que 1.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ["log K", f(Math.log10(M.Kof(g)), 2)]]; } },
  lattice: { text: "Na⁺ y Cl⁻ en una red, cada uno rodeado por seis del otro. Sacar iones de ella cuesta energía.", facts: () => [['lattice', "endotérmico al romperse"]] },
  hydrated: { text: "Un ion que salió de la red, rodeado por una capa de agua: los extremos O miran al Na⁺, los extremos H miran al Cl⁻. Formar la capa libera energía pero ordena el agua.", facts: () => [["ΔH°disol (NaCl)", `${sg(M.NACL.dH)} kJ/mol`], ["TΔS° a 298 K", `${sg(M.NACL_TDS)} kJ/mol`], ['ΔG°soln', `${sg(M.NACL_DG)} kJ/mol`]] },
  water: { text: "Moléculas de agua, polares: un O parcialmente negativo y dos H parcialmente positivos.", facts: () => [] },
  uphill: { text: "Cu₂S → 2Cu + S. Cuesta arriba en energía libre: sola no es favorable.", facts: () => [['ΔG°', `${sg(M.COUPLE.up)} kJ`]] },
  downhill: { text: "S + O₂ → SO₂. Fuertemente cuesta abajo. Consume el azufre que produce el primer paso, lo que une los dos pasos.", facts: () => [['ΔG°', `${sg(M.COUPLE.down)} kJ`]] },
  net: { text: "La suma de los dos pasos. El intermediario S se cancela; ΔG° es la suma de los dos valores de ΔG°.", facts: () => [["ΔG° neto", `${sg(M.COUPLE_NET)} kJ`], ['favoured', 'yes']] },
  ladder: { text: "Potenciales estándar de reducción, con las semirreacciones escritas como reducciones. Más alto significa un oxidante más fuerte a la izquierda; más bajo, un reductor más fuerte a la derecha. 2H⁺/H₂ es el cero.", facts: () => M.HALF.map(h => [eHalf(h).replace(/<[^>]+>/g, ''), `${f(h.E)} V`]).map(([a, b]) => [a.replace('e−', 'e⁻'), b]) },
  ecell: { text: "La celda formada con dos peldaños: el más alto se reduce (cátodo), el más bajo se oxida (ánodo). E°celda es la altura entre ellos, siempre positiva en una celda galvánica.", facts: s => { const L = M.ladderAt(s.c), [a, c] = M.PAIRS[L.k]; return [["ánodo | cátodo", `${a} | ${c}`], ['E°cell', `${f(M.Ecell(a, c))} V`], ['n', `${M.nOf(a, c)}`], ['ΔG°', `${f(M.dGcell(a, c), 0)} kJ`]]; } },
  nline: { text: "La ecuación de Nernst para la celda zinc–cobre, contra log Q. E = E° cuando Q = 1; E baja 0.030 V por cada aumento de diez veces en Q, y llega a 0 cuando Q = K.", facts: s => { const x = M.nernstLogQ(s.c), k = M.nernstConc(x); return [["log Q", f(x, 1)], ['[Cu²⁺]', `${k.cu.toPrecision(2)} M`], ['E', `${f(M.E_nernst(x), 3)} V`]]; } },
  ebath: { text: "Disolución de sulfato de cobre(II). Los iones Cu²⁺ migran al cátodo negativo; los iones SO₄²⁻, al ánodo positivo.", facts: () => [['ions', "Cu²⁺, SO₄²⁻"]] },
  eanode: { text: "El ánodo, conectado a la terminal +. Los átomos de cobre se oxidan y se disuelven: el electrodo se adelgaza.", facts: () => [['half-reaction', "Cu → Cu²⁺ + 2e⁻"]] },
  ecath: { text: "El cátodo, conectado a la terminal −. Los iones Cu²⁺ toman electrones y se depositan como cobre: el electrodo se engruesa.", facts: s => { const tm = M.plateMin(s.c), m = M.CU.I * tm * 60 / M.F / 2 * M.CU.M; return [['time', `${tm.toFixed(1)} min`], ['charge', `${(M.CU.I * tm * 60).toFixed(0)} C`], ["cobre depositado", `${m.toFixed(3)} g`]]; } },
  ewire: { text: "La batería bombea electrones fuera del ánodo y hacia el cátodo, en contra del sentido en que la reacción los empujaría por sí sola.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`], ['F', `${M.F} C/mol e⁻`]] },
  battery: { text: "La fuente externa. Debe suministrar más que el valor de E°celda para impulsar la reacción no favorable.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`]] },
};
