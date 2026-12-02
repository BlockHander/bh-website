// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[-−0-9]/g, ch => '⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-−0123456789'.indexOf(ch)]), sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${sup(+e)}`; };   // plain-text 4.0 × 10²

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a number in scientific notation, as HTML (3.2 × 10⁻⁴) and inside tex
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const st = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)}\\times10^{${e}}`; };
const H3O = "H<sub>3</sub>O<sup>+</sup>", OH = "OH<sup>−</sup>", HA = "CH<sub>3</sub>COOH", AC = "CH<sub>3</sub>COO<sup>−</sup>";
const tH3O = String.raw`\mathrm{H_3O^+}`, tOH = String.raw`\mathrm{OH^-}`, tHA = String.raw`\mathrm{CH_3COOH}`, tA = String.raw`\mathrm{CH_3COO^-}`;
const PKA = f(M.PKA), Ka = sci(M.KA);
const T = M.TITR, x1 = M.EX1.H;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Ácidos y bases", sub: "protones, cedidos y recibidos",
    body: `
      <p class="lede">Un ácido cede un protón, un ion H<sup>+</sup>. Una base lo toma. Todas las reacciones de este capítulo son ese único movimiento.</p>
      <p>En la figura, el hidróxido de sodio gotea desde una bureta sobre ácido acético. Cada OH<sup>−</sup> toma un protón de una molécula de ${HA}, y la gráfica registra el pH conforme entra la base: lentamente al principio, luego un ascenso repentino cuando el ácido se agota, y de nuevo lentamente.</p>
      <p>El capítulo comienza con el agua, que se transfiere protones a sí misma, y con la escala de pH. Después vienen los ácidos fuertes y débiles, cómo la estructura determina la fuerza de un ácido, las titulaciones y los búferes: mezclas que mantienen estable su pH al agregar ácido o base. Termina con cómo el pH cambia lo que se disuelve.</p>
    `,
    cam: { target: [ST.titr + 0.6, 0.6, 0], az: 6, el: 6, dist: 38 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "Una titulación, en vivo",
  },
  {
    kicker: '8.1', title: "Agua, pH y pOH", sub: "el agua se transfiere un protón a sí misma",
    body: `
      <p class="lede">En agua pura, de vez en cuando una molécula cede un protón a otra:</p>
      <div class="eq">${tex(String.raw`2\,\mathrm{H_2O}(l) \rightleftharpoons ${tH3O}(aq) + ${tOH}(aq)`)}</div>
      <p>La constante de equilibrio es la <b>constante del producto iónico del agua</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_w &= [${tH3O}][${tOH}] \\ &= 1.0\times10^{-14}\ \text{at 25 °C}\end{aligned}`)}</div>
      <p>En agua pura los iones aparecen en pares, así que [${H3O}] = [${OH}] = 1.0 × 10<sup>−7</sup> M. Una disolución es <b>neutra</b> cuando ambos son iguales, <b>ácida</b> cuando [${H3O}] es mayor, y <b>básica</b> cuando [${OH}] es mayor. Toda disolución acuosa contiene ambos iones, y su producto siempre es <i>K</i><sub>w</sub>.</p>
      <p>Concentraciones tan pequeñas se expresan con logaritmos: <b>pH</b> = −log[${H3O}], <b>pOH</b> = −log[${OH}]. Al tomar −log de <i>K</i><sub>w</sub> se obtiene pH + pOH = 14.00 a 25 °C: las barras roja y azul de la figura siempre suman 14. Una unidad de pH es un factor de 10 en [${H3O}].</p>
      <p><b>Ejemplo.</b> [${H3O}] = ${sci(x1)} M: pH = ${f(M.p(x1))}, pOH = ${f(14 - M.p(x1))}, [${OH}] = <i>K</i><sub>w</sub>/[${H3O}] = ${sci(M.KW / x1)} M. Un pH tiene tantos decimales como cifras significativas tiene la concentración.</p>
      <table class="data">
        <tr><th>temperatura</th>${M.KW_T.map(([c]) => `<td>${c} °C</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>w</sub></th>${M.KW_T.map(([, k]) => `<td>${sci(k, k < 1e-14 ? 2 : k > 2e-14 ? 2 : 1)}</td>`).join('')}</tr>
        <tr><th>pH del agua pura</th>${M.KW_T.map(([, k]) => `<td>${f(M.neutralPH(k))}</td>`).join('')}</tr>
      </table>
      <p>La ionización absorbe calor, así que <i>K</i><sub>w</sub> aumenta con la temperatura. El agua a 50 °C tiene pH ${f(M.neutralPH(M.KW_T[2][1]))} y sigue siendo neutra, porque [${H3O}] sigue siendo igual a [${OH}]. El pH 7 significa neutro solo a 25 °C.</p>
    `,
    cam: { target: [ST.water, 0.5, 0], az: 6, el: 8, dist: 27 }, lit: 'pair', look: {}, scene: 'water',
    fig: "Autoionización y la escala de pH",
  },
  {
    kicker: '8.2', title: "Ácidos y bases fuertes", sub: "ionizados por completo",
    body: `
      <p class="lede">Un <b>ácido fuerte</b> se ioniza por completo en agua. No quedan moléculas del ácido, solo iones:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{HCl}(aq) + \mathrm{H_2O}(l) \\ &\rightarrow ${tH3O}(aq) + \mathrm{Cl^-}(aq)\end{aligned}`)}</div>
      <p>Así, [${H3O}] es simplemente la concentración del ácido. El frasco izquierdo es HCl ${M.ION.c.toFixed(2)} M: sus ${M.ION.n} unidades formulares se convirtieron en ${H3O} y Cl<sup>−</sup>, y su pH es −log ${M.ION.c.toFixed(2)} = ${f(M.STRONG_PH)}.</p>
      <p>Los ácidos fuertes que debes conocer: HCl, HBr, HI, HNO<sub>3</sub>, HClO<sub>4</sub> y H<sub>2</sub>SO<sub>4</sub> (su primer protón). Las bases fuertes: los hidróxidos del grupo 1 (LiOH, NaOH, KOH …) y de Ca, Sr y Ba. Se disocian por completo, y cada Ba(OH)<sub>2</sub> libera dos OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>disolución</th><th>[${H3O}] o [${OH}]</th><th>pH</th></tr>
        <tr><td>HNO<sub>3</sub> ${M.EX2.hno3.toFixed(3)} M</td><td>[${H3O}] = ${M.EX2.hno3.toFixed(3)} M</td><td>${f(M.ex2Acid)}</td></tr>
        <tr><td>Ba(OH)<sub>2</sub> ${M.EX2.baoh2.toFixed(4)} M</td><td>[${OH}] = 2 × ${M.EX2.baoh2.toFixed(4)} = ${(2 * M.EX2.baoh2).toFixed(3)} M</td><td>14.00 − ${f(14 - M.ex2Base)} = ${f(M.ex2Base)}</td></tr>
      </table>
      <p>Para una base, calcula primero [${OH}], luego el pOH y después pH = 14.00 − pOH.</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: 6, el: 12, dist: 31 }, lit: 'strong', look: {}, scene: 'ion',
    fig: "Ácido fuerte junto a ácido débil",
  },
  {
    kicker: '8.3', title: "Ácidos y bases débiles", sub: "ionizados un poco, en equilibrio",
    body: `
      <p class="lede">Un <b>ácido débil</b> se ioniza solo en parte. La mayoría de sus moléculas permanecen enteras, y la ionización es un equilibrio con una <b>constante de disociación ácida</b> <i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + \mathrm{H_2O} \\ &\rightleftharpoons ${tH3O} + ${tA}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}K_a &= \frac{[${tH3O}][${tA}]}{[${tHA}]} \\ &= ${st(M.KA)}\end{aligned}`)}</div>
      <p><b>Ejemplo.</b> El frasco derecho es ácido acético ${M.ION.c.toFixed(2)} M. Sea <i>x</i> = [${H3O}] = [${AC}]. Como <i>K</i><sub>a</sub> es pequeña, <i>x</i> es pequeña frente a ${M.ION.c.toFixed(2)}, y</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{x^2}{${M.ION.c.toFixed(2)} - x} &\approx \frac{x^2}{${M.ION.c.toFixed(2)}} = ${st(M.KA)} \\ x &= ${st(M.APPROX_X, 2)}\ \text{M} \\ \text{pH} &= ${f(M.p(M.APPROX_X))}\end{aligned}`)}</div>
      <p>Comprueba la aproximación: <i>x</i> es ${f(100 * M.APPROX_X / M.ION.c, 1)}% de ${M.ION.c.toFixed(2)}, menos de 5%, así que despreciarla fue válido (al resolver de forma exacta el pH es ${f(M.WEAK_PH)}). El <b>porcentaje de ionización</b>, 100<i>x</i>/[HA]<sub>0</sub>, es ${f(M.WEAK_PCT, 1)}%. Misma concentración que el HCl, pero con pH de ${f(M.p(M.APPROX_X))}, no ${f(M.STRONG_PH)}. En el frasco, como máximo una de las ${M.ION.n} moléculas está disociada en cada instante; promediado en el tiempo, ${f(M.WEAK_PCT, 1)}%.</p>
      <p>Si diluyes el ácido diez veces, a ${M.DILUTE.c.toFixed(3)} M, el porcentaje de ionización sube a ${f(M.DILUTE_PCT, 1)}%, aunque [${H3O}] disminuye.</p>
      <p>Una <b>base débil</b> toma protones del agua, con una <b>constante de disociación básica</b> <i>K</i><sub>b</sub>. Para NH<sub>3</sub> ${M.NH3.c.toFixed(2)} M, <i>K</i><sub>b</sub> = ${sci(M.KB_NH3)}:</p>
      <div class="eq">${tex(String.raw`\mathrm{NH_3} + \mathrm{H_2O} \rightleftharpoons \mathrm{NH_4^+} + ${tOH}`)}</div>
      <p>[${OH}] = √(<i>K</i><sub>b</sub> × ${M.NH3.c.toFixed(2)}) = ${sci(M.NH3_OH, 2)} M, pOH = ${f(M.p(M.NH3_OH))}, pH = ${f(M.NH3_PH)}.</p>
      <p>Para un ácido y su base conjugada, <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>: la <i>K</i><sub>b</sub> del acetato es ${sci(M.KB_AC)}. Cuanto más fuerte es el ácido, más débil es su base conjugada.</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: -6, el: 12, dist: 31 }, lit: 'weak', look: {}, scene: 'ion',
    fig: "Ácido fuerte junto a ácido débil",
  },
  {
    kicker: '8.4', title: "Reacciones ácido-base", sub: "el protón cambia de manos",
    body: `
      <p class="lede">En una reacción de <b>Brønsted–Lowry</b> el ácido cede un protón y la base lo toma. En la figura, el hidróxido toma el protón del ácido acético:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + ${tOH} \\ &\rightarrow ${tA} + \mathrm{H_2O}\end{aligned}`)}</div>
      <p>Lo que queda del ácido, ${AC}, es su <b>base conjugada</b>; la base se convierte en su <b>ácido conjugado</b>, H<sub>2</sub>O. Un par conjugado difiere en un H<sup>+</sup>. La nube azul es la carga negativa: comienza en el hidróxido y termina compartida por los dos átomos de O del acetato. El agua puede actuar como ácido o como base: es <b>anfótera</b>.</p>
      <p>Una reacción de un ácido con una base fuerte, o de una base con un ácido fuerte, llega prácticamente a completarse. Por eso se hace primero la estequiometría y después el equilibrio. En el punto en que los moles coinciden:</p>
      <table class="data">
        <tr><th>mezcla</th><th>ecuación iónica neta</th><th>disolución</th></tr>
        <tr><td>ácido fuerte + base fuerte</td><td>H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</td><td>neutra, pH 7</td></tr>
        <tr><td>ácido débil + base fuerte</td><td>HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O</td><td>básica: A<sup>−</sup> es una base débil</td></tr>
        <tr><td>ácido fuerte + base débil</td><td>B + H<sub>3</sub>O<sup>+</sup> → BH<sup>+</sup> + H<sub>2</sub>O</td><td>ácida: BH<sup>+</sup> es un ácido débil</td></tr>
      </table>
      <p>Los ácidos y bases débiles se escriben como moléculas, los fuertes como iones, y los iones espectadores como Na<sup>+</sup> se omiten.</p>
      <p><b>Neutralización parcial.</b> Mezcla ${M.MIX4.va.toFixed(1)} mL de ${HA} ${M.MIX4.ca.toFixed(2)} M con ${M.MIX4.vb.toFixed(1)} mL de NaOH ${M.MIX4.cb.toFixed(2)} M: ${(M.mix4.na * 1000).toFixed(1)} mmol de ácido, ${(M.mix4.nb * 1000).toFixed(1)} mmol de OH<sup>−</sup>. La base se agota y quedan ${(M.mix4.HA * 1000).toFixed(1)} mmol de ${HA} y ${(M.mix4.A * 1000).toFixed(1)} mmol de ${AC}: un ácido débil con su base conjugada, un <b>búfer</b> (8.8), con pH = p<i>K</i><sub>a</sub> = ${f(M.mix4.pH)}.</p>
    `,
    cam: { target: [ST.react + 2.0, 0.6, 0], az: 0, el: 12, dist: 20 }, lit: 'proton', look: {}, scene: 'react',
    fig: "Un protón cambia de manos",
  },
  {
    kicker: '8.5', title: "Titulaciones", sub: "cómo leer la curva",
    body: `
      <p class="lede">En una <b>titulación</b>, se agrega una base de concentración conocida a un ácido hasta que ha reaccionado con todo él: el <b>punto de equivalencia</b>, donde mol de base agregada = mol de ácido inicial.</p>
      <p>Aquí se titulan ${T.Va.toFixed(1)} mL de ${HA} ${T.Ca.toFixed(3)} M con NaOH ${T.Cb.toFixed(3)} M. El punto de equivalencia está en</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_b &= \frac{C_a V_a}{C_b} = \frac{(${T.Ca.toFixed(3)})(${T.Va.toFixed(1)}\ \text{mL})}{${T.Cb.toFixed(3)}} \\ &= ${M.VEQ.toFixed(1)}\ \text{mL}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>NaOH agregado</th><th>en el matraz</th><th>pH</th></tr>
        <tr><td>0 mL</td><td>solo el ácido débil</td><td>${f(M.PH0)}</td></tr>
        <tr><td>${M.VHALF.toFixed(2)} mL, semiequivalencia</td><td>[${HA}] = [${AC}]</td><td>p<i>K</i><sub>a</sub> = ${PKA}</td></tr>
        <tr><td>${M.VEQ.toFixed(1)} mL, equivalencia</td><td>solo ${AC} ${M.EQ_A.toFixed(4)} M</td><td>${f(M.PH_EQ)}</td></tr>
        <tr><td>${M.PAST.V.toFixed(1)} mL</td><td>exceso de OH<sup>−</sup>, ${sci(M.PAST_OH, 2)} M</td><td>${f(M.PAST_PH)}</td></tr>
      </table>
      <p>Antes de la equivalencia el matraz contiene tanto el ácido como su base conjugada, un búfer, así que el pH sube lentamente. A la mitad, la mitad del ácido se ha convertido y [HA] = [A<sup>−</sup>], por lo que pH = p<i>K</i><sub>a</sub> (azul): aquí se puede leer el p<i>K</i><sub>a</sub> en la curva. En la equivalencia solo queda acetato, una base débil: [${OH}] = √(<i>K</i><sub>b</sub> × ${M.EQ_A.toFixed(4)}) = ${sci(M.EQ_OH, 1)} M, así que el pH es ${f(M.PH_EQ)}, mayor que 7. La fenolftaleína en el matraz se vuelve rosa (aquí roja) por encima de pH ${T.ind}, justo en el salto pronunciado.</p>
      <p>Un ácido fuerte titulado con una base fuerte llega a la equivalencia en pH 7; una base débil titulada con un ácido fuerte, por debajo de 7. Un ácido diprótico como H<sub>2</sub>SO<sub>3</sub> muestra dos puntos de equivalencia, y el segundo requiere tanta base como el primero.</p>
    `,
    cam: { target: [ST.titr + 2.2, -0.2, 0], az: -4, el: 3, dist: 30 }, lit: 'halfeq', look: {}, scene: 'titr',
    fig: "Un ácido débil titulado con NaOH",
  },
  {
    kicker: '8.6', title: "Estructura y fuerza de los ácidos", sub: "por qué algunos protones se separan con más facilidad",
    body: `
      <p class="lede">La facilidad con la que un ácido pierde su protón depende de qué tan fuertemente está unido el H y de qué tan estable es la base conjugada una vez que se ha ido.</p>
      <p><b>Ácidos H–X.</b> Al bajar por el grupo 17, el átomo de halógeno es más grande, el enlace H–X es más largo y más débil, y el ácido es más fuerte. Aquí la fuerza del enlace pesa más que la polaridad: el F es el más electronegativo, y sin embargo el HF es el único débil.</p>
      <table class="data">
        <tr><th></th>${M.HX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>entalpía del enlace H–X (kJ/mol)</th>${M.HX.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>en agua</th>${M.HX.map(([, , k]) => `<td>${k ? `débil, <i>K</i><sub>a</sub> = ${sci(k)}` : 'strong'}</td>`).join('')}</tr>
      </table>
      <p><b>Oxoácidos</b>, donde el H está unido a un O. Un átomo central más electronegativo atrae densidad electrónica del enlace O–H y estabiliza la carga negativa que queda:</p>
      <table class="data">
        <tr><th></th>${M.HOX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>electronegatividad de X</th>${M.HOX.map(([, e]) => `<td>${e.toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>a</sub></th>${M.HOX.map(([, , k]) => `<td>${sci(k)}</td>`).join('')}</tr>
      </table>
      <p>Más átomos de O en el átomo central hacen lo mismo, con más fuerza. En la figura cada ácido pierde su protón (rojo), y las nubes azules muestran dónde está la carga negativa de la base conjugada: en un solo O en ClO<sup>−</sup>, repartida entre dos en ClO<sub>2</sub><sup>−</sup> y entre tres en ClO<sub>3</sub><sup>−</sup>. Una carga dispersa por resonancia es más estable, así que el HOCl (<i>K</i><sub>a</sub> = ${sci(M.OXO[0].Ka)}) es débil, el HClO<sub>2</sub> (<i>K</i><sub>a</sub> = ${sci(M.OXO[1].Ka)}) es mucho más fuerte, y el HClO<sub>3</sub> y el HClO<sub>4</sub> son fuertes.</p>
      <p><b>Ácidos carboxílicos.</b> El ácido acético (p<i>K</i><sub>a</sub> ${PKA}) es un ácido mucho más fuerte que el etanol (p<i>K</i><sub>a</sub> de alrededor de 16), aunque ambos pierden un H de un O–H: la carga del acetato se reparte entre dos átomos de O por resonancia, mientras que la del etóxido está en uno solo.</p>`,
    cam: { target: [ST.struct, 0.3, 0], az: 0, el: 14, dist: 30 }, lit: 'hclo3', look: {}, scene: 'struct',
    fig: "HOCl, HClO₂ y HClO₃ pierden un protón",
  },
  {
    kicker: '8.7', title: "pH y pKa", sub: "qué forma predomina",
    body: `
      <p class="lede">Compara el pH de una disolución con el p<i>K</i><sub>a</sub> de un ácido que contiene, y sabrás qué forma del ácido es la mayoritaria.</p>
      <table class="data">
        <tr><th>pH &lt; p<i>K</i><sub>a</sub></th><td>[HA] &gt; [A<sup>−</sup>]: en su mayoría protonado</td></tr>
        <tr><th>pH = p<i>K</i><sub>a</sub></th><td>[HA] = [A<sup>−</sup>]</td></tr>
        <tr><th>pH &gt; p<i>K</i><sub>a</sub></th><td>[A<sup>−</sup>] &gt; [HA]: en su mayoría desprotonado</td></tr>
      </table>
      <p>Cada unidad de pH que se aleja del p<i>K</i><sub>a</sub> es otro factor de 10 en [A<sup>−</sup>]/[HA]. Para el ácido acético (p<i>K</i><sub>a</sub> ${PKA}) a pH ${f(M.PKA - 1)}, la forma ácida es ${f(100 * M.fracHA(M.PKA - 1), 0)}%; a pH ${f(M.PKA + 1)}, ${f(100 * M.fracHA(M.PKA + 1), 0)}%.</p>
      <p>En la figura, la línea roja recorre el pH. La curva negra es la fracción de ácido acético que sigue protonada, y la azul, la fracción como acetato; se cruzan en el p<i>K</i><sub>a</sub>. La bandeja de veinte moléculas lleva la cuenta.</p>
      <p><b>Indicadores.</b> Un indicador ácido-base es un ácido débil, HIn, cuyas dos formas tienen colores distintos. Cambia de color en un intervalo de aproximadamente p<i>K</i><sub>a</sub> ± 1 del indicador. Para una titulación, elige uno cuyo intervalo contenga el pH de equivalencia:</p>
      <table class="data">
        <tr><th>indicador</th><th>cambia en pH</th></tr>
        ${M.INDICATORS.map(([n, a, b]) => `<tr><td>${n}</td><td>${a.toFixed(1)}–${b.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>El ácido acético titulado con NaOH (equivalencia a pH ${f(M.PH_EQ)}) necesita fenolftaleína; el rojo de metilo cambiaría de color mucho antes del punto de equivalencia.</p>`,
    cam: { target: [ST.dist - 0.4, 0.1, 0], az: -4, el: 4, dist: 29 }, lit: 'tray', look: {}, scene: 'dist',
    fig: "Ácido acético y acetato según el pH",
  },
  {
    kicker: '8.8', title: "Disoluciones amortiguadoras", sub: "mantener el pH estable",
    body: `
      <p class="lede">Una <b>disolución amortiguadora</b> contiene un ácido débil y su base conjugada, ambos en gran cantidad. Si agregas un poco de ácido o base fuerte, su pH casi no se mueve.</p>
      <p>Cada componente se encarga de un tipo de intruso, y convierte un ácido o una base fuerte en uno débil:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}${tH3O} + ${tA} \\ \rightarrow ${tHA} + \mathrm{H_2O} \\[4pt] ${tOH} + ${tHA} \\ \rightarrow ${tA} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>El recipiente es de ${M.BUF.V.toFixed(2)} L y contiene ${(M.BUF.HA * M.BUF.mol).toFixed(3)} mol de cada uno; cada molécula dibujada representa ${M.BUF.mol.toFixed(3)} mol, y cada nube azul marca un acetato. Caen tres H<sub>3</sub>O<sup>+</sup> y son captados; luego tres OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>agregar a 1.00 L</th><th>amortiguadora</th><th>agua pura</th></tr>
        <tr><td>nada</td><td>${PKA}</td><td>7.00</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol de HCl</td><td>${f(M.BUF_ACID)}</td><td>${f(M.WATER_ACID)}</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol de NaOH</td><td>${f(M.BUF_BASE)}</td><td>${f(14 - M.WATER_ACID)}</td></tr>
      </table>
      <p>Con HCl, el acetato baja a ${((M.BUF.A - 1) * M.BUF.mol).toFixed(3)} mol y el ácido acético sube a ${((M.BUF.HA + 1) * M.BUF.mol).toFixed(3)} mol. El ácido agregado es ahora ácido débil, que casi no se ioniza, y la proporción entre los componentes casi no ha cambiado, así que el pH baja solo ${f(M.PKA - M.BUF_ACID)}. En agua, el mismo ácido baja el pH cinco unidades.</p>
      <p>Un ácido fuerte con su sal, como el HCl con NaCl, no es una amortiguadora: el Cl<sup>−</sup> es una base demasiado débil para captar H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.buffer + 0.2, 0.6, 0], az: 0, el: 10, dist: 27 }, lit: 'added', look: {}, scene: 'buffer',
    fig: "Una disolución amortiguadora absorbe ácido y base",
  },
  {
    kicker: '8.9', title: "La ecuación de Henderson–Hasselbalch", sub: "pH a partir de una razón",
    body: `
      <p class="lede">Toma −log en ambos lados de la expresión de <i>K</i><sub>a</sub> y despeja el pH:</p>
      <div class="eq">${tex(String.raw`\text{pH} = \text{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>El pH de una amortiguadora lo fija la <i>proporción</i> entre sus componentes. Cantidades iguales dan pH = p<i>K</i><sub>a</sub>; diez veces más base que ácido, p<i>K</i><sub>a</sub> + 1; una décima parte, p<i>K</i><sub>a</sub> − 1. En la figura la proporción varía y el punto sube y baja por una recta de pendiente 1 que pasa por el p<i>K</i><sub>a</sub>.</p>
      <p>Usa las cantidades después de cualquier reacción con ácido o base fuerte agregados. Ambos componentes comparten un mismo volumen, así que una proporción de moles sirve igual que una de molaridades.</p>
      <p><b>Ejemplo.</b> ${EX9A()} </p>
      <p><b>Diseño de una amortiguadora.</b> Para pH ${M.EX9.target.toFixed(2)} a partir de ácido acético y acetato de sodio:</p>
      <div class="eq">${tex(String.raw`\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 10^{\,${M.EX9.target.toFixed(2)} - ${PKA}} = ${f(M.ex9Ratio)}`)}</div>
      <p>Elige un ácido cuyo p<i>K</i><sub>a</sub> esté a menos de 1 aproximadamente del pH deseado. Diluir una amortiguadora con agua deja igual la proporción y, por tanto, el pH.</p>`,
    cam: { target: [ST.hh - 1.6, -0.2, 0], az: -4, el: 4, dist: 26 }, lit: 'line', look: {}, scene: 'hh',
    fig: "pH frente a la razón de los componentes",
  },
  {
    kicker: '8.10', title: "Capacidad amortiguadora", sub: "cuánto puede absorber una disolución amortiguadora",
    body: `
      <p class="lede">La <b>capacidad amortiguadora</b> es la cantidad de ácido o base fuerte que una amortiguadora puede absorber antes de que su pH cambie bruscamente. Crece con las cantidades de los dos componentes.</p>
      <p>Las dos amortiguadoras de la figura tienen el mismo pH, ${PKA}, porque cada una tiene cantidades iguales de ${HA} y ${AC}. Una es ${M.CAP.lo.toFixed(3)} M en cada componente, la otra ${M.CAP.hi.toFixed(2)} M. En ambas se agrega HCl. Cada H<sub>3</sub>O<sup>+</sup> consume un acetato; cuando se acaba el acetato, el siguiente ácido no tiene con qué reaccionar y el pH cae rápido. La amortiguadora diluida se agota a ${M.CAP.lo.toFixed(3)} mol por litro, la concentrada a ${M.CAP.hi.toFixed(2)}.</p>
      <table class="data">
        <tr><th>después de ${M.CAP.ex.toFixed(3)} mol de HCl por litro</th><th>pH</th></tr>
        <tr><td>amortiguadora ${M.CAP.lo.toFixed(3)} M</td><td>${PKA} + log(${(M.CAP.lo - M.CAP.ex).toFixed(3)}/${(M.CAP.lo + M.CAP.ex).toFixed(3)}) = ${f(M.capHH(M.CAP.lo))}</td></tr>
        <tr><td>amortiguadora ${M.CAP.hi.toFixed(2)} M</td><td>${PKA} + log(${(M.CAP.hi - M.CAP.ex).toFixed(2)}/${(M.CAP.hi + M.CAP.ex).toFixed(2)}) = ${f(M.capHH(M.CAP.hi))}</td></tr>
        <tr><td>agua pura</td><td>−log ${M.CAP.ex.toFixed(3)} = ${f(M.CAP_WATER)}</td></tr>
      </table>
      <p>La proporción también importa. La capacidad de una amortiguadora para el ácido es su cantidad de A<sup>−</sup>; su capacidad para la base es su cantidad de HA. Con cantidades iguales resiste ambos por igual; con más A<sup>−</sup> que HA, absorbe más ácido que base.</p>`,
    cam: { target: [ST.cap + 0.6, 0.2, 0], az: -4, el: 4, dist: 27 }, lit: 'dilute', look: {}, scene: 'cap',
    fig: "Dos amortiguadoras, el mismo pH, con diez veces de diferencia",
  },
  {
    kicker: '8.11', title: "pH y solubilidad", sub: "el ácido disuelve las sales de bases débiles",
    body: `
      <p class="lede">Una sal cuyo anión es una base débil se disuelve mejor al bajar el pH.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\mathrm{CaF_2}(s) \rightleftharpoons \mathrm{Ca^{2+}}(aq) + 2\,\mathrm{F^-}(aq) \\ \mathrm{F^-} + ${tH3O} \rightarrow \mathrm{HF} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>El F<sup>−</sup> es la base conjugada de un ácido débil, el HF. En medio ácido, el H<sub>3</sub>O<sup>+</sup> saca el F<sup>−</sup> de la disolución como HF. Eso reduce [F<sup>−</sup>], así que <i>Q</i> queda por debajo de <i>K</i><sub>ps</sub> y se disuelve más sólido (Le Châtelier). En la figura, el cristal en agua neutra pierde un ion de vez en cuando y lo recupera; en medio ácido, cada F<sup>−</sup> que sale es atrapado como HF y el cristal se disuelve.</p>
      <table class="data">
        <tr><th>más solubles en ácido</th><td>sales de aniones básicos: OH<sup>−</sup>, F<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, PO<sub>4</sub><sup>3−</sup>, S<sup>2−</sup> (Mg(OH)<sub>2</sub>, CaF<sub>2</sub>, CaCO<sub>3</sub> …)</td></tr>
        <tr><th>no les afecta el pH</th><td>sales de las bases conjugadas de ácidos fuertes: Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup> (AgCl, PbI<sub>2</sub> …)</td></tr>
      </table>
      <p>El mismo razonamiento funciona en sentido contrario: subir el pH agrega OH<sup>−</sup>, un ion común, y hace que el Mg(OH)<sub>2</sub> sea menos soluble. Aquí lo que importa es la dirección del cambio; no se necesita calcular la solubilidad a un pH dado.</p>`,
    cam: { target: [ST.sol, 0.4, 0], az: 0, el: 14, dist: 26 }, lit: 'acid', look: {}, scene: 'sol',
    fig: "CaF₂ en agua neutra y en ácido",
  },
];
function EX9A() {
  return `Una amortiguadora es ${M.EX9.A.toFixed(2)} M en CH<sub>3</sub>COONa y ${M.EX9.HA.toFixed(2)} M en ${HA}: pH = ${PKA} + log(${M.EX9.A.toFixed(2)}/${M.EX9.HA.toFixed(2)}) = ${PKA} + ${f(Math.log10(M.EX9.A / M.EX9.HA))} = ${f(M.ex9PH)}.`;
}

// ---------- click a thing: what it is, with its live numbers ----------
const r2 = x => f(x, 2);
export const PLATES = {
  burette: { text: `Una bureta entrega un volumen medido de titulante. Contiene NaOH ${T.Cb.toFixed(3)} M; el volumen agregado se lee en la escala.`, facts: s => [["NaOH agregado", `${M.titrV(s).toFixed(1)} mL`], ["mol de OH⁻ agregados", `${(T.Cb * M.titrV(s)).toFixed(2)} mmol`]] },
  flask: { text: `${T.Va.toFixed(1)} mL de ácido acético ${T.Ca.toFixed(3)} M (${(T.Ca * T.Va).toFixed(2)} mmol) con una gota de fenolftaleína, que se vuelve rosa por encima de pH ${T.ind}.`, facts: s => { const V = M.titrV(s), nA = T.Ca * T.Va, nB = T.Cb * V; return [["CH₃COOH restante", `${Math.max(nA - nB, 0).toFixed(2)} mmol`], ["CH₃COO⁻ formado", `${Math.min(nA, nB).toFixed(2)} mmol`], ["exceso de OH⁻", `${Math.max(nB - nA, 0).toFixed(2)} mmol`]]; } },
  curve: { text: "La curva de titulación: ascenso lento en la región amortiguadora, un salto brusco en el punto de equivalencia y luego el ascenso lento del exceso de base.", facts: s => { const V = M.titrV(s); return [['V', `${V.toFixed(1)} mL`], ['pH', r2(M.titrPH(V))]]; } },
  halfeq: { text: "A la mitad del camino hacia la equivalencia, la mitad del ácido se ha convertido en acetato: [HA] = [A⁻], así que pH = pKa. Así se lee el pKa en una curva.", facts: () => [['volume', `${M.VHALF.toFixed(2)} mL`], ["pH = pKa", PKA], ["Ka", '1.8 × 10⁻⁵']] },
  equiv: { text: "En la equivalencia todo el ácido ha reaccionado. Solo queda acetato, una base débil, así que el pH es mayor que 7.", facts: () => [['volume', `${M.VEQ.toFixed(1)} mL`], ['[CH₃COO⁻]', `${M.EQ_A.toFixed(4)} M`], ['pH', r2(M.PH_EQ)]] },
  waters: { text: "Agua líquida. A 25 °C solo unas dos moléculas de cada mil millones están ionizadas en un momento dado.", facts: () => [["[H₃O⁺] = [OH⁻]", "1.0 × 10⁻⁷ M"], ["Kw", '1.0 × 10⁻¹⁴']] },
  pair: { text: "Autoionización: una molécula de agua cede un protón (rojo) a otra, y forma H₃O⁺ y OH⁻. La reacción inversa, la neutralización, ocurre con la misma frecuencia en el equilibrio.", facts: s => [['now', M.pairState(s).ions ? "H₃O⁺ + OH⁻" : "2 H₂O"]] },
  scale: { text: "pH y pOH a 25 °C: en cualquier disolución, pH + pOH = 14.00 porque [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴.", facts: s => { const pH = M.scalePH(s); return [['pH', r2(pH)], ['pOH', r2(14 - pH)], ['[H₃O⁺]', `${sciU(10 ** -pH, 1)} M`], ['[OH⁻]', `${sciU(10 ** (pH - 14), 1)} M`]]; } },
  strong: { text: "Un ácido fuerte se ioniza por completo: el frasco contiene H₃O⁺ y Cl⁻, y ninguna molécula de HCl.", facts: () => [["[HCl] formal", "0.10 M"], ['[H₃O⁺]', "0.10 M"], ['pH', r2(M.STRONG_PH)]] },
  weak: { text: "Un ácido débil se ioniza solo un poco; las moléculas se separan y se recombinan, un equilibrio. La nube azul marca un ion acetato mientras existe.", facts: s => [["ionizado ahora", `${M.ionizedNow(s)} of ${M.ION.n}`], ["en promedio", `${M.WEAK_PCT.toFixed(1)}%`], ['[H₃O⁺]', `${sciU(M.WEAK_X, 2)} M`], ['pH', r2(M.WEAK_PH)]] },
  acetic: { text: "El ácido acético, CH₃COOH, cede el H de su enlace O–H al hidróxido y se convierte en acetato, CH₃COO⁻, su base conjugada. La carga se reparte entre los dos átomos de O.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'CH₃COOH' : 'CH₃COO⁻']] },
  hydroxide: { text: "El hidróxido, una base fuerte, toma el protón y se convierte en agua, su ácido conjugado.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'OH⁻' : 'H₂O']] },
  proton: { text: "El protón, H⁺. Pasa del ácido a la base; nada más cambia de pareja en una reacción de Brønsted–Lowry.", facts: () => [['acid', "cede H⁺"], ['base', "capta H⁺"]] },
  hocl: { text: "Ácido hipocloroso. Cuando el H se va, la carga negativa del ClO⁻ queda en un solo O: un ácido débil.", facts: () => [["Ka", '3.0 × 10⁻⁸'], ["átomos de O en el Cl", '1']] },
  hclo2: { text: "Ácido cloroso. La carga del ClO₂⁻ se reparte entre dos átomos de O por resonancia: un ácido mucho más fuerte.", facts: () => [["Ka", '1.1 × 10⁻²'], ["átomos de O en el Cl", '2']] },
  hclo3: { text: "Ácido clórico. La carga del ClO₃⁻ se reparte entre tres átomos de O: un ácido fuerte.", facts: () => [["Ka", "grande (fuerte)"], ["átomos de O en el Cl", '3']] },
  fractions: { text: "La fracción de ácido acético en cada forma frente al pH. Son iguales donde pH = pKa.", facts: s => { const pH = M.distPH(s), fr = M.fracHA(pH); return [['pH', r2(pH)], ['CH₃COOH', `${(100 * fr).toFixed(0)}%`], ['CH₃COO⁻', `${(100 * (1 - fr)).toFixed(0)}%`]]; } },
  tray: { text: "Veinte moléculas de ácido acético al pH del barrido: cuántas conservan su protón.", facts: s => { const pH = M.distPH(s); return [["pH − pKa", r2(pH - M.PKA)], ['protonated', `${Math.round(20 * M.fracHA(pH))} de 20`]]; } },
  buffer: { text: "Un amortiguador de ácido acético y acetato. El acetato (nubes azules) captura el H₃O⁺ añadido; el ácido acético cede un protón al OH⁻ añadido.", facts: s => { const b = M.bufNow(s); return [['CH₃COOH', `${(b.HA * M.BUF.mol).toFixed(3)} mol`], ['CH₃COO⁻', `${(b.A * M.BUF.mol).toFixed(3)} mol`], ['pH', r2(b.pH)]]; } },
  added: { text: "Ácido fuerte y luego base fuerte, 0.010 mol cada vez. Cada uno se convierte en agua y en una pareja débil del amortiguador.", facts: s => [["protones captados, neto", `${M.bufNet(s)}`]] },
  gauge: { text: "El pH del amortiguador (rojo) junto al pH del agua pura con las mismas adiciones (gris).", facts: s => { const b = M.bufNow(s); return [['buffer', r2(b.pH)], ['water', r2(b.water)]]; } },
  line: { text: "pH = pKa + log([A⁻]/[HA]): una recta de pendiente 1 que pasa por pKa.", facts: s => { const L = M.hhLog(s); return [['[A⁻]/[HA]', r2(10 ** L)], ["razón logarítmica", r2(L)], ['pH', r2(M.PKA + L)]]; } },
  bars: { text: "Las concentraciones de ácido acético (gris) y acetato (azul), que siempre suman 0.20 M.", facts: s => { const L = M.hhLog(s), a = 0.2 * 10 ** L / (1 + 10 ** L); return [['[HA]', `${(0.2 - a).toFixed(3)} M`], ['[A⁻]', `${a.toFixed(3)} M`]]; } },
  dilute: { text: "Un amortiguador 0.050 M en cada pareja. Se mantiene cerca de pH 4.74 hasta que se agotan sus 0.050 mol de acetato por litro.", facts: s => { const x = M.capX(s); return [["HCl agregado", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.lo, x))]]; } },
  conc: { text: "Un amortiguador 0.50 M en cada pareja: el mismo pH, diez veces la capacidad.", facts: s => { const x = M.capX(s); return [["HCl agregado", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.hi, x))]]; } },
  reserve: { text: "El acetato que queda en cada amortiguador. La capacidad frente a ácido es esta cantidad: cuando llega a cero, el amortiguador se agotó.", facts: s => { const x = M.capX(s); return [["amortiguador 0.050 M", `${Math.max(M.CAP.lo - x, 0).toFixed(3)} mol/L`], ["amortiguador 0.50 M", `${Math.max(M.CAP.hi - x, 0).toFixed(3)} mol/L`]]; } },
  neutral: { text: "CaF₂ en agua neutra: unos pocos iones salen del cristal y regresan. La disolución y la precipitación se equilibran con poco soluto disuelto.", facts: () => [['pH', '7']] },
  acid: { text: "CaF₂ en ácido: cada F⁻ que sale encuentra H₃O⁺ y se convierte en HF, así que no puede volver, y el cristal sigue disolviéndose.", facts: () => [['pH', '2'], ["F⁻ + H₃O⁺", "→ HF + H₂O"]] },
};
