// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const K3 = M.kinds(3), K2 = M.kinds(2);
const phase = (s, run) => { const u = M.phase(s.c, run); return M.resetting(u) ? 0 : u; };

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Herencia mendeliana", sub: "segregación, distribución independiente y probabilidad",
    body: `
      <p class="lede">Los genes vienen en pares, y un progenitor transmite uno de cada par al azar. Casi todo en este capítulo se sigue de esa sola frase y de las reglas de la probabilidad.</p>
      <p>Gregor Mendel lo dedujo a partir de chícharos de jardín. Publicó sus resultados en 1866 y fueron ignorados hasta que tres botánicos, Hugo de Vries, Carl Correns y Erich von Tschermak, encontraron los mismos patrones en 1900.</p>
      <p>El capítulo empieza con un gen, luego dos y luego cualquier número, y muestra cómo predecir un cruce y cómo contrastar una predicción con los conteos. Después pasa a los genes cuyos alelos se mezclan, matan o se enmascaran entre sí, y a leer la herencia en un árbol genealógico.</p>`,
    cam: { target: [ST.mono, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '1.1', title: "La ley de la segregación", sub: "un alelo de cada progenitor",
    body: `
      <p class="lede">Mendel cruzó chícharos de línea pura de semilla lisa con otros de semilla rugosa. Todas las semillas F<sub>1</sub> fueron lisas. Cuando las plantas F<sub>1</sub> se autofecundaron, la F<sub>2</sub> fue de unas 3 lisas : 1 rugosa. Vio lo mismo en los siete rasgos que estudió:</p>
      <table class="data">
        <tr><th>rasgo</th><th>dominante</th><th>recesivo</th><th>proporción</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
        <tr><td>los siete</td><td>${big(M.MENDEL_D)}</td><td>${big(M.MENDEL_R)}</td><td>${f(M.MENDEL_D / M.MENDEL_R)} : 1</td></tr>
      </table>
      <p>Su explicación: cada planta lleva dos copias de un factor hereditario, hoy llamado <b>gen</b>, y las copias pueden diferir. Las versiones son los <b>alelos</b>: <i>R</i> (lisa) y <i>r</i> (rugosa). Los dos alelos de una planta <b>se segregan</b> en gametos distintos, de modo que una planta <i>Rr</i> produce gametos <i>R</i> y <i>r</i> en cantidades iguales. Los gametos se combinan al azar.</p>
      <p>El cuadro de la figura es un <b>cuadro de Punnett</b>: los óvulos a un lado, los espermatozoides arriba, y cada celda es una fecundación igualmente probable. Los genotipos salen 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>. Como <i>R</i> es <b>dominante</b>, <i>RR</i> y <i>Rr</i> se ven iguales, y los fenotipos son 3 : 1.</p>
      <p>Una semilla lisa puede ser <i>RR</i> o <i>Rr</i>. Un <b>cruce de prueba</b> con el recesivo <i>rr</i> permite distinguirlas: <i>RR</i> × <i>rr</i> da todas lisas, <i>Rr</i> × <i>rr</i> da 1 lisa : 1 rugosa.</p>
      <p>La base física es la meiosis: los dos alelos están en los dos miembros de un par de cromosomas homólogos, que van a gametos distintos en la meiosis I.</p>`,
    cam: { target: [ST.mono, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'monoCells', look: {}, scene: 'mono',
    fig: "Un cruce monohíbrido",
  },
  {
    kicker: '1.2', title: "Distribución independiente", sub: "el método de ramificación",
    body: `
      <p class="lede">Los genes en cromosomas distintos se distribuyen de forma independiente: el alelo de un gen que recibe un gameto no dice nada sobre el alelo del otro gen que recibe.</p>
      <p>Así, un cruce de dos genes son dos cruces de un gen a la vez, y las probabilidades se multiplican. En <i>Aa Bb</i> × <i>Aa Bb</i>, P(<i>A</i>_) = 3/4 y P(<i>B</i>_) = 3/4, de modo que</p>
      <div class="eq">${tex(String.raw`P(A\_\,B\_) = \tfrac34 \times \tfrac34 = \tfrac{9}{16}`)}</div>
      <p>y los cuatro fenotipos aparecen en la proporción 9 : 3 : 3 : 1. La figura lo dibuja como un <b>diagrama de ramificación</b>: una bifurcación por gen, cada rama ponderada por su probabilidad, y la probabilidad de una hoja es el producto a lo largo de su camino.</p>
      <p>El método escala donde los cuadros de Punnett no. Para tres genes, <i>Aa Bb Cc</i> × <i>Aa Bb Cc</i>:</p>
      <div class="eq">${tex(String.raw`P(A\_\,bb\,C\_) = \tfrac34\cdot\tfrac14\cdot\tfrac34 = \tfrac{9}{64}, \qquad P(aa\,bb\,cc) = \left(\tfrac14\right)^3 = \tfrac{1}{64}`)}</div>
      <table class="data">
        <tr><th>genes heterocigotos en ambos progenitores</th><th>2</th><th>3</th><th><i>n</i></th></tr>
        <tr><td>tipos de gameto</td><td>${K2.gametes}</td><td>${K3.gametes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>genotipos entre la descendencia</td><td>${K2.genotypes}</td><td>${K3.genotypes}</td><td>3<sup><i>n</i></sup></td></tr>
        <tr><td>fenotipos (dominancia completa)</td><td>${K2.phenotypes}</td><td>${K3.phenotypes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>celdas en el cuadro de Punnett</td><td>${K2.squares}</td><td>${K3.squares}</td><td>4<sup><i>n</i></sup></td></tr>
      </table>
      <p>Dos reglas hacen todo el trabajo. <b>Regla del producto</b>: para eventos independientes, P(A y B) = P(A) P(B). <b>Regla de la suma</b>: para eventos mutuamente excluyentes, P(A o B) = P(A) + P(B). La probabilidad de un heterocigoto en <i>Aa</i> × <i>Aa</i> es 1/4 + 1/4 = 1/2: <i>A</i> del óvulo y <i>a</i> del espermatozoide, o al revés.</p>`,
    cam: { target: [ST.branch, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'tree', look: {}, scene: 'branch',
    fig: "Las probabilidades se multiplican a lo largo de una rama",
  },
  {
    kicker: '1.3', title: "La binomial", sub: "cuántos hijos de una familia",
    body: `
      <p class="lede">Dos portadores de una condición recesiva tienen una probabilidad de 1/4 de que cada hijo resulte afectado, de manera independiente. ¿Cuál es la probabilidad de que exactamente dos de sus cuatro hijos lo estén?</p>
      <p>Un orden, por ejemplo afectado, afectado, sano, sano, tiene probabilidad (1/4)<sup>2</sup>(3/4)<sup>2</sup> = 9/256. Pero los dos hijos afectados podrían ser cualesquiera dos de los cuatro, y hay C(4, 2) = 6 órdenes así, todos mutuamente excluyentes:</p>
      <div class="eq">${tex(String.raw`P(2 \text{ of } 4) = \binom42\left(\tfrac14\right)^2\left(\tfrac34\right)^2 = 6\cdot\tfrac{9}{256} = \tfrac{54}{256} \approx ${f(M.BINOM_P[2], 3)}`)}</div>
      <p>En general, si cada uno de <i>n</i> ensayos independientes tiene éxito con probabilidad <i>p</i>,</p>
      <div class="eq">${tex(String.raw`P(k \text{ of } n) = \binom nk\, p^k (1-p)^{n-k}, \qquad \binom nk = \frac{n!}{k!\,(n-k)!}`)}</div>
      <table class="data">
        <tr><th>afectados de 4</th>${M.BINOM_P.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>probabilidad (/256)</th>${M.BINOM_P.map(p => `<td>${Math.round(p * 256)}</td>`).join('')}</tr>
      </table>
      <p>Las cinco probabilidades suman 1. La familia más probable tiene un hijo afectado, no el “esperado” 4 × 1/4 = 1: las proporciones describen números grandes, y una familia de cuatro es pequeña.</p>`,
    cam: { target: [ST.binom, -0.2, 0], az: 0, el: 3, dist: 24.5 }, lit: 'binomKey', look: {}, scene: 'binom',
    fig: "Familias de cuatro hijos, según el número de afectados",
  },
  {
    kicker: '1.4', title: "Probar una proporción", sub: "la prueba de bondad de ajuste de ji cuadrada",
    body: `
      <p class="lede">Los conteos nunca coinciden exactamente con una proporción. La <b>prueba de ji cuadrada</b> pregunta si la diferencia es lo bastante pequeña para deberse al azar.</p>
      <p>La F<sub>2</sub> dihíbrida de Mendel tuvo ${M.NTOT} semillas. La hipótesis nula es que los genes se distribuyen de forma independiente, así que las clases deberían estar en proporción 9 : 3 : 3 : 1, y el conteo esperado de una clase es ${M.NTOT} veces su fracción:</p>
      <table class="data">
        <tr><th>clase</th><th>observado <i>o</i></th><th>esperado <i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${M.CLASSES.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${M.EXP[i]}</td><td>${f((M.OBS[i] - M.EXP[i]) ** 2 / M.EXP[i], 3)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = ${f(M.CHI2, 3)}`)}</div>
      <p>Hay 4 clases, así que los <b>grados de libertad</b> = 4 − 1 = ${M.DF}. El valor crítico para df = 3 con <i>p</i> = 0.05 es ${M.CRIT[3]}. Aquí χ² está muy por debajo (<i>p</i> ≈ ${f(M.P_VALUE)}): no se rechaza la distribución independiente.</p>
      <p>Dos precauciones. La prueba usa <b>conteos</b>, nunca porcentajes, porque los mismos porcentajes con más semillas son una evidencia más fuerte. Y necesita que todos los conteos esperados sean al menos de 5, aproximadamente.</p>
      <p>Una χ² grande significa que los datos no se ajustan; no dice por qué. Los genes ligados (capítulo 2), un alelo letal o semillas que murieron de forma desigual pueden elevarla.</p>`,
    cam: { target: [ST.chi, -0.1, 0], az: 0, el: 3, dist: 27 }, lit: 'chiGauge', look: {}, scene: 'chi',
    fig: "Observado frente a esperado",
  },
  {
    kicker: '1.5', title: "La dominancia y sus excepciones", sub: "mezcla, ambos y muerte",
    body: `
      <p class="lede">La dominancia es una relación entre los efectos de dos alelos sobre un fenotipo, no una propiedad de un alelo. Los siete rasgos de Mendel mostraron dominancia completa por casualidad.</p>
      <p><b>Dominancia incompleta:</b> el heterocigoto es intermedio. Las bocas de dragón rojas (<i>C</i><sup>R</sup><i>C</i><sup>R</sup>) cruzadas con blancas (<i>C</i><sup>W</sup><i>C</i><sup>W</sup>) dan rosas, y rosa × rosa da 1 roja : 2 rosas : 1 blanca. La proporción fenotípica es la proporción genotípica, porque cada genotipo se ve distinto. Un alelo <i>C</i><sup>R</sup> produce la mitad de pigmento que dos.</p>
      <p><b>Codominancia:</b> el heterocigoto muestra ambos. En los grupos sanguíneos ABO, <i>I</i><sup>A</sup> e <i>I</i><sup>B</sup> ponen cada uno su propio azúcar en los glóbulos rojos, así que <i>I</i><sup>A</sup><i>I</i><sup>B</sup> es del tipo AB, y ambos son dominantes sobre <i>i</i>. Tres alelos dan ${M.genotypeCount(3)} genotipos pero ${M.ABO.phenotypes} fenotipos (A, B, AB, O). Con <i>n</i> alelos de un gen hay <i>n</i>(<i>n</i> + 1)/2 genotipos.</p>
      <p><b>Alelos letales:</b> en 1905, Lucien Cuénot encontró que los ratones amarillos cruzados entre sí daban crías amarillas y no amarillas en proporción 2 : 1, nunca 3 : 1, y que no existía una línea pura amarilla. El alelo amarillo <i>A</i><sup>Y</sup> (escrito <i>Y</i> en la figura) es dominante para el color del pelaje pero recesivo para la muerte: los embriones <i>YY</i> mueren, lo que elimina el 1/4 que habría sido <i>YY</i>.</p>
      <p>Cada uno de estos casos cambia una proporción, y cada uno sigue siendo mendeliano: los alelos se segregan como antes, solo cambian sus fenotipos.</p>`,
    cam: { target: [ST.dom, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'incomplete', look: {}, scene: 'dom',
    fig: "Bocas de dragón rosas y ratones que faltan",
  },
  {
    kicker: '1.6', title: "Epistasia", sub: "un gen enmascara a otro",
    body: `
      <p class="lede">Cuando dos genes actúan en una misma vía, uno puede ocultar el efecto del otro. Esto es la <b>epistasia</b>, y reúne los 16 cuadros de un cruce dihíbrido en menos clases.</p>
      <p>En la figura, los 16 cuadros de <i>Aa Bb</i> × <i>Aa Bb</i> siguen igual; solo cambia la regla que convierte un genotipo en un fenotipo.</p>
      <table class="data">
        <tr><th>interacción</th><th>ejemplo</th><th>proporción</th></tr>
        ${M.MODES.map((m, k) => `<tr><td>${m.name}</td><td>${m.ex}</td><td>${M.counts(k).join(' : ')}</td></tr>`).join('')}
      </table>
      <p><b>Epistasia recesiva:</b> en los labradores, <i>B</i> (negro) es dominante sobre <i>b</i> (chocolate), pero un perro <i>ee</i> no puede depositar pigmento oscuro en el pelo y es amarillo sea cual sea su gen <i>B</i>. Los 3 <i>B</i>_<i>ee</i> y el 1 <i>bbee</i> se juntan: 9 : 3 : 4.</p>
      <p><b>Epistasia recesiva duplicada:</b> dos genes producen cada uno una enzima de una misma vía hacia un pigmento morado. Que cualquiera de los dos sea homocigoto recesivo rompe la vía, así que solo <i>C</i>_<i>P</i>_ es morado: 9 : 7. Bateson y Punnett cruzaron dos chícharos de olor blancos y obtuvieron plantas F<sub>1</sub> moradas, porque cada progenitor estaba bloqueado en un paso distinto.</p>
      <p><b>Epistasia dominante:</b> en la calabacita, una <i>W</i> dominante produce fruto blanco sea cual sea el otro gen; en las plantas <i>ww</i>, <i>Y</i>_ es amarillo y <i>yy</i> verde: 12 : 3 : 1.</p>
      <p>Una proporción modificada es una pista sobre una vía: 9 : 7 indica dos pasos en una misma línea, y cualquiera de los dos puede fallar.</p>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 3, dist: 27.5 }, lit: 'epiGrid', look: {}, scene: 'epi',
    fig: "Dieciséis cuadros, cuatro proporciones",
  },
  {
    kicker: '1.7', title: "Pedigríes", sub: "la herencia leída en una familia",
    body: `
      <p class="lede">Los cruces en humanos no se pueden diseñar, así que los genetistas leen el <b>pedigrí</b> de una familia: cuadrados para los hombres, círculos para las mujeres, símbolos rellenos para las personas afectadas y generaciones en números romanos.</p>
      <table class="data">
        <tr><th>patrón</th><th>señales</th></tr>
        <tr><td>autosómico recesivo</td><td>hijos afectados de padres sanos; salta generaciones; ambos sexos por igual</td></tr>
        <tr><td>autosómico dominante</td><td>toda persona afectada tiene un progenitor afectado; cerca de la mitad de los hijos de un progenitor afectado están afectados</td></tr>
        <tr><td>recesivo ligado al X</td><td>sobre todo hombres, emparentados por madres sanas; nunca de padre a hijo</td></tr>
        <tr><td>dominante ligado al X</td><td>un padre afectado lo transmite a todas sus hijas y a ningún hijo</td></tr>
      </table>
      <p>En la figura, II-1 está afectado aunque sus padres no: el rasgo es recesivo y ambos padres son <i>Aa</i>. Su hermana II-2 no está afectada, así que no es <i>aa</i>. De los tres resultados restantes igualmente probables, <i>AA</i>, <i>Aa</i>, <i>aA</i>, dos la hacen portadora:</p>
      <div class="eq">${tex(String.raw`P(\text{II-2 is } Aa) = \frac{1/2}{3/4} = \frac23`)}</div>
      <p>Su pareja es un portador conocido. Para que su hijo esté afectado, ella debe ser portadora y ambos deben transmitir <i>a</i>:</p>
      <div class="eq">${tex(String.raw`P(\text{III-1 is } aa) = \tfrac23 \times 1 \times \tfrac14 = \tfrac16`)}</div>
      <p>Dos matices importan en las familias reales. La <b>penetrancia</b> es la fracción de las personas con un genotipo que muestran el fenotipo; un alelo dominante con 80% de penetrancia puede parecer saltarse una generación. La <b>expresividad</b> es qué tan intensamente se manifiesta en quienes lo muestran.</p>`,
    cam: { target: [ST.ped, 0, 0], az: 0, el: 3, dist: 20 }, lit: 'pedRisk', look: {}, scene: 'ped',
    fig: "Un árbol genealógico autosómico recesivo",
  },
];

export const PLATES = {
  monoGametes: { text: "Los gametos de una planta Rr, con los óvulos a un lado y los espermatozoides arriba: la mitad lleva R (rojo, dominante), la otra mitad r (blanco).", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "Cada celda es una fecundación, igualmente probable: un alelo del óvulo, uno del espermatozoide.", facts: s => [['filled', `${M.filled(M.phase(s.c, M.MONO.run), M.MONO, 4)} de 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "La descendencia: las semillas RR y Rr son lisas, las rr rugosas.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["Mendel", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  tree: { text: "Una bifurcación por gen. La bifurcación de A se divide en 3/4 A_ y 1/4 aa; cada una de sus ramas se divide luego igual para B, de forma independiente.", facts: () => [['P(A_)', '3/4'], ['P(B_)', '3/4'], ['independent', "genes en cromosomas distintos"]] },
  leaves: { text: "La probabilidad de cada hoja es el producto a lo largo de su camino, en dieciseisavos.", facts: () => M.LEAVES.map(([a, b, n]) => [`${a ? 'A_' : 'aa'} ${b ? 'B_' : 'bb'}`, `${n}/16`]) },
  binomBars: { text: "La probabilidad de que k de 4 hijos estén afectados cuando cada uno lo está con probabilidad 1/4.", facts: () => M.BINOM_P.map((p, k) => [`${k} affected`, `${Math.round(p * 256)}/256`]) },
  binomKey: { text: "Exactamente dos de cuatro: cada orden tiene probabilidad (1/4)²(3/4)² = 9/256, y los seis órdenes se suceden sobre la gráfica.", facts: () => [['orders', `C(4, 2) = ${M.comb(4, 2)}`], ['each', '9/256'], ['total', `54/256 = ${f(M.BINOM_P[2], 3)}`]] },
  observed: { text: "Los conteos de Mendel de las cuatro clases de semilla, contados a medida que corre la figura.", facts: () => M.CLASSES.map((c, i) => [c, `${M.OBS[i]}`]) },
  expected: { text: "Lo que predice 9 : 3 : 3 : 1 para el mismo número de semillas.", facts: () => M.CLASSES.map((c, i) => [c, `${M.EXP[i]}`]) },
  chiGauge: { text: "χ² crece con los conteos, dibujada a escala frente al valor crítico para df = 3 con p = 0.05.", facts: s => { const u = M.chiU(s.c) * M.loopScale(M.phase(s.c, M.CHI.run)); return [["χ² hasta ahora", f(u > 0.01 ? M.chi2(M.OBS.map(x => x * u), M.EXP.map(x => x * u)) : 0, 3)], ["χ² final", f(M.CHI2, 3)], ["valor crítico", `${M.CRIT[3]}`], ['p', `≈ ${f(M.P_VALUE)}`]]; } },
  incomplete: { text: "La F₂ de bocas de dragón rojas × blancas. Los heterocigotos rosas producen la mitad del pigmento; cada genotipo tiene su propio color.", facts: () => [['red', '1/4'], ['pink', '1/2'], ['white', '1/4']] },
  lethal: { text: "Ratones Yy × Yy. El cuarto YY muere como embrión, así que las crías que nacen son 2 amarillas : 1 no amarilla.", facts: s => [['YY', phase(s, M.DOM.run) > M.DOM.die[1] ? 'gone' : 'embryo'], ["amarillas nacidas", '2/3'], ["no amarillas nacidas", '1/3']] },
  epiGrid: { text: "Los 16 genotipos de un cruce dihíbrido. Nunca cambian; lo que cambia es la regla que los reúne en fenotipos.", facts: s => { const m = M.modeAt(s.c); return M.MODES[m].classes.map((c, k) => [c, `${M.counts(m)[k]}`]); } },
  epiBars: { text: "Cuántos de los 16 cuadros caen en cada fenotipo según la regla actual.", facts: s => [['rule', M.MODES[M.modeAt(s.c)].name], ['ratio', M.counts(M.modeAt(s.c)).join(' : ')]] },
  pedFamily: { text: "Dos padres sanos con un hijo afectado: ambos deben ser portadores, así que el rasgo es recesivo.", facts: () => [["I-1, I-2", "Aa"], ['II-1', 'aa'], ['II-2', "AA o Aa"]] },
  pedRisk: { text: "La probabilidad de que su hijo sea aa: II-2 debe ser portadora (2/3), y ambos padres deben transmitir a (1/4).", facts: () => [['P(II-2 is Aa)', '2/3'], ['P(aa | Aa × Aa)', '1/4'], ['risk', M.frac(1, 6)]] },
};
