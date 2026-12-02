// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FIVE, H = M.HEIGHT, S1 = M.STUDENTS[M.ONE];
const nine = M.NINE, nineS = [...nine].sort((a, b) => a - b), nOut = M.NINE_OUT, top = nine[M.NINE_TOP];
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const busF = M.BUS5, carF = M.CAR5;
const below2 = M.MEAN - 2 * M.SD;
const within = k => M.TIMES.filter(v => Math.abs(v - M.MEAN) <= k * M.SD).length / M.N;
const PEAK = M.BINS.reduce((a, b) => b.n > a.n ? b : a);
const zEx = M.zOf(M.Z_EX.x), zB = M.zOf(M.CALC.below), zA = M.zOf(M.CALC.between[0]), zP = M.normInv(M.CALC.pct);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Exploración de datos de una variable", sub: "forma, centro y dispersión",
    body: `
      <p class="lede">La estadística es la ciencia de aprender a partir de datos, y los datos varían.</p>
      <p>${M.N} estudiantes de un grupo respondieron dos preguntas: ¿cómo llegas a la escuela y cuántos minutos tardas? En la figura, cada bola es un estudiante que cae sobre la recta numérica en su tiempo de traslado.</p>
      <p>No hay dos mañanas iguales. Los tiempos van de ${F.min} a ${F.max} minutos, y cerca de tres cuartos de ellos son de ${F.q3} o menos. Ese patrón, qué valores ocurren y con qué frecuencia, es la <b>distribución</b> de la variable.</p>
      <p>Debajo de los puntos, un <b>histograma</b> cuenta los mismos tiempos en intervalos de ${M.BIN.w} minutos, y debajo una <b>gráfica acumulada</b> los va sumando.</p>
      <p>Este capítulo nombra los tipos de variables, las representa en tablas y gráficas, describe una distribución por su <b>forma</b>, <b>centro</b> y <b>dispersión</b>, mide cada una con un número y termina con el modelo más útil de todos: la <b>distribución normal</b>.</p>
`,
    cam: { target: [ST.drop, 1.5, 0], az: 0, el: 4, dist: 37 }, lit: 'dots', look: {}, scene: 'drop',
    fig: "Cuarenta traslados",
  },
  {
    kicker: '1.1', title: "Introducción a la estadística", sub: "¿qué podemos aprender de los datos?",
    body: `
      <p class="lede">Los datos son información sobre <b>individuos</b>; una <b>variable</b> es una característica que cambia de un individuo a otro.</p>
      <p>Aquí los individuos son los ${M.N} estudiantes. La bola roja es el estudiante ${M.ONE + 1}: viaja en ${S1.mode}, ${S1.time} minutos. Un estudiante es una fila del conjunto de datos; cada variable es una columna.</p>
      ${tbl(['student', 'mode', "tiempo (min)"], M.STUDENTS.slice(0, 5).map((s, i) => [i + 1, s.mode, s.time]))}
      <p>Una <b>pregunta estadística</b> espera variabilidad en su respuesta. «¿Cuánto tarda el estudiante ${M.ONE + 1} en llegar a la escuela?» tiene una sola respuesta. «¿Cuánto tardan en llegar a la escuela los estudiantes de este grupo?» tiene ${M.N}, y pregunta por su distribución.</p>
      <p>La variación está en todas partes, así que un patrón en los datos puede ser real o producto del azar. La estadística distingue entre ambos. Las preguntas que plantea son siempre las mismas: a quién se midió, qué se midió, cómo, y qué se puede concluir y sobre quiénes.</p>
      <p>Estas ${M.N} respuestas describen a este grupo. Para sacar conclusiones sobre todos los estudiantes de la escuela haría falta una muestra aleatoria de ellos (capítulo 3).</p>
`,
    cam: { target: [ST.drop + 0.3, 1.8, 0], az: -4, el: 7, dist: 35 }, lit: 'student', look: {}, scene: 'drop',
    fig: "Un estudiante, una fila",
  },
  {
    kicker: '1.2', title: "El lenguaje de la variación", sub: "variables categóricas y cuantitativas",
    body: `
      <p class="lede">Una variable <b>categórica</b> asigna cada individuo a un grupo. Una variable <b>cuantitativa</b> asigna a cada individuo un número que se puede contar o medir.</p>
      <p>La forma en que un estudiante se traslada (a pie, en bici, en autobús, en auto) es categórica. El tiempo de traslado en minutos es cuantitativo: tiene sentido hacer aritmética con él y sus valores están en una escala numérica.</p>
      <p>En la figura, las mismas ${M.N} bolas pasan de una vista a otra. En la recta numérica cada una está en su tiempo; ordenadas por medio de transporte, forman cuatro grupos. Los individuos no cambian, solo la variable que observamos.</p>
      <p>Las variables cuantitativas son <b>discretas</b> (conteos que se pueden enumerar: el número de hermanos) o <b>continuas</b> (mediciones en un intervalo: un tiempo, una estatura).</p>
      <p><b>Ojo.</b> Los números no siempre son cuantitativos. Un código postal o el número de una camiseta identifica un grupo; su promedio no significa nada, así que es categórico. Una variable cuantitativa puede volverse categórica al agrupar: «más de 20 minutos, sí o no».</p>
`,
    cam: { target: [ST.cat - 4.6, 1.5, 0], az: 0, el: 5, dist: 52 }, lit: 'students', look: {}, scene: 'cat',
    fig: "Dos variables, una clase",
  },
  {
    kicker: '1.3', title: "Representación de una variable categórica con tablas", sub: "frecuencia y frecuencia relativa",
    body: `
      <p class="lede">Una <b>tabla de frecuencias</b> enumera cada categoría con su conteo. Una <b>tabla de frecuencias relativas</b> da cada conteo como proporción del total.</p>
      <div class="eq">${tex(String.raw`\text{relative frequency} = \frac{\text{frequency}}{\text{total}}`)}</div>
      ${tbl(['mode', 'frequency', "frecuencia relativa", 'percent'], [...M.MODES.map(m => [m, M.COUNT[m], M.REL[m].toFixed(3), pc(M.REL[m], 1)]), ['total', M.N, '1.000', '100.0%']])}
      <p>Las frecuencias relativas suman 1 (o 100%), salvo por el redondeo. Permiten comparar grupos de distintos tamaños: un grupo de 25 y una escuela de 2000 pueden tener ${pc(M.REL.bus)} de usuarios del autobús.</p>
      <p><b>En contexto.</b> ${M.COUNT.bus} de los ${M.N} estudiantes, una proporción de ${M.COUNT.bus}/${M.N} = ${M.REL.bus.toFixed(3)}, van en autobús: la forma más común en que este grupo llega a la escuela.</p>
      <p>La categoría más común es la <b>moda</b> de una variable categórica. Una tabla de dos variables categóricas a la vez, una tabla de doble entrada, aparece en el capítulo 2.</p>
`,
    cam: { target: [ST.cat + 5.4, 1.2, 0], az: 0, el: 4, dist: 34 }, lit: 'table', look: {}, scene: 'cat',
    fig: "Contar por categoría",
  },
  {
    kicker: '1.4', title: "Representación de una variable categórica con gráficas", sub: "gráficas de barras y gráficas circulares",
    body: `
      <p class="lede">Un <b>gráfico de barras</b> dibuja cada categoría como una barra cuya altura es su frecuencia o su frecuencia relativa. Un <b>gráfico circular</b> da a cada una un sector del círculo en proporción.</p>
      <p>Las barras de un gráfico de barras están separadas, porque entre las categorías no hay una escala, y su orden es una elección. Ordenarlas por altura facilita ver la mayor.</p>
      <p>El ángulo de un sector circular es su frecuencia relativa × 360°: el sector del autobús es ${M.REL.bus.toFixed(3)} × 360° = ${(M.REL.bus * 360).toFixed(0)}°. Un gráfico circular solo funciona cuando las categorías forman un todo y cada individuo está en exactamente una.</p>
      <p><b>Cómo describir una distribución categórica.</b> Nombra las categorías más y menos frecuentes, y compara con proporciones, en contexto: “${pc(M.REL.bus)} de los estudiantes viajan en autobús, más que en cualquier otro medio; ${pc(M.REL.walk, 1)} caminan.”</p>
      <p><b>Gráficos engañosos.</b> Un gráfico de barras cuyo eje vertical no empieza en cero exagera las diferencias. Las imágenes y los gráficos circulares en 3D, que cambian el área y la profundidad además de la altura, también lo hacen. Lee la escala antes que la forma.</p>`,
    cam: { target: [ST.cat + 18.6, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'pie', look: {}, scene: 'cat',
    fig: "Barras y sectores",
  },
  {
    kicker: '1.5', title: "Representación de una variable cuantitativa con gráficos", sub: "diagramas de puntos, diagramas de tallo y hojas, histogramas y gráficos acumulados",
    body: `
      <p class="lede">Un gráfico de una variable cuantitativa muestra su distribución en una recta numérica: dónde están los valores y cómo se agrupan y se dispersan.</p>
      <p>Un <b>diagrama de puntos</b> coloca un punto por individuo sobre su valor. Un <b>diagrama de tallo y hojas</b> divide cada valor en un tallo (aquí las decenas) y una hoja (las unidades):</p>
      <table class="data">${M.STEMS.map(s => `<tr><th>${s.stem}</th><td style="text-align:left">${s.leaves.join(' ') || '&nbsp;'}</td></tr>`).join('')}</table>
      <p>Clave: 1 | 4 significa 14 minutos. Ambos conservan todos los valores.</p>
      <p>Un <b>histograma</b> cuenta los valores en intervalos iguales, o clases, aquí de ${M.BIN.w} minutos de ancho; las barras se tocan, porque la escala es continua. Un tiempo de exactamente 15 va en la clase de 15 a 20. Un ancho de clase distinto puede cambiar la imagen, así que elige uno que muestre la forma sin ocultar detalles.</p>
      <p>Un <b>gráfico acumulado</b> marca, al final de cada clase, la proporción de valores por debajo. Sirve para leer percentiles: ${pc(M.pctAt(M.PCT.t))} del grupo tardó menos de ${M.PCT.t} minutos, y el gráfico cruza 0.5 en la mediana, alrededor de ${M.OGIVE_MED} minutos.</p>`,
    cam: { target: [ST.drop, -3.4, 0], az: 0, el: 4, dist: 50 }, lit: 'hist', look: {}, scene: 'drop',
    fig: "Cuatro formas de dibujarlo",
  },
  {
    kicker: '1.6', title: "Descripción de la distribución de una variable cuantitativa", sub: "forma, centro, dispersión y características inusuales",
    body: `
      <p class="lede">Describe una distribución por su <b>forma</b>, <b>centro</b>, <b>dispersión</b> y cualquier <b>característica inusual</b>, siempre en el contexto de los datos.</p>
      <p><b>Forma.</b> <b>Simétrica</b>: los dos lados son más o menos un reflejo uno del otro. <b>Sesgada a la derecha</b>: una cola larga hacia los valores mayores. <b>Sesgada a la izquierda</b>: una cola larga hacia los valores menores. El sesgo se nombra por su cola, no por su pico. Cuenta también los picos: <b>unimodal</b>, <b>bimodal</b> (dos grupos, a menudo dos poblaciones mezcladas) o <b>uniforme</b> (sin un pico claro).</p>
      <p><b>Características inusuales.</b> <b>Huecos</b> (tramos sin valores), <b>agrupamientos</b> y <b>valores atípicos</b>: valores lejos del resto.</p>
      <p><b>El grupo, descrito.</b> La distribución de los tiempos de traslado es unimodal y sesgada a la derecha, con su pico entre ${PEAK.a} y ${PEAK.b} minutos. La mediana es de unos ${F.med} minutos, y los tiempos van de ${F.min} a ${F.max} minutos. Hay un hueco de ${M.WHISK.hi} a ${F.max} minutos, y ${F.max} minutos es un posible valor atípico.</p>
      <p>Las palabras “alrededor de” y “más o menos” van aquí: la forma se juzga a simple vista. En 1.7 y 1.8 se ponen números al centro y a la dispersión, y se da una regla para los valores atípicos.</p>`,
    cam: { target: [ST.shapes - 0.2, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'right', look: {}, scene: 'shapes',
    fig: "Cuatro formas",
  },
  {
    kicker: '1.7', title: "Estadísticos de resumen: el centro", sub: "media, mediana y cuál es resistente",
    body: `
      <p class="lede">La <b>media</b> es la suma de los valores dividida entre cuántos son. La <b>mediana</b> es el valor central una vez ordenados.</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <p>Nueve del grupo, en orden: ${nineS.join(', ')}. La media es ${nineS.reduce((a, b) => a + b)}/${nine.length} = ${M.NINE_MEAN.toFixed(1)} minutos. La mediana es el 5.º de los 9 valores, ${M.NINE_MED} minutos. Con una cantidad par, la mediana es la media de los dos centrales.</p>
      <p><b>La media es el punto de equilibrio.</b> Pon los valores sobre una viga: se equilibra en <i>x̄</i> (rojo), donde las distancias a cada lado se cancelan. La mediana (azul) solo cuenta: la mitad de los valores a cada lado.</p>
      <p><b>Resistencia.</b> En la figura, el traslado de ${top} minutos se desplaza hasta ${top + M.SLIDE.by}. La media lo sigue, hasta ${M.mean(nOut).toFixed(1)} minutos; la mediana se queda en ${M.median(nOut)}. La mediana es <b>resistente</b> a los valores extremos; la media no.</p>
      <p>Así, en una distribución sesgada a la derecha la media es atraída hacia la cola, por encima de la mediana: para todo el grupo <i>x̄</i> = ${M.MEAN.toFixed(1)} y la mediana es ${F.med}. Si está sesgada a la izquierda, la media queda por debajo de la mediana. Para una distribución sesgada o con valores atípicos, informa la mediana.</p>`,
    cam: { target: [ST.centre + 0.2, 0.6, 0], az: 0, el: 6, dist: 35 }, lit: 'fulcrum', look: {}, scene: 'centre',
    fig: "El punto de equilibrio",
  },
  {
    kicker: '1.7', title: "Estadísticos de resumen: la dispersión", sub: "rango, RIC y desviación estándar",
    body: `
      <p class="lede">La <b>desviación estándar</b> mide la distancia típica de los valores a su media.</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}`)}</div>
      ${tbl(["<i>x</i>", "<i>x</i> − <i>x̄</i>", "(<i>x</i> − <i>x̄</i>)²"], nine.map((v, i) => [v, f(M.DEV[i], 2), (M.DEV[i] ** 2).toFixed(2)]))}
      <p>Las desviaciones (rojo) suman cero; sus cuadrados suman ${M.SS.toFixed(2)}. Divide entre <i>n</i> − 1 = ${nine.length - 1} para obtener la <b>varianza</b>, <i>s</i>² = ${(M.SS / (nine.length - 1)).toFixed(2)}, y saca la raíz cuadrada: <i>s</i> = ${M.NINE_SD.toFixed(2)} minutos.</p>
      <p><b>Interprétala en contexto:</b> estos nueve tiempos de traslado varían típicamente unos ${M.NINE_SD.toFixed(1)} minutos respecto de su media de ${M.NINE_MEAN.toFixed(1)} minutos. <i>s</i> es 0 solo cuando todos los valores son iguales, y, como la media, no es resistente.</p>
      <p>El <b>rango</b> es máx − mín. Los <b>cuartiles</b> Q<sub>1</sub> y Q<sub>3</sub> son las medianas de las mitades inferior y superior (sin incluir la propia mediana cuando <i>n</i> es impar); el <b>rango intercuartílico</b>, RIC = Q<sub>3</sub> − Q<sub>1</sub>, es la dispersión de la mitad central, y es resistente. El <b>percentil</b> <i>p</i> es el valor que deja <i>p</i>% de los datos por debajo.</p>
      <p>Para todo el grupo: rango ${M.RANGE}, RIC ${F.q3} − ${F.q1} = ${M.IQR}, <i>s</i> = ${M.SD.toFixed(1)} minutos.</p>`,
    cam: { target: [ST.spread + 0.6, 0.5, 0], az: 0, el: 4, dist: 39 }, lit: 'devs', look: {}, scene: 'spread',
    fig: "Desviaciones respecto a la media",
  },
  {
    kicker: '1.7', title: "Cambio de unidades", sub: "sumar o multiplicar cada valor",
    body: `
      <p class="lede">Sumar una constante a cada valor desplaza el centro y deja igual la dispersión. Multiplicar cada valor por una constante multiplica ambos.</p>
      <p>Diez temperaturas máximas diarias en °C, convertidas a °F con <i>F</i> = 1.8<i>C</i> + 32. La figura lo hace en dos pasos: cada valor × 1.8 (los puntos se separan), y luego + 32 (se mueven juntos).</p>
      ${tbl(['', 'mean', 'median', 'SD', 'IQR'], [['°C', M.C_MEAN.toFixed(1), M.median(M.CELS), M.C_SD.toFixed(2), M.C_IQR], ['°F', M.F_MEAN.toFixed(2), M.median(M.FAHR).toFixed(1), M.F_SD.toFixed(2), (1.8 * M.C_IQR).toFixed(1)]])}
      <div class="eq">${tex(String.raw`\begin{aligned}\bar{x}_F &= 1.8\,\bar{x}_C + 32 = 1.8(${M.C_MEAN.toFixed(1)}) + 32 = ${M.F_MEAN.toFixed(2)} \\ s_F &= 1.8\,s_C = 1.8(${M.C_SD.toFixed(3)}) = ${M.F_SD.toFixed(2)}\end{aligned}`)}</div>
      <p>Para <i>y</i> = <i>a</i> + <i>bx</i> (<i>b</i> > 0): las medidas de centro y de posición (media, mediana, cuartiles, percentiles) se vuelven <i>a</i> + <i>b</i> × el valor anterior. Las medidas de dispersión (rango, RIC, DE) se multiplican por <i>b</i> e ignoran <i>a</i>. La varianza se multiplica por <i>b</i>². La forma no cambia.</p>
      <p><b>El error común:</b> sumar 32 a la desviación estándar. Desplazar todos los valores los mueve juntos; las distancias entre ellos, y a su media, siguen igual.</p>`,
    cam: { target: [ST.units + 0.2, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'convert', look: {}, scene: 'units',
    fig: "°C a °F",
  },
  {
    kicker: '1.8', title: "Representaciones gráficas de estadísticos de resumen", sub: "el diagrama de caja y la regla de 1.5 × RIC",
    body: `
      <p class="lede">Un <b>diagrama de caja</b> dibuja el resumen de cinco números: una caja de Q<sub>1</sub> a Q<sub>3</sub>, una línea en la mediana y bigotes hasta los valores menor y mayor que no son atípicos.</p>
      ${tbl(['min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max'], [[F.min, F.q1, F.med, F.q3, F.max]])}
      <p><b>La regla de 1.5 × RIC.</b> Un valor es <b>atípico</b> si queda a más de 1.5 × RIC por debajo de Q<sub>1</sub> o por encima de Q<sub>3</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{IQR} &= ${F.q3} - ${F.q1} = ${M.IQR} \\ Q_1 - 1.5\,\text{IQR} &= ${F.q1} - ${1.5 * M.IQR} = ${f(M.FENCE.lo)} \\ Q_3 + 1.5\,\text{IQR} &= ${F.q3} + ${1.5 * M.IQR} = ${f(M.FENCE.hi)}\end{aligned}`)}</div>
      <p>Ningún tiempo está por debajo de ${f(M.FENCE.lo)}; ${M.OUTLIERS.join(', ')} está por encima de ${f(M.FENCE.hi)}, así que es atípico y se dibuja aparte. El bigote derecho llega hasta ${M.WHISK.hi}, el mayor tiempo que no lo es. Otra regla que algunos usan: a más de 2 desviaciones estándar de la media, aquí por encima de ${(M.MEAN + 2 * M.SD).toFixed(1)}.</p>
      <p>Un diagrama de caja muestra el sesgo: aquí el bigote derecho es más largo y la mediana queda más cerca de Q<sub>1</sub>, así que los tiempos están sesgados a la derecha. Oculta lo demás: el hueco, el número de picos y <i>n</i>. Cada cuarto de los datos, no cada cuarto de la longitud, contiene alrededor de un cuarto de los valores.</p>`,
    cam: { target: [ST.box + 0.2, 0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'boxplot', look: {}, scene: 'box',
    fig: "Cinco números y un límite",
  },
  {
    kicker: '1.9', title: "Comparación de distribuciones de una variable cuantitativa", sub: "forma, centro, dispersión y valores atípicos, lado a lado",
    body: `
      <p class="lede">Para comparar distribuciones, dibújalas en una misma escala y compara forma, centro, dispersión y características inusuales, en contexto y con palabras comparativas.</p>
      ${tbl(['', "<i>n</i>", 'min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max', 'IQR'], [['bus', M.BUS.length, busF.min, busF.q1, busF.med, busF.q3, busF.max, busF.q3 - busF.q1], ['car', M.CAR.length, carF.min, carF.q1, carF.med, carF.q3, carF.max, carF.q3 - carF.q1]])}
      <p><b>Forma.</b> Los traslados en autobús son más o menos simétricos. Los traslados en auto están sesgados a la derecha, con un valor atípico en ${M.CAR_OUT.join(', ')} minutos (por encima de Q<sub>3</sub> + 1.5 × RIC = ${M.CARF.hi}).</p>
      <p><b>Centro.</b> La mediana del traslado en autobús, ${busF.med} minutos, es ${busF.med - carF.med} minutos mayor que la mediana del traslado en auto, ${carF.med} minutos.</p>
      <p><b>Dispersión.</b> Los traslados en auto varían más: un RIC de ${carF.q3 - carF.q1} minutos frente a ${busF.q3 - busF.q1}, y un rango de ${carF.max - carF.min} frente a ${busF.max - busF.min}.</p>
      <p>Compara medianas y RIC cuando una distribución está sesgada o tiene valores atípicos. Una lista de números no es una comparación: di cuál es mayor. Gráficos para comparar: diagramas de puntos lado a lado, diagramas de caja paralelos, diagramas de tallo y hojas espalda con espalda e histogramas apilados en la misma escala.</p>`,
    cam: { target: [ST.compare + 0.2, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'medians', look: {}, scene: 'compare',
    fig: "Autobús contra coche",
  },
  {
    kicker: '1.10', title: "La distribución normal", sub: "la regla empírica y las puntuaciones z",
    body: `
      <p class="lede">Una <b>distribución normal</b> es simétrica, tiene un solo pico y forma de campana. Queda determinada por su media μ y su desviación estándar σ, que se escribe N(μ, σ).</p>
      <p>Las estaturas de las mujeres adultas son casi N(${H.mu}, ${H.sigma}) en cm. El histograma muestra ${H.n} de ellas, dibujado de modo que su área sea 1, con la curva normal encima. μ y σ describen un modelo o una población; <i>x̄</i> y <i>s</i> describen datos (aquí ${M.H_MEAN.toFixed(1)} y ${M.H_SD.toFixed(1)} cm).</p>
      <p><b>La regla empírica.</b> En cualquier distribución normal, alrededor del 68% de los valores está a 1σ de μ, el 95% a 2σ y el 99.7% a 3σ.</p>
      ${tbl(['within', "1 DE", "2 DE", "3 DE"], [["modelo normal", '68%', '95%', '99.7%'], [`las ${H.n} estaturas`, ...M.WITHIN.map(w => pc(w, 1))]])}
      <p><b>Puntuaciones z.</b> Una <b>puntuación estandarizada</b> indica a cuántas desviaciones estándar está un valor de la media y en qué dirección:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma} = \frac{${M.Z_EX.x} - ${H.mu}}{${H.sigma}} = ${zEx.toFixed(2)}`)}</div>
      <p>Una mujer de ${M.Z_EX.x} cm de estatura está ${zEx.toFixed(2)} desviaciones estándar por encima de la estatura media. Las puntuaciones z permiten comparar valores de escalas distintas; al estandarizar se obtiene una distribución con media 0 y DE 1, la <b>normal estándar</b>.</p>`,
    cam: { target: [ST.normal, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'band', look: {}, scene: 'normal',
    fig: '68, 95, 99.7',
  },
  {
    kicker: '1.10', title: "Cálculos con la normal", sub: "áreas, percentiles y el valor en un percentil",
    body: `
      <p class="lede">En un modelo normal, la proporción de valores en un intervalo es el área bajo la curva sobre ese intervalo.</p>
      <p><b>Por debajo de un valor.</b> ¿Qué proporción de las mujeres mide menos de ${M.CALC.below} cm?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{${M.CALC.below} - ${H.mu}}{${H.sigma}} = ${zB.toFixed(2)} \\ P(X < ${M.CALC.below}) &= P(Z < ${zB.toFixed(2)}) \\ &= ${M.P_BELOW.toFixed(3)}\end{aligned}`)}</div>
      <p>Alrededor de ${pc(M.P_BELOW, 1)} de las mujeres miden menos de ${M.CALC.below} cm: ${M.CALC.below} cm corresponde aproximadamente al percentil ${Math.round(100 * M.P_BELOW)}. Por encima es 1 − ${M.P_BELOW.toFixed(3)} = ${(1 - M.P_BELOW).toFixed(3)}.</p>
      <p><b>Entre dos valores.</b> P(${M.CALC.between[0]} < X < ${M.CALC.between[1]}) = P(${zA.toFixed(2)} < Z < ${zB.toFixed(2)}) = ${M.P_BETWEEN.toFixed(3)}.</p>
      <p><b>Un valor a partir de un percentil.</b> El percentil ${Math.round(M.CALC.pct * 100)} tiene un área de ${M.CALC.pct.toFixed(2)} a su izquierda, en <i>z</i> = ${zP.toFixed(3)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x &= \mu + z\sigma \\ &= ${H.mu} + ${zP.toFixed(3)}(${H.sigma}) = ${M.X_PCT.toFixed(1)}\ \text{cm}\end{aligned}`)}</div>
      <p>Muestra el procedimiento como lo pide el examen: nombra la distribución y sus parámetros, marca el límite y el área buscada (un bosquejo), da la puntuación z o el comando de la calculadora con sus datos rotulados (normalcdf: límite inferior ${M.CALC.between[0]}, límite superior ${M.CALC.between[1]}, μ = ${H.mu}, σ = ${H.sigma}) y responde en contexto.</p>`,
    cam: { target: [ST.ncalc, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'area', look: {}, scene: 'ncalc',
    fig: "El área es proporción",
  },
  {
    kicker: '1.10', title: "¿Es razonable un modelo normal?", sub: "comprobar la normalidad de los datos",
    body: `
      <p class="lede">Antes de usar un modelo normal con datos, verifica que los datos parezcan normales. Muchas distribuciones reales no lo son.</p>
      <p><b>Grafica los datos.</b> Un modelo normal requiere un diagrama de puntos o un histograma aproximadamente simétrico y con un solo pico, sin valores atípicos.</p>
      <p><b>Verifica la regla empírica.</b> Cuenta los valores que están a 1, 2 y 3 desviaciones estándar de la media. Las estaturas dan ${M.WITHIN.map(w => pc(w, 1)).join(', ')}, cercano a 68, 95, 99.7.</p>
      <p><b>Observa una gráfica de probabilidad normal.</b> Cada valor se grafica contra la puntuación z que tendría si los datos fueran exactamente normales. Los datos normales quedan cerca de una recta, como las estaturas. Los datos sesgados se curvan: los tiempos de traslado se curvan hacia arriba a la derecha, la larga cola derecha.</p>
      <p>La regla empírica por sí sola puede engañar. ${pc(within(1), 1)} de los tiempos de traslado están a una DE de la media, cerca del 68%. Pero <i>x̄</i> − 2<i>s</i> = ${M.MEAN.toFixed(1)} − 2(${M.SD.toFixed(1)}) = ${f(below2)} minutos, un tiempo imposible: un modelo normal pondría alrededor de ${pc(M.normCdf(-2), 1)} de los traslados por debajo de ese valor. Cuando la media está a menos de dos DE por encima de un piso de 0, sospecha un sesgo a la derecha.</p>`,
    cam: { target: [ST.check, 0.3, 0], az: 0, el: 4, dist: 37 }, lit: 'npTimes', look: {}, scene: 'check',
    fig: "¿Recta o curva?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const dropN = s => M.landed(M.dropT(M.clk(s, 'drop')));
const sh = k => M.SHAPES.find(x => x.key === k);
const shapeFacts = k => () => { const x = sh(k); return [['mean', x.mean.toFixed(1)], ['median', `${x.median}`], ['n', `${x.data.length}`]]; };
export const PLATES = {
  dots: { text: `Un diagrama de puntos: un punto por estudiante, apilados donde los valores se repiten. Se conserva cada valor, así que no se pierde nada; funciona mejor con conjuntos de datos pequeños.`,
    facts: s => [['landed', `${dropN(s)} of ${M.N}`], ['mean', `${M.MEAN.toFixed(1)} min`], ['median', `${F.med} min`]] },
  student: { text: `Un individuo: una fila del conjunto de datos. Las respuestas de este estudiante son un valor de cada variable.`, facts: () => [['student', `${M.ONE + 1}`], ['mode', S1.mode], ['time', `${S1.time} min`]] },
  hist: { text: `Un histograma: los tiempos contados en intervalos de ${M.BIN.w} minutos. La altura de la barra es la frecuencia; las barras se tocan porque el tiempo es continuo. Sesgado a la derecha, con un hueco y un traslado muy largo.`,
    facts: () => M.BINS.filter(b => b.n).map(b => [`${b.a}–${b.b} min`, `${b.n}`]) },
  ogive: { text: "La frecuencia relativa acumulada: en el extremo derecho de cada intervalo, la proporción de estudiantes por debajo de él. Donde cruza 0.5 está la mediana; cualquier altura es un percentil.",
    facts: () => [["mediana, leída en 0.5", `${M.OGIVE_MED} min`], [`menos de ${M.PCT.t} min`, pc(M.pctAt(M.PCT.t))]] },
  students: { text: "Los mismos 40 estudiantes, coloreados según cómo se trasladan. En la recta numérica muestran el tiempo (cuantitativa); ordenados en columnas muestran el medio (categórica).",
    facts: () => M.MODES.map(m => [m, `${M.COUNT[m]}`]) },
  table: { text: "Una tabla de frecuencias: la cantidad en cada categoría y esa cantidad como proporción de los 40.", facts: () => M.MODES.map(m => [m, `${M.COUNT[m]} · ${M.REL[m].toFixed(3)}`]) },
  barchart: { text: "Una gráfica de barras de frecuencias relativas. Las barras están separadas: entre las categorías no hay una escala.", facts: () => M.MODES.map(m => [m, M.REL[m].toFixed(3)]) },
  pie: { text: "Una gráfica circular: el ángulo de cada sector es su frecuencia relativa × 360°. Solo para partes de un mismo todo.", facts: () => M.MODES.map(m => [m, `${(M.REL[m] * 360).toFixed(0)}°`]) },
  sym: { text: "Aproximadamente simétrica: estaturas de mujeres. Las mitades izquierda y derecha son casi un reflejo una de otra, así que la media y la mediana son cercanas.", facts: shapeFacts('sym') },
  right: { text: "Sesgada a la derecha: los tiempos de traslado del grupo. La mayoría son cortos; una larga cola se extiende a la derecha, con un hueco y un valor atípico. La media se desplaza hacia la cola.", facts: shapeFacts('right') },
  left: { text: "Sesgada a la izquierda: calificaciones de un examen fácil. La mayoría son altas; una cola se extiende hacia las calificaciones bajas y la media queda por debajo de la mediana.", facts: shapeFacts('left') },
  bi: { text: "Bimodal: el tiempo entre erupciones de un géiser. Dos picos, a menudo señal de dos tipos de individuos mezclados (erupciones cortas y largas).", facts: shapeFacts('bi') },
  nine: { text: "Nueve tiempos de traslado sobre una barra. El rojo se desliza hacia fuera y de regreso; los demás permanecen en su lugar.", facts: s => { const x = M.nineAt(M.clk(s, 'centre')); return [["valor móvil", `${Math.round(x[M.NINE_TOP])} min`], ['sum', `${x.reduce((a, b) => a + b).toFixed(0)}`]]; } },
  fulcrum: { text: "La media es el punto donde la barra se equilibra. Un valor lejano la mueve mucho: la media no es resistente.", facts: s => [['x̄', `${M.mean(M.nineAt(M.clk(s, 'centre'))).toFixed(2)} min`]] },
  median: { text: "La mediana: el valor central de los nueve, en orden. Mover el valor mayor no la mueve: es resistente.", facts: () => [['median', `${M.NINE_MED} min`], ["valores por debajo / por encima", '4 / 4']] },
  values: { text: "Los nueve valores, uno por fila, y su media (la línea negra).", facts: () => [['x̄', `${M.NINE_MEAN.toFixed(2)} min`], ['n', `${nine.length}`]] },
  devs: { text: "Cada desviación x − x̄. Las negativas y las positivas se cancelan exactamente, por eso las desviaciones se elevan al cuadrado antes de promediarse (entre n − 1).",
    facts: () => [["suma de desviaciones", '0'], ["suma de cuadrados", M.SS.toFixed(2)], ['s', `${M.NINE_SD.toFixed(2)} min`]] },
  sdbar: { text: "Una desviación estándar a cada lado de la media: una distancia típica de un valor a la media.", facts: () => [["x̄ − s", `${(M.NINE_MEAN - M.NINE_SD).toFixed(1)}`], ["x̄ + s", `${(M.NINE_MEAN + M.NINE_SD).toFixed(1)}`]] },
  celsius: { text: "Diez temperaturas máximas diarias tal como se registraron, en °C.", facts: () => [['mean', `${M.C_MEAN.toFixed(1)} °C`], ['SD', `${M.C_SD.toFixed(2)} °C`]] },
  convert: { text: "Los mismos diez días camino a °F: primero cada valor × 1.8, luego + 32.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [["× ahora", U.k.toFixed(2)], ["+ ahora", U.a.toFixed(1)]]; } },
  meanSd: { text: "La media (línea) y una DE a cada lado (barra). Multiplicar estira ambas; sumar mueve la media y deja la DE igual.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [['mean', M.mean(U.vals).toFixed(2)], ['SD', M.sd(U.vals).toFixed(2)]]; } },
  dots5: { text: "Los tiempos de traslado del grupo, debajo de su diagrama de caja.", facts: () => [['n', `${M.N}`]] },
  outlier: { text: `${M.OUTLIERS.join(', ')} minutos: más de 1.5 × RIC por encima de Q3. Se grafica aparte y el bigote se detiene antes de llegar a él.`, facts: () => [["límite superior", `${M.FENCE.hi}`], ['value', `${M.OUTLIERS.join(', ')}`]] },
  boxplot: { text: "El resumen de cinco números dibujado: cada sección contiene a cerca de una cuarta parte de los estudiantes. Un bigote derecho más largo y una mediana cerca de Q1: sesgo a la derecha.", facts: () => [['min', `${F.min}`], ['Q1', `${F.q1}`], ['median', `${F.med}`], ['Q3', `${F.q3}`], ['max', `${F.max}`]] },
  fences: { text: "Las vallas, a 1.5 × RIC más allá de los cuartiles. Solo la superior está en la escala; la inferior queda por debajo de cero.", facts: () => [["límite inferior", f(M.FENCE.lo)], ["límite superior", f(M.FENCE.hi)]] },
  bus: { text: "Traslados de quienes van en autobús: aproximadamente simétricos, sin valores atípicos.", facts: () => [['median', `${busF.med}`], ['IQR', `${busF.q3 - busF.q1}`], ['mean', M.mean(M.BUS).toFixed(1)]] },
  car: { text: "Traslados de quienes van en auto: sesgados a la derecha, con un valor atípico.", facts: () => [['median', `${carF.med}`], ['IQR', `${carF.q3 - carF.q1}`], ['mean', M.mean(M.CAR).toFixed(1)]] },
  medians: { text: "Las dos medianas, en una misma escala: la comparación de los centros, en minutos.", facts: () => [['bus', `${busF.med}`], ['car', `${carF.med}`], ['difference', `${busF.med - carF.med}`]] },
  heights: { text: `Estaturas de ${H.n} mujeres, escaladas para que el área total de las barras sea 1 y quepan bajo una curva de densidad.`, facts: () => [['x̄', `${M.H_MEAN.toFixed(1)} cm`], ['s', `${M.H_SD.toFixed(1)} cm`]] },
  curve: { text: `La densidad normal N(${H.mu}, ${H.sigma}): simétrica respecto a μ, con puntos de inflexión en μ ± σ y área total 1.`, facts: () => [['μ', `${H.mu} cm`], ['σ', `${H.sigma} cm`]] },
  band: { text: "El área a menos de k desviaciones estándar de la media: la misma en toda distribución normal.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['area', M.RULE[k - 1].toFixed(4)], ["estaturas dentro de", pc(M.WITHIN[k - 1], 1)]]; } },
  curve2: { text: `El mismo modelo, N(${H.mu}, ${H.sigma}).`, facts: () => [['μ', `${H.mu}`], ['σ', `${H.sigma}`]] },
  area: { text: "El área a la izquierda de x: la proporción de mujeres más bajas que x y el percentil de x.", facts: s => { const x = M.calcX(M.clk(s, 'ncalc')); return [['x', `${x.toFixed(1)} cm`], ['z', f(M.zOf(x), 2)], ['area', M.normCdf(x, H.mu, H.sigma).toFixed(3)]]; } },
  npHeights: { text: "Estaturas contra sus puntuaciones z esperadas: cerca de una recta, así que un modelo normal es razonable.", facts: () => [["dentro de 1, 2, 3 DE", M.WITHIN.map(w => pc(w, 1)).join(', ')]] },
  npTimes: { text: "Tiempos de traslado contra sus puntuaciones z esperadas: los puntos se curvan hacia arriba a la derecha. Sesgo a la derecha; no es normal.", facts: () => [["x̄ − 2s", `${f(below2)} min`], ["tiempo más corto", `${F.min} min`]] },
};
