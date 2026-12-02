// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), e1 = x => `${+x.toFixed(1)}`, pct = p => `${+(100 * p).toFixed(1)}%`;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(1).replace(/\.0$/, '');
const G = M.GOF, cats = G.cats, T = M.TAB;
const big = cats[M.BIG], bigT = `${T.rows[M.BIG_T[0]]}, ${T.cols[M.BIG_T[1]]}`;
const flatTC = M.TC.flat(), second = flatTC.indexOf([...flatTC].sort((a, b) => b - a)[1]), sec = [Math.floor(second / M.C), second % M.C];
const [w0, w1] = [0, 0];                                       // the worked cell of 8.4: first row, first column
const simP = M.SIM_BEYOND / M.SIM.n;
const CRITS = [1, 2, 3, 4, 5, 10].map(df => [df, M.chiStar(0.05, df), M.chiStar(0.01, df)]);
// a two-way table: observed with expected in brackets, and the margins
const twoWay = (withE = true) => `<table class="data">
  <tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}<th>total</th></tr>
  ${M.TO.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map((o, j) => `<td>${o}${withE ? ` (${M.TE[i][j].toFixed(1)})` : ''}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>total</th>${M.COLT.map(t => `<td>${t}</td>`).join('')}<td>${M.NT}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Pruebas ji cuadrada", sub: "conteos frente a lo esperado",
    body: `
      <p class="lede">Una prueba ji cuadrada pregunta si los conteos en las categorías están demasiado lejos de lo que predice una hipótesis como para atribuirlo al azar.</p>
      <p>Un fabricante de dulces dice que sus bolsas son ${cats.map((c, i) => `${pct(G.claim[i])} ${c}`).join(', ')}. Se cuenta una bolsa de ${G.n} (barras negras). Si la afirmación es cierta, la bolsa debería tener cerca de ${G.n} × ${G.claim[0]} = ${e1(M.EXP[0])} azules, y así con los demás (fantasmas azules).</p>
      <p>Ninguna bolsa coincide exactamente. Las varillas rojas son las diferencias, observado − esperado. Cada diferencia se eleva al cuadrado y se divide entre su conteo esperado, y las piezas se apilan en un solo número, el <b>estadístico ji cuadrada</b>, χ² = ${f2(M.CHI)}.</p>
      <p>Un χ² pequeño significa que los conteos están cerca de la afirmación; un χ² grande, que no. Este capítulo pregunta qué tan grande es demasiado grande: para una variable frente a una distribución declarada (<b>bondad de ajuste</b>) y para tablas de doble entrada (<b>homogeneidad</b> e <b>independencia</b>).</p>
`,
    cam: { target: [ST.gof - 0.8, 3.0, 0], az: 8, el: 6, dist: 44 }, lit: 'gaps', look: {}, scene: 'gof',
    fig: "Una bolsa de dulces frente a la afirmación",
  },
  {
    kicker: '8.1', title: "¿Son inesperados mis resultados?", sub: "lo que produciría solo el azar",
    body: `      <p class="lede">Las muestras aleatorias varían. Para juzgar un resultado, compáralo con los resultados que produce el azar por sí solo cuando la afirmación es verdadera.</p>
      <p>La figura llena ${M.SIM.n} bolsas de ${G.n} al azar, exactamente con la mezcla afirmada. Cada bolsa simulada (izquierda) se aleja un poco de los conteos esperados, y su χ² queda como un punto en el diagrama de puntos.</p>
      <p>Aun con la afirmación verdadera, χ² nunca es 0 y suele ser de unas pocas unidades. Estos ${M.SIM.n} valores tienen un promedio de ${f2(M.SIM_MEAN)}. Solo ${M.SIM_BEYOND} de los ${M.SIM.n} (en rojo) alcanzan el ${f2(M.CHI)} de la bolsa real: una proporción de ${f3(simP)}.</p>
      <p>Esa es la lógica de toda prueba: <b>si la afirmación fuera verdadera, ¿con qué frecuencia veríamos un resultado al menos así de extremo?</b> Si pocas veces, el resultado es evidencia <b>estadísticamente significativa</b> en contra de la afirmación. Si con frecuencia, los datos no dan motivo para dudar de ella, lo cual no prueba que sea verdadera.</p>
      <p>La curva gris es la distribución χ² hacia la cual se acumulan los puntos. Nos permite hallar la probabilidad sin simular (8.3).</p>`,
    cam: { target: [ST.sim - 1.8, 2.6, 0], az: 0, el: 4, dist: 54 }, lit: 'simDots', look: {}, scene: 'sim',
    fig: "χ² de bolsas extraídas bajo la afirmación",
  },
  {
    kicker: '8.2', title: "Planteamiento de una prueba de bondad de ajuste", sub: "hipótesis, conteos esperados, condiciones",
    body: `      <p class="lede">Una <b>prueba ji cuadrada de bondad de ajuste</b> contrasta si la distribución de una variable categórica coincide con una distribución afirmada.</p>
      <p>Las <b>hipótesis</b> se refieren a las proporciones de la población, nunca a los conteos de la muestra:</p>
      <p>H<sub>0</sub>: <i>p</i><sub>azul</sub> = ${G.claim[0]}, <i>p</i><sub>naranja</sub> = ${G.claim[1]}, … , <i>p</i><sub>café</sub> = ${G.claim[5]} (la distribución afirmada es correcta).<br>H<sub>a</sub>: al menos una de las proporciones difiere de la afirmación.</p>
      <p>H<sub>a</sub> no dice que “todas difieren” y no indica ninguna dirección.</p>
      <p>Los <b>conteos esperados</b> son <i>n</i> × <i>p</i><sub><i>i</i></sub>, calculados a partir de H<sub>0</sub>:</p>
      <table class="data"><tr><th>color</th>${cats.map(c => `<td>${c}</td>`).join('')}</tr><tr><th><i>p</i> afirmada</th>${G.claim.map(p => `<td>${p}</td>`).join('')}</tr><tr><th>esperado</th>${M.EXP.map(e => `<td>${e1(e)}</td>`).join('')}</tr></table>
      <p>Suman <i>n</i> = ${G.n} y no tienen que ser números enteros: no los redondees.</p>
      <p><b>Condiciones.</b> <b>Aleatoriedad:</b> una muestra aleatoria (o un experimento aleatorizado). <b>10%:</b> si el muestreo es sin reemplazo, <i>n</i> ≤ 10% de la población (${G.n} dulces es mucho menos que el 10% de todos los dulces del fabricante). <b>Conteos grandes:</b> todos los conteos <i>esperados</i> son al menos 5; aquí el menor es ${e1(Math.min(...M.EXP))}. Revisa los conteos esperados, no los observados.</p>`,
    cam: { target: [ST.gof - 3.4, 3.1, 0], az: 4, el: 4, dist: 34 }, lit: 'expected', look: {}, scene: 'gof',
    fig: "Lo que predice la afirmación",
  },
  {
    kicker: '8.3', title: "El estadístico ji cuadrada", sub: "diferencias al cuadrado, escaladas por lo esperado",
    body: `      <p class="lede">El estadístico χ² suma, sobre todas las categorías, la diferencia al cuadrado entre lo observado y lo esperado, dividida entre el conteo esperado.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(\text{observed} - \text{expected})^2}{\text{expected}}`)}</div>
      <table class="data"><tr><th>color</th><th>O</th><th>E</th><th>O − E</th><th>(O − E)²/E</th></tr>
        ${cats.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${e1(M.EXP[i])}</td><td>${sgn(M.OBS[i] - M.EXP[i])}</td><td>${f2(M.CON[i])}</td></tr>`).join('')}
        <tr><th>total</th><td>${G.n}</td><td>${G.n}</td><td>0</td><td>${f2(M.CHI)}</td></tr></table>
      <p>Las diferencias siempre suman 0, así que no se pueden sumar tal cual: al elevarlas al cuadrado, todas cuentan. Dividir entre E hace que una diferencia pese más cuando se esperaba poco: fallar por 10 de 20 esperados importa más que fallar por 10 de 200.</p>
      <p>Los <b>grados de libertad</b> son el número de categorías menos uno: df = ${M.K} − 1 = ${M.DF}. Una vez conocidos cinco conteos, el sexto queda fijado por el total.</p>
      <p>La <b>mayor contribución</b> indica dónde discrepan más los datos y la afirmación: ${big}, ${f2(M.CON[M.BIG])} de los ${f2(M.CHI)}, con ${M.OBS[M.BIG]} observados frente a ${e1(M.EXP[M.BIG])} esperados: menos dulces ${big} de lo afirmado.</p>`,
    cam: { target: [ST.gof + 0.6, 3.0, 0], az: -6, el: 4, dist: 38 }, lit: 'stack', look: {}, scene: 'gof',
    fig: "Las partes de χ²",
  },
  {
    kicker: '8.3', title: "El valor p y la conclusión", sub: "qué tan adentro de la cola",
    body: `      <p class="lede">El valor p es el área bajo la curva χ² con los df de la prueba, en el χ² observado y más allá: los valores grandes son la evidencia contra H<sub>0</sub>, por eso la prueba siempre mira la cola derecha.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF}} \ge ${f2(M.CHI)}) = ${f3(M.P)}`)}</div>
      <p>La simulación de 8.1 dio ${f3(simP)}, una respuesta cercana.</p>
      <p><b>Interpretación.</b> Suponiendo que la distribución afirmada por el fabricante es correcta, hay una probabilidad de ${f3(M.P)} de obtener un χ² de ${f2(M.CHI)} o mayor solo por azar en una muestra aleatoria de ${G.n} dulces.</p>
      <p><b>Conclusión.</b> Como <i>p</i> = ${f3(M.P)} &lt; α = ${G.alpha}, se rechaza H<sub>0</sub>. Hay evidencia convincente de que la distribución de colores de los dulces de este fabricante difiere de lo afirmado.</p>
      <p>Con una tabla en lugar de tecnología: el valor crítico para df = ${M.DF} y una cola de ${G.alpha} es χ²* = ${f2(M.CRIT)} (azul). ${f2(M.CHI)} &gt; ${f2(M.CRIT)}, así que <i>p</i> &lt; ${G.alpha}.</p>
      <p>Si <i>p</i> hubiera sido mayor que α, la conclusión sería “no hay evidencia convincente de que la distribución difiera”: nunca “la afirmación es correcta” ni “se acepta H<sub>0</sub>”. Además, una prueba χ² no puede decir en qué sentido se desvía la distribución; para eso, observa las mayores contribuciones.</p>`,
    cam: { target: [ST.curve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tail', look: {}, scene: 'curve',
    fig: "La cola más allá de χ²",
  },
  {
    kicker: '8.3', title: "Las distribuciones ji cuadrada", sub: "una familia, una para cada df",
    body: `      <p class="lede">Las distribuciones χ² son una familia de curvas de densidad, una para cada número de grados de libertad.</p>
      <p>Cada una toma solo valores de 0 o más, ya que χ² es una suma de cuadrados. Cada una tiene <b>sesgo a la derecha</b>. Su <b>media es df</b> y, para df ≥ 2, su pico está en df − 2.</p>
      <p>Al crecer df, la curva se mueve a la derecha, se ensancha y se vuelve menos sesgada (la curva roja recorre de df = ${M.FAM.lo} a ${M.FAM.hi}). Más categorías significan más términos en la suma, así que se espera un χ² mayor aunque H<sub>0</sub> sea verdadera.</p>
      <p>Por eso el mismo χ² puede ser una evidencia fuerte con un df y ninguna con otro. Los valores críticos superiores:</p>
      <table class="data"><tr><th>df</th>${CRITS.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>cola 0.05</th>${CRITS.map(([, a]) => `<td>${f2(a)}</td>`).join('')}</tr>
        <tr><th>cola 0.01</th>${CRITS.map(([, , b]) => `<td>${f2(b)}</td>`).join('')}</tr></table>
      <p>Una revisión rápida: un χ² cercano a su df es normal. El ${f2(M.CHI)} de los dulces es más del doble de su df de ${M.DF}.</p>
      <p>La distribución χ² es solo una aproximación a la verdadera distribución muestral del estadístico. Es buena cuando todos los conteos esperados son al menos 5: por eso importa la condición.</p>`,
    cam: { target: [ST.family, 2.7, 0], az: -3, el: 3, dist: 40 }, lit: 'famLive', look: {}, scene: 'family',
    fig: "Sesgada a la derecha, centrada en df",
  },
  {
    kicker: '8.4', title: "Conteos esperados en tablas de doble entrada", sub: "a partir de los márgenes",
    body: `      <p class="lede">En una tabla de doble entrada, cada conteo esperado es el total de la fila por el total de la columna, dividido entre el total de la tabla.</p>
      <div class="eq">${tex(String.raw`\text{expected count} = \frac{\text{row total} \times \text{column total}}{\text{table total}}`)}</div>
      <p>Una muestra aleatoria de ${M.NT} adultos, cada uno clasificado por grupo de edad y principal fuente de noticias. Conteos observados, con los esperados entre paréntesis:</p>
      ${twoWay()}
      <p><b>Por qué funciona.</b> En total, ${M.COLT[w1]} de ${M.NT} adultos (${pct(M.COLT[w1] / M.NT)}) se informan ${T.cols[w1]}. Si el grupo de edad no influyera, la misma proporción de los ${M.ROWT[w0]} adultos de ${T.rows[w0]} lo haría: ${M.ROWT[w0]} × ${M.COLT[w1]}/${M.NT} = ${M.TE[w0][w1].toFixed(2)}.</p>
      <p>Los conteos esperados tienen los mismos márgenes que los observados. La figura calcula una celda a la vez: la tapa roja es el conteo esperado y los mosaicos azules son los dos totales de los que proviene.</p>
      <p>Conserva los decimales. Los conteos esperados son promedios sobre muchas muestras, no conteos que se puedan observar.</p>`,
    cam: { target: [ST.table - 4.6, 0.3, 1.0], az: -8, el: 44, dist: 42 }, lit: 'tExp', look: {}, scene: 'table',
    fig: "Cada celda a partir de su fila y su columna",
  },
  {
    kicker: '8.5', title: "¿Homogeneidad o independencia?", sub: "el diseño decide",
    body: `      <p class="lede">La misma tabla de doble entrada puede provenir de dos diseños, y el diseño determina de qué prueba se trata.</p>
      <p><b>Homogeneidad</b> (izquierda): muestras aleatorias <i>separadas</i> de varias poblaciones (o grupos de un experimento), con una variable categórica registrada. Aquí, una muestra de cada grupo de edad, a cada persona se le pregunta su fuente de noticias. Los totales de las filas los fijó el diseño.</p>
      <p>H<sub>0</sub>: la distribución de la fuente de noticias es la misma en los tres grupos de edad. H<sub>a</sub>: la distribución de la fuente de noticias no es la misma en los tres.</p>
      <p><b>Independencia</b> (derecha): <i>una</i> muestra aleatoria de una población, con dos variables categóricas registradas para cada individuo. Solo se fijó el total de la tabla; cuántos caen en cada grupo de edad depende del azar.</p>
      <p>H<sub>0</sub>: no hay asociación entre el grupo de edad y la fuente de noticias entre los adultos (son independientes). H<sub>a</sub>: hay una asociación (no son independientes).</p>
      <table class="data"><tr><th></th><th>homogeneidad</th><th>independencia</th></tr>
        <tr><td>muestras</td><td>una por población o grupo</td><td>una</td></tr><tr><td>variables</td><td>una</td><td>dos</td></tr>
        <tr><td>pregunta</td><td>¿misma distribución en cada una?</td><td>¿hay asociación?</td></tr></table>
      <p>La aritmética es la misma: conteos esperados, χ², df y valor p. <b>Condiciones</b>, para ambas: muestras aleatorias (o asignación aleatoria); cada muestra de a lo sumo el 10% de su población; todos los conteos esperados de al menos 5.</p>`,
    cam: { target: [ST.designs - 2.0, 2.7, 0], az: 0, el: 4, dist: 44 }, lit: 'homog', look: {}, scene: 'designs',
    fig: "Tres muestras, o una",
  },
  {
    kicker: '8.6', title: "Cómo realizar una prueba para una tabla de doble entrada", sub: "χ² y df = (r − 1)(c − 1)",
    body: `      <p class="lede">Para una tabla de doble entrada, χ² suma (O − E)²/E en todas las celdas, y df = (filas − 1)(columnas − 1).</p>
      <p>La muestra de fuentes de noticias es una sola muestra con dos variables: una prueba de independencia, con α = ${T.alpha}.</p>
      <p>H<sub>0</sub>: el grupo de edad y la fuente principal de noticias son independientes entre los adultos. H<sub>a</sub>: están asociados.</p>
      <p><b>Condiciones.</b> Una muestra aleatoria; ${M.NT} es menos del 10% de todos los adultos; el menor conteo esperado es ${M.MIN_TE.toFixed(1)}, al menos 5.</p>
      <p>La contribución de cada celda (columnas rojas):</p>
      <table class="data"><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}</tr>
        ${M.TC.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map(c => `<td>${f2(c)}</td>`).join('')}</tr>`).join('')}</table>
      <div class="eq">${tex(String.raw`\chi^2 = ${f2(M.CHI_T)} \qquad \text{df} = (${M.R}-1)(${M.C}-1) = ${M.DF_T}`)}</div>
      <p>Por qué (<i>r</i> − 1)(<i>c</i> − 1): con los márgenes fijos, una vez llenada una esquina de 2 × 2 de la tabla, todas las demás celdas se obtienen a partir de los totales.</p>
      <p>Las mayores contribuciones: ${bigT} (${f2(M.TC[M.BIG_T[0]][M.BIG_T[1]])}: ${M.TO[M.BIG_T[0]][M.BIG_T[1]]} observados, ${M.TE[M.BIG_T[0]][M.BIG_T[1]].toFixed(1)} esperados) y ${T.rows[sec[0]]}, ${T.cols[sec[1]]} (${f2(M.TC[sec[0]][sec[1]])}: ${M.TO[sec[0]][sec[1]]} observados, ${M.TE[sec[0]][sec[1]].toFixed(1)} esperados). Los adultos más jóvenes se inclinan por lo digital y se alejan de lo impreso.</p>`,
    cam: { target: [ST.table + 6.8, 0.6, 1.0], az: -8, el: 38, dist: 38 }, lit: 'tContrib', look: {}, scene: 'table',
    fig: "Nueve contribuciones",
  },
  {
    kicker: '8.6', title: "La conclusión, en contexto", sub: "evidencia de una asociación, no de una causa",
    body: `      <p class="lede">El valor p es el área más allá de χ² bajo la curva con df = (<i>r</i> − 1)(<i>c</i> − 1), y la conclusión trata sobre las poblaciones, en contexto.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF_T}} \ge ${f2(M.CHI_T)}) = ${M.P_T.toFixed(4)}`)}</div>
      <p><b>Conclusión.</b> Como <i>p</i> = ${M.P_T.toFixed(4)} &lt; α = ${T.alpha}, se rechaza H<sub>0</sub>. Hay evidencia convincente de una asociación entre el grupo de edad y la fuente principal de noticias entre los adultos.</p>
      <p>Por el valor crítico: χ²* = ${f2(M.CRIT_T)} para df = ${M.DF_T}, y ${f2(M.CHI_T)} &gt; ${f2(M.CRIT_T)}.</p>
      <p><b>No es una causa.</b> Este es un estudio observacional: la prueba encuentra una asociación y no dice nada sobre que la edad cause la elección de la fuente de noticias. Solo un experimento aleatorizado, probado por homogeneidad entre sus grupos de tratamiento, puede mostrar causalidad.</p>
      <p>Si los mismos conteos vinieran de tres muestras independientes, la conclusión sería: evidencia convincente de que la distribución de la fuente de noticias difiere entre los tres grupos de edad.</p>
      <p><b>Errores comunes.</b> Escribir hipótesis sobre la muestra; usar porcentajes en lugar de conteos; revisar los conteos observados en vez de los esperados; df = <i>rc</i> − 1; concluir que H<sub>0</sub> es verdadera cuando <i>p</i> es grande.</p>`,
    cam: { target: [ST.tcurve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tTail', look: {}, scene: 'tcurve',
    fig: "df = 4, y la cola",
  },
  {
    kicker: '8.7', title: "Selección de un procedimiento", sub: "z para proporciones, o χ²",
    body: `      <p class="lede">Para datos categóricos, la elección depende de cuántas muestras hay, cuántas variables y cuántas categorías.</p>
      <table class="data"><tr><th>los datos</th><th>procedimiento</th></tr>
        <tr><td>una muestra, una variable de dos categorías, una afirmación sobre <i>p</i></td><td>prueba <i>z</i> de una muestra (o intervalo) para <i>p</i></td></tr>
        <tr><td>dos muestras o grupos, una variable de dos categorías</td><td><i>z</i> de dos muestras para <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>una muestra, una variable con varias categorías, frente a una afirmación</td><td>χ² de bondad de ajuste, df = <i>k</i> − 1</td></tr>
        <tr><td>varias muestras o grupos, una variable</td><td>χ² de homogeneidad, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr>
        <tr><td>una muestra, dos variables</td><td>χ² de independencia, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr></table>
      <p>Los procedimientos z estiman: dan un intervalo de confianza y permiten una H<sub>a</sub> unilateral (“mayor que”). Las pruebas χ² solo contrastan, y su H<sub>a</sub> no tiene dirección.</p>
      <p>Con dos grupos y dos categorías, la prueba <i>z</i> de dos muestras con H<sub>a</sub> bilateral y la prueba χ² de homogeneidad dan el mismo valor p (χ² = <i>z</i><sup>2</sup>).</p>
      <p>Lee primero el diseño: ¿cómo se tomó la muestra y qué se registró de cada individuo? La figura muestra la forma que cada diseño deja en los datos y elige un procedimiento para cada pregunta.</p>`,
    cam: { target: [ST.choose, 2.0, 0], az: 0, el: 4, dist: 46 }, lit: 'cHom', look: {}, scene: 'choose',
    fig: "¿Qué prueba?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gof = s => M.gofAt(M.clk(s, 'gof'));
const at = (i, j) => `${T.rows[i]}, ${T.cols[j]}`;
export const PLATES = {
  observed: { text: `La bolsa, contada dulce por dulce. Estos son los conteos observados: deben sumar ${G.n}.`,
    facts: s => { const g = gof(s); return [['counted', `${g.m} of ${G.n}`], ...cats.map((c, i) => [c, `${g.counts[i]}`])]; } },
  expected: { text: "Lo que predice la afirmación: n por cada proporción afirmada. Se calcula solo a partir de H₀, antes de abrir la bolsa.", facts: () => cats.map((c, i) => [c, `${G.n} × ${G.claim[i]} = ${e1(M.EXP[i])}`]) },
  gaps: { text: "Observado menos esperado para cada color. Unos son positivos y otros negativos, y juntos suman 0: por eso cada uno se eleva al cuadrado antes de sumarse.", facts: () => cats.map((c, i) => [c, sgn(M.OBS[i] - M.EXP[i])]) },
  stack: { text: `Las contribuciones (O − E)²/E, un bloque por color, apiladas: la altura de la pila es χ². La línea punteada es el valor crítico para df = ${M.DF} con α = ${G.alpha}.`,
    facts: () => [...cats.map((c, i) => [c, f2(M.CON[i])]), ['χ²', f2(M.CHI)], ['χ²*', f2(M.CRIT)]] },
  simSample: { text: `Una bolsa de ${G.n} tomada al azar de exactamente la mezcla afirmada (negro), frente a los conteos esperados (azul). Aun con H₀ verdadera, los conteos no coinciden.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')); return k ? [['bag', `${k}`], ['χ²', f2(M.SIM_CHI[k - 1])]] : [['bag', "ninguna aún"]]; } },
  simDots: { text: `Cada punto es la χ² de una bolsa simulada. Los puntos rojos son al menos tan grandes como la ${f2(M.CHI)} de la bolsa real: su proporción estima el valor p.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')), b = M.SIM_CHI.slice(0, k).filter(x => x >= M.CHI).length; return [['bags', `${k}`], ["χ² ≥ observada", `${b}`], ['proportion', k ? f3(b / k) : '–']]; } },
  simCurve: { text: `La densidad χ² con df = ${M.DF}, escalada a ${M.SIM.n} bolsas. Los puntos se acomodan bajo ella.`, facts: () => [["media de la curva", `${M.DF}`], ["media de los puntos", f2(M.SIM_MEAN)]] },
  simObs: { text: "La χ² de la bolsa real. La pregunta es con qué frecuencia el azar por sí solo llega tan lejos hacia la derecha.", facts: () => [['χ²', f2(M.CHI)], ["p simulado", f3(simP)]] },
  pdf: { text: `La distribución χ² con df = ${M.DF}: cómo variaría el estadístico de una bolsa a otra si la afirmación fuera verdadera.`, facts: () => [['df', `${M.DF}`], ['mean', `${M.DF}`]] },
  tail: { text: "El valor p: el área en la χ² observada y más allá. Solo cuenta la cola derecha: una χ² grande es evidencia contra H₀, una χ² pequeña no.", facts: () => [['χ²', f2(M.CHI)], ['p', f3(M.P)], ['α', `${G.alpha}`]] },
  stat: { text: "La χ² observada, de la bolsa.", facts: () => [['χ²', f2(M.CHI)]] },
  crit: { text: `El valor crítico: el 5% del área queda más allá de él. Una χ² que lo supere tiene p < ${G.alpha}.`, facts: () => [['χ²*', f2(M.CRIT)], ['df', `${M.DF}`]] },
  fam: { text: "Cuatro miembros de la familia χ². Cada una tiene sesgo a la derecha y nunca es negativa; un df mayor mueve la curva a la derecha y la hace más simétrica.", facts: () => M.FAM.dfs.map(d => [`df = ${d}`, `mean ${d}`]) },
  famLive: { text: "Una curva χ² y su media, que es igual a su df. La curva empieza en 0 y la cola la jala hacia la derecha.",
    facts: s => { const d = M.famDf(M.clk(s, 'family')); return [['df', `${d}`], ['mean', `${d}`], ['peak', `${M.mode(d)}`], ["χ²* (0.05)", f2(M.chiStar(0.05, d))]]; } },
  tObs: { text: `Los conteos observados, un bloque por celda. Una muestra aleatoria de ${M.NT} adultos.`, facts: () => M.TO.flatMap((r, i) => r.map((o, j) => [at(i, j), `${o}`])) },
  tExp: { text: "Los conteos esperados si las dos variables fueran independientes (fantasmas azules): total de fila × total de columna / total de la tabla. La tapa roja es la celda que se está calculando.",
    facts: s => { const [i, j] = M.cellAt(M.clk(s, 'table')); return [['cell', at(i, j)], ["total de la fila", `${M.ROWT[i]}`], ["total de la columna", `${M.COLT[j]}`], ['expected', `${M.ROWT[i]} × ${M.COLT[j]} / ${M.NT} = ${M.TE[i][j].toFixed(2)}`], ['observed', `${M.TO[i][j]}`]]; } },
  margins: { text: "Los totales de cada fila y columna. Los conteos esperados se construyen solo a partir de ellos.", facts: () => [...T.rows.map((r, i) => [r, `${M.ROWT[i]}`]), ...T.cols.map((c, j) => [c, `${M.COLT[j]}`]), ['table', `${M.NT}`]] },
  tContrib: { text: "El (O − E)²/E de cada celda. Las más altas muestran dónde se aleja más la tabla de la independencia.", facts: () => M.TC.flatMap((r, i) => r.map((c, j) => [at(i, j), f2(c)])) },
  tStack: { text: "Las nueve contribuciones apiladas: χ² de la tabla.", facts: () => [['χ²', f2(M.CHI_T)], ['df', `(${M.R} − 1)(${M.C} − 1) = ${M.DF_T}`]] },
  tPdf: { text: `La distribución χ² con df = ${M.DF_T}.`, facts: () => [['df', `${M.DF_T}`], ['mean', `${M.DF_T}`]] },
  tTail: { text: "El valor p de la tabla: el área más allá de su χ².", facts: () => [['χ²', f2(M.CHI_T)], ['p', M.P_T.toFixed(4)]] },
  tStat: { text: "La χ² de la tabla.", facts: () => [['χ²', f2(M.CHI_T)]] },
  tCrit: { text: `El valor crítico para df = ${M.DF_T} con α = ${T.alpha}.`, facts: () => [['χ²*', f2(M.CRIT_T)]] },
  homog: { text: "Tres poblaciones, una muestra aleatoria independiente de cada una, una variable registrada. Cuántos caen en cada fila está fijado de antemano. Prueba: ¿son iguales las distribuciones?", facts: () => [['samples', '3'], ['variables', "1 (fuente de noticias)"], ['test', "χ² de homogeneidad"]] },
  indep: { text: "Una población, una muestra aleatoria, dos variables registradas de cada persona. Solo el total está fijado. Prueba: ¿están asociadas las variables?", facts: () => [['samples', '1'], ['variables', "2 (edad, fuente de noticias)"], ['test', "χ² de independencia"]] },
  c1p: { text: "Una muestra, una variable con dos resultados, comparada con una p afirmada.", facts: () => [['procedure', "z de una muestra para p"]] },
  c2p: { text: "Dos muestras independientes (o dos grupos de tratamiento), una variable con dos resultados.", facts: () => [['procedure', "z de dos muestras para p₁ − p₂"]] },
  cGof: { text: "Una muestra, una variable con varias categorías, frente a una distribución afirmada.", facts: () => [['procedure', "χ² de bondad de ajuste"], ['df', "k − 1"]] },
  cHom: { text: "Varias muestras o grupos, una variable categórica: ¿coinciden las distribuciones?", facts: () => [['procedure', "χ² de homogeneidad"], ['df', "(r − 1)(c − 1)"]] },
  cInd: { text: "Una muestra, dos variables categóricas: ¿están asociadas?", facts: () => [['procedure', "χ² de independencia"], ['df', "(r − 1)(c − 1)"]] },
};
