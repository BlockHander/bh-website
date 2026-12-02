// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const R = Object.fromEntries(M.RACE.map(r => [r.k, r]));

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Ordenamiento", sub: "poner n elementos en orden",
    body: `
      <p class="lede"><b>Ordenar</b> pone una secuencia en orden. Es el problema más estudiado de la computación, porque muchas otras cosas se vuelven fáciles una vez que los datos están ordenados: la búsqueda binaria, encontrar duplicados, la mediana, mezclar dos listas.</p>
      <p>La figura es el corazón de <b>quicksort</b>: una <b>partición</b>. El último elemento, ${M.PART.at(-1)}, es el <b>pivote</b>. Una pasada con dos índices lleva cada elemento menor que él a la parte izquierda (azul) y luego deja caer el pivote entre las dos partes:</p>
      ${pre(M.PARTITION)}
      <p>${list(M.PART)} se convierte en ${list(M.PART_RUN.a)} tras ${M.PART_RUN.cmp} comparaciones. El pivote queda ahora en el índice ${M.PART_RUN.at}, su lugar definitivo, y ningún lado necesita volver a mirar al otro.</p>
      <p>Este capítulo ordena por comparaciones, con el ordenamiento por inserción (5.1), el ordenamiento por mezcla (5.2), quicksort (5.3–5.4) y heapsort (5.5); demuestra que ningún ordenamiento por comparaciones puede superar n log n (5.6); luego lo supera sin comparar (5.7) y los compara a todos (5.8).</p>`,
    cam: cam([ST.cover, -1.7, 0], 28), lit: 'cvArr', look: { p: 0 }, scene: 'cover',
    fig: "Una partición alrededor de un pivote",
  },
  {
    kicker: '5.1', title: "Ordenamiento por inserción", sub: "simple, estable y cuadrático",
    body: `
      <p class="lede">El <b>ordenamiento por inserción</b> hace crecer una parte ordenada a la izquierda. En cada paso toma el siguiente elemento, la <b>clave</b>, y desplaza a la derecha un lugar los elementos ordenados mayores hasta que se abre el lugar de la clave.</p>
      ${pre(M.INSERTION)}
      <p>Ordenar ${list(M.INS)} requiere ${M.INS_RUN.cmp} comparaciones y ${M.INS_RUN.shifts} desplazamientos. Cada desplazamiento corrige una <b>inversión</b>, un par que está fuera de orden, y esta lista tiene exactamente ${M.INS_INV}.</p>
      <p>Una lista en orden inverso tiene n(n − 1)/2 inversiones, así que el peor caso es <b>Θ(n²)</b>; una lista aleatoria tiene en promedio unas n²/4, que sigue siendo Θ(n²). Una lista ya ordenada no tiene ninguna: Θ(n). El ordenamiento por inserción es rápido con entradas pequeñas o casi ordenadas, por lo que los ordenamientos de las bibliotecas lo usan para tramos cortos.</p>
      <p>Ordena <b>en el lugar</b> (O(1) de memoria extra) y es <b>estable</b>: las llaves iguales conservan su orden original, porque una clave solo pasa por encima de las estrictamente mayores. La estabilidad importa al ordenar registros por un campo después de otro, por ejemplo por nombre y luego por calificación.</p>`,
    cam: cam([ST.insertion + 0.6, -0.6, 0], 22), lit: 'isArr', look: { p: 1 }, scene: 'insertion',
    fig: "Ordenamiento por inserción, clave por clave",
  },
  {
    kicker: '5.2', title: "Ordenamiento por mezcla", sub: "dividir, ordenar, mezclar",
    body: `
      <p class="lede">El <b>ordenamiento por mezcla</b> parte la lista por la mitad, ordena cada mitad de forma recursiva y <b>mezcla</b> las dos mitades ordenadas. Una lista de un elemento ya está ordenada.</p>
      ${pre(M.MERGE)}
      <p>Mezclar solo necesita los dos elementos del frente: toma el menor, avanza ese lado y repite. Mezclar ${list(M.ML)} con ${list(M.MR)} da ${list(M.MERGED.out)} en ${M.MERGED.cmp} comparaciones; nunca más de n − 1, pues cada comparación produce un elemento. Usar ≤ (tomar de la izquierda en un empate) hace que el ordenamiento por mezcla sea <b>estable</b>.</p>
      <p>El árbol de recursión (1.5) tiene log₂ n niveles que hacen n de trabajo cada uno: <b>Θ(n log n) en todos los casos</b>, mejor, peor y promedio. El precio es la memoria: mezclar en una lista nueva requiere <b>Θ(n)</b> de espacio extra.</p>
      <p>El ordenamiento por mezcla también es el ordenamiento natural para listas ligadas y para datos demasiado grandes para la memoria (<b>ordenamiento externo</b>): solo lee cada tramo de principio a fin. El sort de Python (Timsort) y el sort de Java para objetos son ordenamientos por mezcla que aprovechan los tramos que ya están en orden.</p>`,
    cam: cam([ST.merge - 0.6, -1.6, 0], 28), lit: 'mgOut', look: { p: 2 }, scene: 'merge',
    fig: "Mezcla de dos mitades ordenadas",
  },
  {
    kicker: '5.3', title: "Quicksort", sub: "particionar y luego recursión",
    body: `
      <p class="lede"><b>Quicksort</b> particiona alrededor de un pivote, lo que deja al pivote en su lugar definitivo, y luego ordena los dos lados de forma recursiva. No hace falta mezclar: cuando ambos lados están ordenados, el todo también lo está.</p>
      ${pre(M.QUICK)}
      <p>La figura ordena ${list(M.QS)}: cada partición (una a la vez, con su rango indicado) fija un pivote en azul, y los rangos de un solo elemento ya están terminados. El ordenamiento completo requiere ${M.QS_RUN.cmp} comparaciones.</p>
      <p>Cuando los pivotes dividen aproximadamente a la mitad, la recursión tiene log₂ n niveles de profundidad con unas n comparaciones por nivel: <b>Θ(n log n)</b>. Con entradas aleatorias ese es el caso esperado: unas 2n ln n ≈ 1.39 n log₂ n comparaciones.</p>
      <p>Quicksort ordena en el lugar (solo usa la pila de recursión, O(log n) cuando las divisiones están balanceadas), y su ciclo interno es un recorrido compacto, así que en la práctica suele ser el ordenamiento por comparaciones más rápido. <b>No es estable</b>: los intercambios llevan elementos por encima de otros iguales. El sort de Java para tipos primitivos es un quicksort (con dos pivotes).</p>`,
    cam: cam([ST.quick + 0.1, -0.6, 0], 26), lit: 'qsArr', look: { p: 3 }, scene: 'quick',
    fig: "Quicksort, partición por partición",
  },
  {
    kicker: '5.4', title: "El peor caso de quicksort", sub: "pivotes malos y pivotes aleatorios",
    body: `
      <p class="lede">Quicksort es tan bueno como sus pivotes. Si el pivote siempre es el elemento mayor (o el menor), un lado recibe n − 1 elementos y el otro ninguno.</p>
      <p>Tomar el último elemento como pivote hace justo eso con una <b>entrada ya ordenada</b>. Con ${list(M.SORTED)}, cada partición quita solo su pivote: ${M.WORST_N - 1} + ${M.WORST_N - 2} + … + 1 = ${M.WORST.cmp} comparaciones, n(n − 1)/2, frente a ${M.TYPICAL.cmp} para los ${list(M.QS)} desordenados. La recursión llega a n − 1 niveles de profundidad.</p>
      <p>Con n = ${M.BIG_N.toLocaleString('en-US')}: la entrada ordenada cuesta ${M.BIG_SORTED.cmp.toLocaleString('en-US')} comparaciones y una recursión de ${M.BIG_SORTED.depth} niveles (suficiente para alcanzar el límite de recursión predeterminado de Python, de 1,000), mientras que una entrada desordenada cuesta ${M.BIG_SHUF.cmp.toLocaleString('en-US')}.</p>
      <p>Las soluciones eligen el pivote de modo que ninguna entrada fija sea mala: un <b>pivote aleatorio</b> (Θ(n log n) esperado con <b>cualquier</b> entrada; para el peor caso hace falta mala suerte, no malos datos), o la <b>mediana de tres</b> (primero, medio, último). Hacer la recursión primero sobre el lado menor mantiene la pila en O(log n). <b>Introsort</b> (la implementación habitual del std::sort de C++) cambia a heapsort si la recursión se hace demasiado profunda, lo que garantiza O(n log n).</p>`,
    cam: cam([ST.worst - 1.0, 0, 0], 28), lit: 'wsArr', look: { p: 4 }, scene: 'worst',
    fig: "Quicksort con entrada ordenada",
  },
  {
    kicker: '5.5', title: "Heapsort", sub: "un montículo, vaciado desde la cima",
    body: `
      <p class="lede"><b>Heapsort</b> convierte el arreglo en un <b>montículo de máximos</b> (4.6) en el lugar y luego intercambia repetidamente el máximo de la raíz con el final del arreglo, reduce el montículo en uno y hunde la nueva raíz.</p>
      ${pre(M.HEAPSORT)}
      <p>La figura ordena ${list(M.HS)}. Construir el montículo es O(n) (4.7). Cada una de las n − 1 extracciones se hunde como máximo log₂ n niveles, así que heapsort es <b>Θ(n log n) en el peor caso</b>, ordena <b>en el lugar</b> con O(1) de memoria extra y no necesita recursión. Aquí hace ${M.HS_RUN.cmp} comparaciones.</p>
      <p>Tiene las garantías del ordenamiento por mezcla sin la memoria extra, y se usa donde esas garantías importan (el respaldo de introsort, los sistemas embebidos). En la práctica es más lento que quicksort, porque hundir salta entre partes distantes del arreglo, algo que las cachés manejan mal. No es estable.</p>`,
    cam: cam([ST.heapsort, -0.8, 0], 27), lit: 'hsArr', look: { p: 5 }, scene: 'heapsort',
    fig: "Heapsort: construir y luego extraer",
  },
  {
    kicker: '5.6', title: "La cota inferior", sub: "por qué los ordenamientos por comparaciones necesitan n log n",
    body: `
      <p class="lede">¿Puede algún ordenamiento que solo compara elementos superar n log n? No. Todo ordenamiento por comparaciones, con entradas de tamaño n, puede dibujarse como un <b>árbol de decisión</b>: cada nodo interno es una comparación, cada rama una respuesta, cada hoja un ordenamiento resultante.</p>
      <p>La figura es un árbol de decisión para tres elementos a, b, c. Para a = ${M.DT_IN.a}, b = ${M.DT_IN.b}, c = ${M.DT_IN.c}, las respuestas llevan a la hoja c &lt; a &lt; b tras ${M.DT.out.length} comparaciones. Ejecutar el ordenamiento con una entrada es seguir un camino de la raíz a una hoja, así que el número de comparaciones en el peor caso es la altura del árbol.</p>
      <p>Un ordenamiento correcto debe poder producir cada uno de los n! órdenes, así que su árbol tiene al menos n! hojas. Un árbol binario de altura h tiene como máximo 2<sup>h</sup> hojas, por lo tanto</p>
      <p class="eq">2<sup>h</sup> ≥ n!   por lo tanto   h ≥ log₂(n!) = Ω(n log n)</p>
      <p>ya que la mitad mayor de los factores de n! es de al menos n/2 cada uno, n! ≥ (n/2)<sup>n/2</sup>.</p>
      <table class="data"><tr><th>n</th><th>⌈log₂ n!⌉: comparaciones necesarias</th><th>n log₂ n</th></tr>${M.LB_N.map(n => `<tr><td>${n.toLocaleString('en-US')}</td><td>${Math.ceil(M.log2fact(n)).toLocaleString('en-US')}</td><td>${Math.round(n * Math.log2(n)).toLocaleString('en-US')}</td></tr>`).join('')}</table>
      <p>Así que el ordenamiento por mezcla y heapsort son <b>asintóticamente óptimos</b> entre los ordenamientos por comparaciones. La cota no dice nada de los ordenamientos que miran dentro de las llaves.</p>`,
    cam: cam([ST.bound + 0.4, -0.2, 0], 22), lit: 'dtTree', look: { p: 6 }, scene: 'bound',
    fig: "Un árbol de decisión para tres elementos",
  },
  {
    kicker: '5.7', title: "Ordenar sin comparar", sub: "ordenamiento por conteo y ordenamiento radix",
    body: `
      <p class="lede">Si las llaves son enteros pequeños, un ordenamiento puede usarlas como índices en lugar de compararlas, y superar n log n.</p>
      ${pre(M.COUNTING)}
      <p>El <b>ordenamiento por conteo</b> cuenta cuántas veces aparece cada valor 0 … k − 1 y luego los escribe en orden: <b>Θ(n + k)</b>. Es lineal cuando k es O(n), e inútil cuando k es enorme (los enteros de 32 bits necesitarían 2³² contadores). Una versión que coloca registros completos mediante totales acumulados es estable.</p>
      ${pre(M.RADIX_CODE)}
      <p>El <b>ordenamiento radix</b> ordena un dígito a la vez, <b>empezando por el menos significativo</b>, con un ordenamiento estable para cada dígito. La figura ordena ${list(M.RADIX)}: por unidades queda ${list(M.RADIX_RUN[0].a)}, por decenas ${list(M.RADIX_RUN[1].a)}, por centenas ${list(M.RADIX_RUN[2].a)}. Cada pasada conserva el orden de la anterior entre dígitos iguales, por eso las pasadas suman un ordenamiento completo.</p>
      <p>Con d dígitos en base b, el ordenamiento radix cuesta <b>Θ(d(n + b))</b>: lineal en n para llaves de longitud fija. Ordena enteros, cadenas de longitud fija y fechas; no puede ordenar con una comparación arbitraria.</p>`,
    cam: cam([ST.radix, -0.3, 0], 27), lit: 'rxBk', look: { p: 7 }, scene: 'radix',
    fig: "Ordenamiento radix, dígito por dígito",
  },
  {
    kicker: '5.8', title: "Cómo elegir un ordenamiento", sub: "cada algoritmo con la misma entrada",
    body: `
      <p class="lede">La figura ordena los mismos ${M.RACE_N} valores desordenados con cada algoritmo de este capítulo, contando comparaciones: ordenamiento por inserción ${R.ins.cmp}, por mezcla ${R.mrg.cmp}, quicksort ${R.qck.cmp}, heapsort ${R.hp.cmp}. Quicksort con los mismos valores ya ordenados: ${R.qsw.cmp}. Como referencia, n log₂ n = ${M.RACE_NLOGN} y la cota inferior ⌈log₂ ${M.RACE_N}!⌉ = ${M.RACE_LB}.</p>
      <table class="data"><tr><th>ordenamiento</th><th>mejor</th><th>promedio</th><th>peor</th><th>memoria extra</th><th>estable</th></tr>
        <tr><td>inserción</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>sí</td></tr>
        <tr><td>mezcla</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n)</td><td>sí</td></tr>
        <tr><td>quick</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>pila O(log n)</td><td>no</td></tr>
        <tr><td>heap</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>O(1)</td><td>no</td></tr>
        <tr><td>conteo / radix</td><td colspan="3">Θ(n + k) / Θ(d(n + b))</td><td>Θ(n + k)</td><td>sí</td></tr></table>
      <p>Las comparaciones no son todo el costo (los movimientos de quicksort son baratos y aprovechan bien la caché), pero la forma es la correcta: los ordenamientos cuadráticos pierden por mucho al crecer n. En la práctica, usa el ordenamiento incorporado del lenguaje; sabe qué garantías da (el sorted de Python es estable y O(n log n)), y recurre a un ordenamiento de tiempo lineal solo cuando las llaves sean enteros pequeños.</p>`,
    cam: cam([ST.race - 1.6, -0.8, 0], 29), lit: 'rcBars', look: { p: 8 }, scene: 'race',
    fig: "Comparaciones, todos los ordenamientos, una entrada",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvArr: { text: "Partición de Lomuto: i (azul) marca el final de la parte menor, j (rojo) recorre. Los elementos menores se intercambian hacia i.", facts: nowFacts('cover') },
  isArr: { text: "Ordenamiento por inserción: la clave (roja) se levanta, los elementos ordenados mayores se desplazan a la derecha y ella cae en el hueco.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts], ['inversions', M.INS_INV]] },
  mgIn: { text: "Dos mitades ordenadas. i y j apuntan a sus elementos del frente; solo esos dos se comparan.", facts: nowFacts('merge') },
  mgOut: { text: "La salida mezclada, construida de izquierda a derecha.", facts: () => [['result', list(M.MERGED.out)], ['comparisons', M.MERGED.cmp]] },
  qsArr: { text: "Quicksort: cada partición fija su pivote (azul) y divide el rango en dos.", facts: nowFacts('quick') },
  wsArr: { text: "Entrada ordenada con el último elemento como pivote: cada partición desprende un solo elemento.", facts: () => [["comparaciones, ordenada", M.WORST.cmp], ["comparaciones, desordenada", M.TYPICAL.cmp], ["n(n − 1)/2", M.worstCmp(M.WORST_N)]] },
  hsTree: { text: "La parte del arreglo que es montículo, dibujada como árbol. Su raíz es siempre el mayor elemento restante.", facts: nowFacts('heapsort') },
  hsArr: { text: "El arreglo mismo. La parte ordenada (azul) crece desde el extremo derecho.", facts: () => [['input', list(M.HS)], ['comparisons', M.HS_RUN.cmp]] },
  dtTree: { text: "Cada óvalo es una comparación; cada hoja, un orden. Una ejecución del ordenamiento es un camino; 3! = 6 hojas obligan a una altura ≥ 3.", facts: () => [['leaves', 6], ['height', 3], ["⌈log₂ 3!⌉", Math.ceil(M.log2fact(3))]] },
  rxArr: { text: "La lista, recolectada de las cubetas en orden después de cada pasada.", facts: nowFacts('radix') },
  rxBk: { text: "Diez cubetas, una por valor de dígito. Los elementos entran en orden, así que cada pasada es estable.", facts: () => M.RADIX_RUN.map((p, d) => [['ones', 'tens', 'hundreds'][d], p.a.join(' ')]) },
  rcBars: { text: `Comparaciones que hizo cada algoritmo al ordenar los mismos ${M.RACE_N} valores desordenados.`, facts: () => M.RACE.map(r => [r.name, r.cmp]) },
};
