// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${+(x * 100).toFixed(1)}%`;
const CLS = M.CLASSES, H2 = M.MEIOSIS.human2n, HN = M.MEIOSIS.humanN;
const stageRow = (name, k) => `<tr><td>${name}</td><td>${M.COUNTS[k][0]}</td><td>${M.COUNTS[k][1]}</td><td>${M.COUNTS[k][2]}</td><td>${M.DNA[k]}</td></tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Herencia", sub: "meiosis y Mendel",
    body: `
      <p class="lede">Un progenitor transmite la mitad de sus cromosomas. Cuál mitad es cuestión de azar, y ese azar es lo que contó Mendel.</p>
      <p>En la figura, una célula con cuatro cromosomas produce cuatro células con dos. Los cromosomas rojos provienen de la madre de la célula y los azules, de su padre. Cada célula nueva recibe un cromosoma de cada par, pero cuál es aleatorio.</p>
      <p>Este capítulo sigue a los cromosomas a lo largo de la <b>meiosis</b>, muestra cómo la meiosis los baraja y usa la probabilidad para predecir la descendencia de un cruce. Después pasa a los patrones que las proporciones de Mendel no describen, al papel del ambiente en un fenotipo y a lo que ocurre cuando los cromosomas se reparten mal.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: -10, el: 8, dist: 33 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "Meiosis en una célula con 2n = 4",
  },
  {
    kicker: '5.1', title: "Meiosis", sub: "una célula diploide, cuatro células haploides",
    body: `
      <p class="lede">La meiosis produce gametos (óvulos y espermatozoides) con la mitad del número de cromosomas del progenitor.</p>
      <p>Una célula <b>diploide</b> (2<i>n</i>) tiene dos juegos de cromosomas, uno de cada progenitor. Los dos cromosomas de un par son <b>cromosomas homólogos</b>: tienen la misma longitud y los mismos genes en el mismo orden, posiblemente con versiones distintas (<b>alelos</b>) de esos genes. Las células del cuerpo humano tienen 2<i>n</i> = ${H2}; los gametos humanos son <b>haploides</b>, <i>n</i> = ${HN}.</p>
      <p>Antes de la meiosis el ADN se copia, de modo que cada cromosoma son dos <b>cromátidas hermanas</b> idénticas unidas por un centrómero. Luego hay dos divisiones:</p>
      <p>La <b>meiosis I</b> separa los homólogos. Los pares se alinean juntos en el centro de la célula y uno de cada par va a cada polo. Cada una de las dos células ya es haploide, aunque sus cromosomas aún tienen dos cromátidas.</p>
      <p>La <b>meiosis II</b> separa las cromátidas hermanas, de manera muy parecida a la mitosis. Resultado: cuatro células haploides.</p>
      <table class="data">
        <tr><th>en la figura</th><th>células</th><th>cromosomas por célula</th><th>cromátidas de cada uno</th><th>ADN por célula</th></tr>
        ${stageRow("antes de la meiosis I", 0)}${stageRow("después de la meiosis I", 3)}${stageRow("después de la meiosis II", 5)}
      </table>
      <p>El ADN por célula está en unidades del de un gameto. La mitosis conserva el número de cromosomas y produce células idénticas; la meiosis lo reduce a la mitad y produce células distintas entre sí. La fecundación une dos gametos haploides y restablece el 2<i>n</i>.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'cell', look: {}, scene: 'meiosis',
    fig: "Dos divisiones reducen el número a la mitad",
  },
  {
    kicker: '5.2', title: "Entrecruzamiento", sub: "los homólogos intercambian segmentos",
    body: `
      <p class="lede">Mientras los homólogos están apareados al inicio de la meiosis I, las cromátidas no hermanas intercambian segmentos equivalentes. A esto se le llama <b>entrecruzamiento</b>.</p>
      <p>Los homólogos apareados, cuatro cromátidas juntas, forman una <b>tétrada</b>. Una cromátida del homólogo rojo y una del azul se rompen en el mismo lugar y se unen entre sí. El punto donde se cruzan es un <b>quiasma</b>.</p>
      <p>En la figura, el gen <i>A</i> está arriba del entrecruzamiento y el gen <i>B</i> abajo. El homólogo rojo llevaba <i>A</i> y <i>B</i>, el azul <i>a</i> y <i>b</i>. Después de la meiosis, las cuatro cromátidas llevan:</p>
      <table class="data">
        <tr>${M.CROSS_OUT.map(([g]) => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr>${M.CROSS_OUT.map(([, k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>Las cromátidas <b>recombinantes</b> llevan combinaciones de alelos que ninguno de los cromosomas del progenitor tenía. Por el entrecruzamiento, cada cromosoma que recibe un gameto es un mosaico de los dos homólogos y no una copia de ninguno.</p>
      <p>Es más probable que ocurra un entrecruzamiento entre dos genes muy separados en un cromosoma que entre dos genes cercanos (5.4).</p>`,
    cam: { target: [ST.cross, -0.1, 0], az: -6, el: 4, dist: 21 }, lit: 'chiasma', look: {}, scene: 'cross',
    fig: "Un entrecruzamiento entre A y B",
  },
  {
    kicker: '5.2', title: "Distribución independiente y fecundación al azar", sub: "más combinaciones que personas",
    body: `
      <p class="lede">En la metafase I, cada par de homólogos se alinea con el cromosoma de la madre de un lado o del otro, independientemente de los demás pares. A esto se le llama <b>distribución independiente</b>.</p>
      <p>En la figura, el par largo lleva el gen <i>A</i> y el par corto el gen <i>B</i>. Un alineamiento envía <i>A B</i> a un polo y <i>a b</i> al otro. Su imagen especular envía <i>A b</i> y <i>a B</i>. Después de muchas meiosis, los cuatro tipos de gameto son igual de comunes.</p>
      <p>Con <i>n</i> pares hay 2<sup><i>n</i></sup> combinaciones. En un ser humano, <i>n</i> = ${HN}:</p>
      <div class="eq">${tex(String.raw`2^{${HN}} = ${big(M.HUMAN_GAMETES).replace(/,/g, '{,}')}`)}</div>
      <p><b>Fecundación al azar.</b> Cualquiera de estos óvulos puede encontrarse con cualquiera de estos espermatozoides, así que una pareja podría producir ${tex.inline(String.raw`2^{${HN}} \times 2^{${HN}}`)} ≈ ${sci(M.HUMAN_ZYGOTES)} cigotos distintos, antes de que el entrecruzamiento agregue más.</p>
      <p>El entrecruzamiento, la distribución independiente y la fecundación al azar hacen que cada descendiente de la reproducción sexual sea genéticamente único (salvo los gemelos idénticos) y le dan a la selección natural variación sobre la cual actuar.</p>`,
    cam: { target: [ST.assort, -0.85, 0], az: 0, el: 4, dist: 26.5 }, lit: 'gameteTypes', look: {}, scene: 'assort',
    fig: "Dos pares, dos formas de alinearse",
  },
  {
    kicker: '5.3', title: "La ley de la segregación de Mendel", sub: "un alelo de cada progenitor",
    body: `      <p class="lede">Mendel cruzó plantas de chícharo y contó la descendencia. Cuando cruzó los híbridos de plantas de semilla redonda y de semilla rugosa, la siguiente generación (F<sub>2</sub>) fue de aproximadamente 3 redondas : 1 rugosa.</p>
      <table class="data">
        <tr><th>carácter</th><th>dominante</th><th>recesivo</th><th>proporción</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
      </table>
      <p>Un gen tiene distintos alelos: <i>R</i> (redonda) y <i>r</i> (rugosa). El par de alelos de un organismo es su <b>genotipo</b>; el carácter que muestra es su <b>fenotipo</b>. <i>RR</i> y <i>rr</i> son <b>homocigotos</b>, <i>Rr</i> es <b>heterocigoto</b>. <i>R</i> es <b>dominante</b>: las semillas <i>Rr</i> son redondas. <i>r</i> es <b>recesivo</b>: solo se manifiesta en <i>rr</i>.</p>
      <p><b>La ley de la segregación.</b> Los dos alelos de un gen se separan en gametos distintos, y la mitad de los gametos lleva cada uno. Eso ocurre en la meiosis I: los cromosomas homólogos que los portan van a polos opuestos.</p>
      <p>El <b>cuadro de Punnett</b> cruza cada tipo de óvulo con cada tipo de espermatozoide: <i>Rr</i> × <i>Rr</i> da 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>, es decir, 3 redondas : 1 rugosa.</p>
      <p>Una semilla redonda puede ser <i>RR</i> o <i>Rr</i>. Un <b>cruce de prueba</b> con una planta <i>rr</i> indica cuál es: <i>RR</i> da toda la descendencia redonda, <i>Rr</i> da la mitad rugosa.</p>`,
    cam: { target: [ST.mono + 0.2, 0.1, 0], az: 0, el: 4, dist: 21 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '5.3', title: "Dos genes y las reglas de la probabilidad", sub: '9 : 3 : 3 : 1',
    body: `      <p class="lede">Los genes en cromosomas distintos se heredan independientemente unos de otros: la <b>ley de la distribución independiente</b> de Mendel, resultado de que los pares se alinean de forma independiente (5.2).</p>
      <p>Así, dos genes se pueden tratar uno por uno y combinar con dos reglas:</p>
      <p><b>Regla del producto.</b> Para eventos independientes, P(<i>A</i> y <i>B</i>) = P(<i>A</i>) × P(<i>B</i>).<br><b>Regla de la suma.</b> Para eventos mutuamente excluyentes, P(<i>A</i> o <i>B</i>) = P(<i>A</i>) + P(<i>B</i>).</p>
      <p><b>Ejemplo.</b> <i>RrYy</i> × <i>RrYy</i>, con amarillo (<i>Y</i>) dominante sobre verde (<i>y</i>). Cada gen por separado da 3/4 dominante, 1/4 recesivo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{round, yellow}) &= \tfrac34\times\tfrac34 = \tfrac{9}{16}\\ P(\text{wrinkled, green}) &= \tfrac14\times\tfrac14 = \tfrac{1}{16}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>fenotipo</th>${CLS.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>de 16</th>${M.DI_COUNTS.map(k => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>La regla de la suma permite hallar un heterocigoto: de <i>Rr</i> × <i>Rr</i>, <i>Rr</i> surge como óvulo <i>R</i> con espermatozoide <i>r</i> o como óvulo <i>r</i> con espermatozoide <i>R</i>, ¼ + ¼ = ½.</p>
      <p>Las reglas sirven donde un cuadro de Punnett ya no: de <i>AaBbCc</i> × <i>AaBbCc</i>, P(<i>aabbcc</i>) = (¼)³ = 1/64.</p>
      <p>En la figura, la forma de cada semilla es su forma; el blanco representa el amarillo y el gris el verde.</p>`,
    cam: { target: [ST.di + 0.1, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'diSeeds', look: {}, scene: 'di',
    fig: "RrYy × RrYy",
  },
  {
    kicker: '5.3', title: "Prueba de una proporción: ji cuadrada", sub: "¿la diferencia es solo casualidad?",
    body: `      <p class="lede">Los conteos reales nunca coinciden exactamente con una proporción prevista. La <b>prueba de ji cuadrada</b> indica si la diferencia es lo bastante pequeña como para deberse al azar.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e}`)}</div>
      <p>donde <i>o</i> es cada conteo observado y <i>e</i> el conteo esperado. La <b>hipótesis nula</b> aquí: los dos genes se distribuyen independientemente, así que la F<sub>2</sub> es 9 : 3 : 3 : 1. Mendel contó ${M.NTOT} semillas:</p>
      <table class="data">
        <tr><th></th><th><i>o</i></th><th><i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${CLS.map((c, k) => `<tr><td>${c}</td><td>${M.OBS[k]}</td><td>${M.EXP[k]}</td><td>${f((M.OBS[k] - M.EXP[k]) ** 2 / M.EXP[k], 3)}</td></tr>`).join('')}
        <tr><th>total</th><td>${M.NTOT}</td><td>${M.NTOT}</td><td>χ² = ${f(M.CHI2, 2)}</td></tr>
      </table>
      <p>Grados de libertad = clases − 1 = ${M.CHI.df}. Según la hoja de fórmulas, el valor crítico en <i>p</i> = 0.05 es ${M.CRIT[3]}. Como ${f(M.CHI2)} < ${M.CRIT[3]}, <b>no se rechaza</b> la hipótesis nula: desviaciones de este tamaño son las que da el azar.</p>
      <p>Una χ² por encima del valor crítico la rechazaría: los genes podrían estar ligados (5.4), o algún genotipo podría sobrevivir peor. Usa conteos, nunca porcentajes; y no rechazar una hipótesis la apoya, pero no la demuestra.</p>`,
    cam: { target: [ST.chi + 0.8, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'chiBar', look: {}, scene: 'chi',
    fig: "Observado frente a esperado",
  },
  {
    kicker: '5.4', title: "Genes ligados y unidades de mapa", sub: "genes que se heredan juntos",
    body: `      <p class="lede">Los genes cercanos en el mismo cromosoma están <b>ligados</b>: tienden a heredarse juntos y no se distribuyen independientemente.</p>
      <p>Solo un entrecruzamiento entre ellos los separa. En la figura, un entrecruzamiento entre <i>A</i> y <i>B</i> produce cromátidas recombinantes; uno fuera de ese tramo deja las combinaciones como estaban.</p>
      <p><b>Cruce de prueba.</b> Una mosca que recibió <i>A B</i> de un progenitor y <i>a b</i> del otro se cruza con <i>aabb</i>. Si los genes se distribuyeran independientemente, las cuatro clases serían 1 : 1 : 1 : 1. No lo son:</p>
      <table class="data">
        <tr><th>descendencia</th><th>número</th><th></th></tr>
        ${M.TESTCROSS.map(([g, n, k]) => `<tr><td><i>${g}</i></td><td>${n}</td><td>${k}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{RF} = \frac{${M.TESTCROSS[2][1]} + ${M.TESTCROSS[3][1]}}{${M.TC_N}} = ${M.RF.toFixed(2)}`)}</div>
      <p>FR es la <b>frecuencia de recombinación</b>. Una <b>unidad de mapa</b> (centimorgan) es 1% de recombinación, así que <i>A</i> y <i>B</i> están a ${+(M.RF * 100).toFixed(1)} unidades de mapa. Cuanto más lejos, más entrecruzamientos caen entre ellos: mayor frecuencia. Nunca supera 50%, que es lo que dan los genes no ligados.</p>
      <p><b>Mapeo.</b> Si <i>A</i>–<i>B</i> es ${M.MAP3.AB}, <i>B</i>–<i>C</i> ${M.MAP3.BC} y <i>A</i>–<i>C</i> ${M.MAP3.AC}, entonces ${M.MAP3.AB} + ${M.MAP3.BC} = ${M.MAP3.AC}: el orden es <i>A</i>–<i>B</i>–<i>C</i>.</p>`,
    cam: { target: [ST.link, -1.1, 0], az: 0, el: 4, dist: 29 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "Dónde ocurre el entrecruzamiento",
  },
  {
    kicker: '5.4', title: "Genes ligados al sexo", sub: "los hijos reciben su X de la madre",
    body: `      <p class="lede">En humanos y moscas de la fruta, las hembras son XX y los machos XY. Los genes del cromosoma X están <b>ligados al X</b>; el pequeño Y lleva pocos genes.</p>
      <p>Un macho tiene un solo X, así que cualquier alelo que lleve se manifiesta, sea dominante o recesivo. Una hembra muestra un carácter recesivo ligado al X solo si ambos X lo llevan; con una copia es <b>portadora</b>.</p>
      <p><b>Las moscas de Morgan.</b> Los ojos blancos (<i>r</i>) son un alelo recesivo ligado al X. Una hembra portadora X<sup><i>R</i></sup>X<sup><i>r</i></sup> × un macho de ojos rojos X<sup><i>R</i></sup>Y:</p>
      <table class="data">
        <tr><th></th><th>hijas</th><th>hijos</th></tr>
        <tr><td>ojos rojos</td><td>todas (la mitad portadoras)</td><td>la mitad</td></tr>
        <tr><td>ojos blancos</td><td>ninguna</td><td>la mitad</td></tr>
      </table>
      <p>Un padre da su X a todas sus hijas y su Y a todos sus hijos. Por eso un carácter recesivo ligado al X es mucho más común en los machos, suele llegarles por madres portadoras y nunca pasa de padre a hijo.</p>
      <p>Ejemplos humanos: el daltonismo rojo-verde y la hemofilia.</p>`,
    cam: { target: [ST.sex + 0.1, 0.1, 0], az: 0, el: 4, dist: 24 }, lit: 'eyes', look: {}, scene: 'sex',
    fig: "Xᴿ Xʳ × Xᴿ Y",
  },
  {
    kicker: '5.4', title: "Más allá de la dominancia simple", sub: "muchos patrones de herencia",
    body: `      <p class="lede">Las proporciones de Mendel suponen un gen, dos alelos, uno dominante y un carácter. Muchos caracteres rompen alguno de esos supuestos.</p>
      <table class="data">
        <tr><th>patrón</th><th>qué ocurre</th><th>ejemplo</th></tr>
        <tr><td><b>dominancia incompleta</b></td><td>el heterocigoto es intermedio</td><td>dragones rojos × blancos dan rosados; F<sub>2</sub> 1 rojo : 2 rosados : 1 blanco</td></tr>
        <tr><td><b>codominancia</b></td><td>ambos alelos se expresan por completo</td><td><i>I<sup>A</sup>I<sup>B</sup></i>: sangre tipo AB</td></tr>
        <tr><td><b>alelos múltiples</b></td><td>más de dos alelos en la población</td><td>ABO: <i>I<sup>A</sup></i>, <i>I<sup>B</sup></i>, <i>i</i></td></tr>
        <tr><td><b>poligénico</b></td><td>varios genes se suman</td><td>estatura humana, color de piel</td></tr>
        <tr><td><b>pleiotropía</b></td><td>un gen afecta varios caracteres</td><td>el alelo de la anemia falciforme</td></tr>
      </table>
      <p><b>Poligénico.</b> En la figura, tres genes suman cada uno una unidad del carácter por alelo mayúsculo. <i>AaBbCc</i> × <i>AaBbCc</i> da 64 combinaciones igualmente probables, y el número de alelos mayúsculos se distribuye en forma de campana, ${M.POLY_COUNTS.join(' : ')}. Con más genes, y con el ambiente, los escalones se difuminan en una variación continua.</p>
      <p><b>Pleiotropía.</b> El alelo de la anemia falciforme cambia un aminoácido de la hemoglobina. Sus efectos incluyen glóbulos rojos en forma de hoz, anemia, dolor, daño a varios órganos y, en los heterocigotos, resistencia al paludismo.</p>
      <p>Estos caracteres no dan las proporciones de Mendel; una prueba de ji cuadrada contra 3 : 1 o 9 : 3 : 3 : 1 los rechazará.</p>`,
    cam: { target: [ST.poly, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'polyDots', look: {}, scene: 'poly',
    fig: "Tres genes se suman",
  },
  {
    kicker: '5.4', title: "Genes fuera del núcleo", sub: "las mitocondrias vienen con el óvulo",
    body: `      <p class="lede">Las mitocondrias y los cloroplastos tienen su propio ADN. Sus genes no siguen las leyes de Mendel.</p>
      <p>Estos organelos no se dividen por meiosis. Se reparten al azar entre las células hijas y los gametos, junto con el citoplasma.</p>
      <p>En humanos y otros animales, las mitocondrias del cigoto vienen del óvulo. El espermatozoide aporta su núcleo; sus pocas mitocondrias, en la pieza intermedia, se destruyen dentro del óvulo. Por eso un carácter codificado en el ADN mitocondrial es de <b>herencia materna</b>:</p>
      <table class="data">
        <tr><th>progenitor con el carácter</th><th>hijos que pueden heredarlo</th></tr>
        <tr><td>madre</td><td>hijos e hijas</td></tr>
        <tr><td>padre</td><td>ninguno</td></tr>
      </table>
      <p>Ejemplo: la neuropatía óptica hereditaria de Leber, una pérdida de la visión causada por mutaciones en genes mitocondriales.</p>
      <p>En las plantas, los cloroplastos repartidos al azar entre las células pueden dar a las hojas manchas verdes y blancas (variegación).</p>`,
    cam: { target: [ST.mito + 1.4, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'eggMito', look: {}, scene: 'mito',
    fig: "La fecundación y de quién son las mitocondrias",
  },
  {
    kicker: '5.5', title: "Efectos del ambiente en el fenotipo", sub: "un genotipo, más de un fenotipo",
    body: `      <p class="lede">Un fenotipo se forma por la acción conjunta de los genes y el ambiente. Cuando un mismo genotipo produce fenotipos distintos en ambientes distintos, se habla de <b>plasticidad fenotípica</b>.</p>
      <p><b>Temperatura y sexo.</b> Muchas tortugas no tienen cromosomas sexuales: la temperatura del huevo durante el desarrollo determina el sexo. En la especie modelo de la figura, los huevos por debajo de la temperatura pivote, ${M.TSD.pivot} °C, eclosionan en su mayoría como machos y por encima de ella, en su mayoría como hembras: a 27 °C, ${pct(M.female(27))} son hembras; a 31 °C, ${pct(M.female(31))}.</p>
      <table class="data">
        <tr><th>ambiente</th><th>efecto</th></tr>
        <tr><td>pH del suelo</td><td>las hortensias florecen azules en suelo ácido y rosas en suelo alcalino</td></tr>
        <tr><td>temperatura</td><td>los conejos himalayos desarrollan pelaje oscuro donde la piel está fría (orejas, nariz, patas)</td></tr>
        <tr><td>estación</td><td>los zorros árticos tienen pelaje blanco en invierno y café en verano</td></tr>
        <tr><td>dieta</td><td>una dieta baja en fenilalanina previene la discapacidad intelectual de la PKU</td></tr>
        <tr><td>nutrición</td><td>la estatura humana</td></tr>
      </table>
      <p>La enzima del pigmento del conejo es sensible a la temperatura: solo funciona donde el cuerpo está frío. La dieta no cambia el genotipo de la PKU; el fenotipo sí cambia.</p>`,
    cam: { target: [ST.env, 0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'eggs', look: {}, scene: 'env',
    fig: "La temperatura de incubación determina el sexo",
  },
  {
    kicker: '5.6', title: "Cromosomas y no disyunción", sub: "cuando la meiosis reparte mal",
    body: `      <p class="lede">Los genes están en los cromosomas, y los movimientos de los cromosomas en la meiosis explican las leyes de Mendel: esta es la <b>teoría cromosómica de la herencia</b>. Cuando esos movimientos fallan, los gametos reciben un número incorrecto de cromosomas.</p>
      <p>La <b>no disyunción</b> es un fallo en la separación: de los homólogos en la meiosis I, o de las cromátidas hermanas en la meiosis II.</p>
      <table class="data">
        <tr><th>falla en</th><th>gametos</th></tr>
        <tr><td>meiosis I</td><td>dos <i>n</i> + 1, dos <i>n</i> − 1</td></tr>
        <tr><td>meiosis II (una célula)</td><td>dos <i>n</i>, uno <i>n</i> + 1, uno <i>n</i> − 1</td></tr>
      </table>
      <p>Un gameto <i>n</i> + 1 fecundado por uno normal da una <b>trisomía</b> (2<i>n</i> + 1); un gameto <i>n</i> − 1 da una <b>monosomía</b> (2<i>n</i> − 1).</p>
      <table class="data">
        <tr><th>afección</th><th>cromosomas</th></tr>
        <tr><td>síndrome de Down, trisomía 21</td><td>${M.ND.human.trisomy21}</td></tr>
        <tr><td>síndrome de Turner, un solo X</td><td>${M.ND.human.turner}, X</td></tr>
        <tr><td>síndrome de Klinefelter</td><td>${M.ND.human.klinefelter}, XXY</td></tr>
      </table>
      <p>La mayoría de los demás cambios en el número de cromosomas son letales antes del nacimiento. El riesgo de trisomía 21 aumenta con la edad de la madre.</p>`,
    cam: { target: [ST.nd, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'ndChroms', look: {}, scene: 'nd',
    fig: "No disyunción en la meiosis I",
  },
  {
    kicker: '5.6', title: "Árboles genealógicos y trastornos humanos", sub: "cómo leer la herencia en una familia",
    body: `      <p class="lede">Un <b>pedigrí</b> representa un rasgo a lo largo de una familia: los cuadrados son hombres, los círculos mujeres y los símbolos rellenos indican afectados; una línea horizontal une a los padres y una vertical lleva a sus hijos.</p>
      <p><b>Cómo se resuelve.</b> II-2 está afectado, pero sus padres no. Por tanto, el rasgo es recesivo y él es <i>aa</i>. Cada padre le dio una <i>a</i> aunque mostraba <i>A</i>: ambos son <i>Aa</i>. Sus hijos no están afectados, pero recibieron una <i>a</i> de él: son <i>Aa</i>.</p>
      <p>Su hermana II-1, que no está afectada, es <i>AA</i> o <i>Aa</i>. De los hijos de <i>Aa</i> × <i>Aa</i> que no están afectados, 2 de cada 3 son <i>Aa</i>:</p>
      <div class="eq">${tex(String.raw`P(Aa \mid \text{unaffected}) = \frac{2/4}{3/4} = \frac{2}{3}`)}</div>
      <table class="data">
        <tr><th>patrón</th><th>señales</th><th>ejemplo</th></tr>
        <tr><td>autosómico recesivo</td><td>salta generaciones; hijos afectados de padres no afectados</td><td>fibrosis quística, anemia falciforme</td></tr>
        <tr><td>autosómico dominante</td><td>toda persona afectada tiene un progenitor afectado</td><td>enfermedad de Huntington</td></tr>
        <tr><td>recesivo ligado al X</td><td>sobre todo varones, a través de madres portadoras</td><td>hemofilia</td></tr>
        <tr><td>mitocondrial</td><td>de las madres a todos sus hijos</td><td>LHON</td></tr>
      </table>
      <p>Las pruebas y la asesoría genética plantean preguntas éticas, sociales y médicas: quién debe conocer un resultado y qué hacer con él.</p>`,
    cam: { target: [ST.ped - 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'pedAffected', look: {}, scene: 'ped',
    fig: "Un árbol genealógico autosómico recesivo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stage = s => M.stageOf(M.phase(s.c, M.MEIOSIS.run));
const filledOf = (s, tm, run, n) => { const u = M.phase(s.c, run), pu = M.resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };
export const PLATES = {
  cell: { text: "La célula y, después de cada división, sus células hijas. Una célula diploide da dos células tras la meiosis I y cuatro tras la meiosis II.", facts: s => { const k = stage(s); return [['stage', M.STAGES[k][2]], ['cells', `${M.COUNTS[k][0]}`], ["cromosomas por célula", `${M.COUNTS[k][1]}`]]; } },
  homologs: { text: "Dos pares homólogos, uno largo y uno corto. Cada cromosoma consta de dos cromátidas hermanas hasta que la meiosis II las separa.", facts: s => { const k = stage(s); return [["cromátidas por cromosoma", `${M.COUNTS[k][2]}`], ["ADN por célula", `${M.DNA[k]} × los de un gameto`], ["en humanos", `2n = ${H2}, n = ${HN}`]]; } },
  tetrad: { text: "Un par homólogo en la profase I: cuatro cromátidas, dos hermanas rojas y dos azules. Los genes A y B están en el homólogo rojo; a y b, en el azul.", facts: () => [['chromatids', '4'], ['homologues', '2']] },
  chiasma: { text: "El entrecruzamiento: una cromátida roja y una azul se rompen en el mismo punto y se unen entre sí, intercambiando todo lo que queda por debajo.", facts: () => M.CROSS_OUT.map(([g, k]) => [g, k]) },
  assortPairs: { text: "Dos pares homólogos en la metafase I. El lado hacia el que se orienta el cromosoma rojo de un par es aleatorio y no depende del otro par.", facts: s => [['now', M.orient(M.phase(s.c, M.ASSORT.run)) < 0.5 ? "A con B, a con b" : "A con b, a con B"], ['pairs', '2'], ['arrangements', '2']] },
  gameteTypes: { text: "Los cuatro tipos de gameto. Cada alineación da dos de ellos; a lo largo de muchas meiosis, los cuatro son igual de frecuentes.", facts: () => [['kinds', `2² = ${M.gameteKinds(2)}`], ["humano, n = 23", big(M.HUMAN_GAMETES)]] },
  monoGametes: { text: "Los gametos de una planta Rr: la mitad lleva R y la otra mitad r, porque los homólogos que los portan se separan en la meiosis I. Rojo: R; blanco: r.", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "Cada cuadro es una fecundación, todas igual de probables: un alelo del óvulo y uno del espermatozoide.", facts: s => [['filled', `${filledOf(s, M.MONO, M.MONO.run, 4)} de 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "Las semillas de la descendencia. RR y Rr son lisas; rr, rugosas.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["Mendel", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  diGametes: { text: "Los cuatro tipos de gameto de una planta RrYy, un cuarto de cada uno, porque los dos genes están en cromosomas distintos. Las bolas rojas son los alelos dominantes R y Y.", facts: () => M.DI_GAMETES.map(g => [g, '1/4']) },
  diCells: { text: "Dieciséis fecundaciones igual de probables, cada una con 1/4 × 1/4 = 1/16.", facts: s => [['filled', `${filledOf(s, M.DI, M.DI.run, 16)} de 16`]] },
  diSeeds: { text: "La descendencia. Forma: lisa o rugosa. Color: blanco para amarillo, gris para verde.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}/16`]) },
  diBars: { text: "Los cuatro fenotipos contados a partir del cuadro: 9 : 3 : 3 : 1.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}`]) },
  observed: { text: "Los conteos de Mendel de la F₂ de un cruce dihíbrido, contados conforme avanza la figura.", facts: () => CLS.map((c, k) => [c, `${M.OBS[k]}`]) },
  expected: { text: "Lo que predice 9 : 3 : 3 : 1 para el mismo número de semillas: el total por 9/16, 3/16, 3/16 y 1/16.", facts: () => CLS.map((c, k) => [c, `${M.EXP[k]}`]) },
  chiBar: { text: "χ² = Σ (o − e)²/e, comparada con el valor crítico para 3 grados de libertad con p = 0.05. Por debajo de la línea: no se rechaza la hipótesis nula.", facts: () => [['χ²', f(M.CHI2)], ["valor crítico", `${M.CRIT[3]}`], ['conclusion', "no se rechaza"]] },
  linkChroms: { text: "Una cromátida de cada homólogo: A y B en la roja, a y b en la azul. Un entrecruzamiento intercambia todo lo que está a su derecha.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["entrecruzamiento en", f(x, 1)], ["A en", `${M.LINK.A}`], ["B en", `${M.LINK.B}`], ['result', M.xoBetween(x) ? 'recombinant' : 'parental']]; } },
  crossPoint: { text: "Dónde cae el entrecruzamiento de esta meiosis. Solo un entrecruzamiento entre los dos genes los recombina, así que los genes más separados se recombinan con más frecuencia.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["entre A y B", M.xoBetween(x) ? 'yes' : 'no']]; } },
  testcross: { text: "Un cruce de prueba de la mosca AaBb con aabb. Las clases parentales superan por mucho a las recombinantes: los genes están ligados.", facts: () => [['recombinants', `${M.TC_REC} of ${M.TC_N}`], ['frequency', pct(M.RF)], ['distance', `${+(M.RF * 100).toFixed(1)} unidades de mapa`]] },
  sexGametes: { text: "Los óvulos de la madre llevan Xᴿ o Xʳ; los espermatozoides del padre llevan su Xᴿ o su Y.", facts: () => [['eggs', "Xᴿ, Xʳ"], ['sperm', "Xᴿ, Y"]] },
  sexCells: { text: "Cada fecundación. Un óvulo con el X del padre da una hija; con su Y, un hijo.", facts: s => [['filled', `${filledOf(s, M.SEX, M.SEX.run, 4)} de 4`]] },
  eyes: { text: "Los ojos de la descendencia: rojos o blancos. Todas las hijas tienen ojos rojos; la mitad de los hijos los tiene blancos.", facts: () => [['daughters', "todos rojos"], ['sons', "1/2 rojos, 1/2 blancos"]] },
  polyDots: { text: "Cada punto es uno de los 64 descendientes igual de probables, en la columna que corresponde a su número de alelos dominantes.", facts: s => { const u = M.phase(s.c, M.POLY.run); return [['fallen', `${M.polyFallen(M.resetting(u) ? 0 : u)} of ${M.POLY_N}`]]; } },
  polyExpected: { text: "Los conteos esperados: el número de maneras de obtener k alelos dominantes en 6 elecciones.", facts: () => M.POLY_COUNTS.map((n, k) => [`${k} capitals`, `${n}/64`]) },
  egg: { text: "El óvulo: su núcleo y todo el citoplasma con el que empieza el cigoto.", facts: () => [['gives', "núcleo, citoplasma, mitocondrias"]] },
  eggMito: { text: "Las mitocondrias del óvulo, cada una con su propio ADN. Son las únicas que conserva la descendencia.", facts: () => [["en la figura", `${M.MITO.egg}`]] },
  sperm: { text: "El espermatozoide. Su cabeza lleva el núcleo del padre al óvulo; la cola se queda fuera.", facts: () => [['gives', "un núcleo haploide"]] },
  spermMito: { text: "Las mitocondrias del espermatozoide, en su pieza media, que da energía a la cola. En el óvulo se destruyen.", facts: s => [['left', `${Math.round(100 * M.spermMitoLeft(M.phase(s.c, M.MITO.run)))}%`]] },
  tsdCurve: { text: "La fracción de huevos que eclosionan como hembras, según la temperatura de incubación, para una tortuga modelo con temperatura pivote de 29 °C.", facts: s => { const T = M.tsdT(s.c); return [['temperature', `${f(T, 1)} °C`], ['female', pct(M.female(T))]]; } },
  eggs: { text: "Una nidada incubada a la temperatura marcada: en rojo, las que eclosionan como hembras; en azul, como machos. Los mismos genes; la temperatura decide.", facts: s => { const T = M.tsdT(s.c), n = Math.round(M.TSD.clutch * M.female(T)); return [['female', `${n}`], ['male', `${M.TSD.clutch - n}`]]; } },
  ndCell: { text: "La célula en división y sus células hijas. Tras una no disyunción en la meiosis I, una célula hija tiene ambos homólogos y la otra ninguno.", facts: () => [['gametes', "n + 1, n + 1, n − 1, n − 1"]] },
  ndChroms: { text: "Un par homólogo que no se separa en la meiosis I: ambos van al mismo polo. Después, la meiosis II separa las hermanas como de costumbre.", facts: () => [["en humanos", "trisomía 21: 47 cromosomas"]] },
  pedUnaffected: { text: "Personas no afectadas: genotipo AA o Aa. De algunas se puede demostrar que son portadoras a partir de sus parientes.", facts: () => M.PEOPLE.filter(p => !p.aff).map(p => [p.id, p.g]) },
  pedAffected: { text: "II-2, afectado: aa, aunque sus dos padres no están afectados. Esa es la marca de un rasgo recesivo.", facts: () => [['genotype', 'aa']] },
  pedWork: { text: "El orden en que se deducen los genotipos: primero el hijo afectado, luego sus padres y después sus hijos.", facts: () => M.PEOPLE.map(p => [p.id, p.g]) },
};
