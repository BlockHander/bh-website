// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every program comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const neg = v => `${v}`.replace('-', '−');
const list = a => `[${a.map(neg).join(', ')}]`;
const pc = v => `${Math.round(v * 100)}%`;
const supN = n => `2<sup>${n}</sup>`;
const B = M.B2D, D = M.D2B, R = M.RLE, L = M.LOSSY, C = M.CORR, Mt = M.META, Cl = M.CLEAN, Bi = M.BIAS, F = M.FILTER, Ch = M.CHART, [PA, PB] = M.PASSES;
const b2dTable = `<table class="data"><tr><th>posición</th>${M.PV(8).map((_, i) => `<td>${7 - i}</td>`).join('')}</tr>
  <tr><th>valor posicional</th>${M.PV(8).map((pv, i) => `<td>${supN(7 - i)} = ${pv}</td>`).join('')}</tr>
  <tr><th>bit</th>${[...B.bits].map(b => `<td>${b}</td>`).join('')}</tr></table>`;
const d2bTable = `<table class="data"><tr><th>valor posicional</th><th>restante</th><th>¿cabe?</th><th>bit</th><th>queda después</th></tr>
  ${D.steps.map(s => `<tr><td>${s.pv}</td><td>${s.rem}</td><td>${s.fits ? 'yes' : 'no'}</td><td>${+s.fits}</td><td>${s.after}</td></tr>`).join('')}</table>`;
const N26 = 26, CA = M.fromBin(M.CMP.a), CB = M.fromBin(M.CMP.b), cmpPos = 7 - M.CMP.at;
const half = Math.floor(Bi.max / 2);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Datos", sub: "bits, compresión e información",
    body: `
      <p class="lede">Todo lo que guarda una computadora, un número, un nombre, una foto, una canción, es en el fondo un patrón de bits.</p>
      <p>Un <b>bit</b> (abreviatura de <b>dígito binario</b>) es 0 o 1. Los dispositivos de cómputo representan los datos de forma <b>digital</b>: los componentes de más bajo nivel de cualquier valor son bits.</p>
      <p>La figura cuenta en binario. Cada cuadro es un bit, el lado de papel para el 0 y el lado rojo para el 1, bajo su valor posicional, ${M.PV(8).join(', ')}. Cada paso suma 1: el bit de más a la derecha cambia y, donde un 1 pasa a 0, el acarreo se propaga un lugar a la izquierda, como cuando ${M.toBin(7, 8)} (7) se convierte en ${M.toBin(8, 8)} (8).</p>
      <p>Los programas guardan valores de datos en <b>variables</b>, en <b>listas</b> de elementos o como <b>constantes</b> independientes, los pasan como entrada a los procedimientos y los reciben de vuelta como salida. Sea cual sea la forma, los valores se guardan como bits, y los programas los traducen a una forma que las personas pueden leer.</p>
      <p>Este capítulo es la Gran Idea 2 de AP Computer Science Principles, Datos, el 17–22% del examen de opción múltiple: números binarios (2.1), compresión de datos (2.2), extracción de información de los datos (2.3) y uso de programas con datos (2.4).</p>`,
    cam: { target: [ST.count, 0, 0], az: -10, el: 8, dist: 32 }, lit: 'tiles', look: {}, scene: 'count',
    fig: "Contar en binario",
  },
  {
    kicker: '2.1', title: "Un patrón, muchos significados", sub: "bits agrupados en abstracciones",
    body: `
      <p class="lede">Un <b>byte</b> son 8 bits. Por sí solo, un byte no significa nada: su significado depende de lo que el programa que lo lee entienda que es.</p>
      <p>La <b>abstracción</b> es el proceso de reducir la complejidad concentrándose en la idea principal. Al ocultar los detalles irrelevantes para la pregunta en cuestión y reunir los detalles relacionados y útiles, la abstracción te permite pensar en la idea en lugar de en los bits.</p>
      <p>Los bits se agrupan para representar abstracciones, entre ellas (pero no solo) <b>números</b>, <b>caracteres</b> y <b>color</b>. La figura lee un byte, <code>${M.BYTE.bits}</code>, de tres maneras:</p>
      <table class="data"><tr><th>leído como</th><th>significa</th></tr>
        <tr><td>un número binario</td><td>${M.BYTE.v}</td></tr>
        <tr><td>un carácter (código ASCII y Unicode ${M.BYTE.v})</td><td>la letra ${M.BYTE.char}</td></tr>
        <tr><td>el brillo de un píxel, de 0 (negro) a 255 (blanco)</td><td>un gris oscuro</td></tr></table>
      <p>Así, <b>la misma secuencia de bits puede representar distintos tipos de datos en distintos contextos</b>. Una imagen a color suele guardar tres de estos números por píxel, uno para el rojo, otro para el verde y otro para el azul: 3 bytes, 24 bits.</p>`,
    cam: { target: [ST.abstr, 0.2, 0], az: -8, el: 8, dist: 34 }, lit: 'byte', look: {}, scene: 'abstr',
    fig: "Un byte, tres lecturas",
  },
  {
    kicker: '2.1', title: "De binario a decimal", sub: "valores posicionales, numerados desde 0 a la derecha",
    body: `
      <p class="lede">Las bases numéricas, incluidas la binaria y la decimal, se usan para representar datos. El sistema <b>decimal</b> (base 10) usa solo los dígitos 0–9; el <b>binario</b> (base 2) usa solo 0 y 1.</p>
      <p>Igual que en decimal, la <b>posición</b> de un dígito determina su valor: el valor numérico es el dígito por el <b>valor posicional</b> de su posición. El valor posicional es la base elevada a la potencia de la posición, y las posiciones se numeran <b>desde 0 en el extremo derecho</b>, aumentando de 1 en 1 hacia la izquierda. En decimal, 305 = 3 × 10<sup>2</sup> + 0 × 10<sup>1</sup> + 5 × 10<sup>0</sup>.</p>
      <p>En binario cada lugar vale el doble que el de su derecha. Para <code>${B.bits}</code>:</p>
      ${b2dTable}
      <p>Suma los valores posicionales donde el bit es 1: ${B.terms.join(' + ')} = <b>${B.v}</b>. Un bit 0 no suma nada. La figura se lee de izquierda a derecha; cada 1 deja caer su valor posicional en la suma.</p>`,
    cam: { target: [ST.b2d, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'b2dsum', look: {}, scene: 'b2d',
    fig: `${B.bits} en decimal`,
  },
  {
    kicker: '2.1', title: "De decimal a binario", sub: "toma el mayor valor posicional que quepa",
    body: `
      <p class="lede">Para escribir un número entero positivo en binario, trabaja desde el mayor valor posicional hacia abajo: donde el valor posicional cabe en lo que queda, escribe 1 y réstalo; donde no cabe, escribe 0.</p>
      <p>Para ${D.v} con ocho bits:</p>
      ${d2bTable}
      <p>Así, ${D.v} = <code>${D.bits}</code>: ${D.steps.filter(s => s.fits).map(s => s.pv).join(' + ')} = ${D.v}. Los ceros a la izquierda no cambian nada, así que <code>${D.bits}</code> y <code>${D.bits.replace(/^0+/, '')}</code> son el mismo número.</p>
      <p>Un segundo método: divide entre 2 una y otra vez, y lee los residuos del último al primero. ${D.div.map(d => `${d.n} ÷ 2 = ${d.q} r ${d.r}`).join('; ')}. Leído hacia arriba: <code>${D.div.map(d => d.r).reverse().join('')}</code>.</p>
      <p>En la figura, la barra azul es lo que queda de ${D.v}; cada 1 desprende su valor posicional de la barra y vuelve rojo su cuadro.</p>`,
    cam: { target: [ST.d2b, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'd2brem', look: {}, scene: 'd2b',
    fig: `${D.v} en binario`,
  },
  {
    kicker: '2.1', title: "n bits, 2ⁿ valores", sub: "y comparación de números binarios",
    body: `
      <p class="lede">Un bit tiene 2 patrones. Cada bit extra duplica la cantidad: cada patrón anterior una vez con un 0 al frente y otra con un 1. Así, <b><i>n</i> bits tienen 2<sup><i>n</i></sup> patrones</b>.</p>
      <p>La figura los construye: ${[1, 2, 3, 4].map(n => n > 1 ? `${n} bits, ${M.VALUES(n)}` : `1 bit, ${M.VALUES(1)}`).join('; ')}. Un byte tiene 2<sup>8</sup> = ${M.VALUES(8)} patrones, los números enteros de 0 a ${M.VALUES(8) - 1}. El mayor número de <i>n</i> bits es todo 1: 2<sup><i>n</i></sup> − 1.</p>
      <p>¿Cuántos bits hacen falta para darle a cada una de ${N26} letras su propio patrón? 2<sup>${M.bitsFor(N26) - 1}</sup> = ${M.VALUES(M.bitsFor(N26) - 1)} es muy poco; 2<sup>${M.bitsFor(N26)}</sup> = ${M.VALUES(M.bitsFor(N26))} alcanza: <b>${M.bitsFor(N26)} bits</b>.</p>
      <p><b>Comparar y ordenar.</b> Da a ambos números la misma cantidad de bits (rellena con ceros a la izquierda) y revisa desde la izquierda. La primera posición donde difieren decide: el número que tiene el 1 ahí es el mayor, porque ese único valor posicional vale más que todos los lugares a su derecha juntos (2<sup><i>p</i></sup> &gt; 2<sup><i>p</i></sup> − 1).</p>
      <p><code>${M.CMP.a}</code> y <code>${M.CMP.b}</code> difieren por primera vez en la posición ${cmpPos}, el lugar de los ${2 ** cmpPos}, donde el primero tiene el 1: ${CA} &gt; ${CB}, sean cuales sean los bits que siguen.</p>`,
    cam: { target: [ST.double - 0.6, -0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'patterns', look: {}, scene: 'double',
    fig: "Cada bit duplica los patrones",
  },
  {
    kicker: '2.1', title: "Los límites de los bits fijos", sub: "desbordamiento y error de redondeo",
    body: `
      <p class="lede">En muchos lenguajes de programación, los enteros se representan con una cantidad fija de bits. Eso limita el rango de valores enteros y las operaciones que se hacen con ellos, y puede causar <b>desbordamiento</b> u otros errores.</p>
      <p>El contador de la figura (hipotético) tiene ${M.REG.bits} bits: guarda de 0 a ${M.REG.max}. Sumar 1 a ${M.REG.max} (<code>${M.toBin(M.REG.max, 4)}</code>) necesita un quinto bit; el acarreo no tiene a dónde ir y el contador muestra 0. Eso es un desbordamiento.</p>
      <p>Otros lenguajes ofrecen una abstracción en la que el tamaño de los enteros está limitado solo por el tamaño de la memoria de la computadora. <b>El lenguaje de la hoja de referencia del examen es uno de ellos</b>: sus enteros no se desbordan.</p>
      <p>Los números reales (con parte fraccionaria) también se guardan en una cantidad fija de bits, lo que limita su rango y las operaciones con ellos y puede causar <b>error de redondeo</b> y otros errores: <b>algunos números reales se guardan solo como aproximaciones</b>. Con ${M.FRAC.bits} bits de fracción (la figura, hipotética) solo existen múltiplos de 1/${2 ** M.FRAC.bits} = ${M.FRAC.q}; ${M.TENTH.x} se guarda como ${M.TENTH.st}, con una diferencia de ${M.TENTH.err.toFixed(3)}.</p>
      <p>Los lenguajes reales usan muchos más bits, así que el error es mucho menor pero no desaparece: en muchos de ellos <code>0.1 + 0.2</code> da como resultado <code>${M.POINT3}</code>. Los límites de rango específicos de los números reales están fuera del alcance del curso y del examen.</p>`,
    cam: { target: [ST.limits, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'reg', look: {}, scene: 'limits',
    fig: "Desbordamiento y error de redondeo",
  },
  {
    kicker: '2.1', title: "Datos analógicos, muestreados", sub: "una aproximación digital",
    body: `
      <p class="lede">Los <b>datos analógicos</b> tienen valores que cambian de forma continua en el tiempo, y no en intervalos discretos: el tono y el volumen de la música, los colores de una pintura, la posición de un velocista durante una carrera.</p>
      <p>Una computadora guarda bits, así que solo puede aproximar los datos analógicos. Usar datos digitales para aproximar datos analógicos del mundo real es un ejemplo de <b>abstracción</b>.</p>
      <p>Los datos analógicos se pueden aproximar bien de forma digital mediante el <b>muestreo</b>: medir los valores de la señal analógica a intervalos regulares, llamados <b>muestras</b>. Cada muestra se mide para determinar los bits exactos que se necesitan para guardarla.</p>
      <p>La figura muestrea dos veces la misma señal suave. Primero ${PA.n} muestras, cada una redondeada a uno de ${PA.levels} niveles (${PA.b} bits): ${PA.n} × ${PA.b} = ${PA.total} bits, una escalera burda. Luego ${PB.n} muestras con ${PB.levels} niveles (${PB.b} bits): ${PB.n} × ${PB.b} = ${PB.total} bits, y la escalera se ajusta más a la curva (su distancia promedio a la señal baja ${pc(1 - PB.err / PA.err)}).</p>
      <p>Más muestras y más bits por muestra dan una aproximación más cercana, y cuestan más bits para guardarla o enviarla. Ninguna cantidad finita de muestras la hace exacta.</p>`,
    cam: { target: [ST.sample, 0, 0], az: -8, el: 6, dist: 35 }, lit: 'samples', look: {}, scene: 'sample',
    fig: "Muestreo de una señal suave",
  },
  {
    kicker: '2.2', title: "Compresión sin pérdida", sub: "más pequeño, y de regreso exactamente",
    body: `
      <p class="lede">La <b>compresión de datos</b> puede reducir el tamaño (la cantidad de bits) de los datos transmitidos o guardados. Un algoritmo <b>sin pérdida</b> suele poder reducirlo garantizando la reconstrucción completa de los datos originales.</p>
      <p>La fila de la figura tiene ${R.before} píxeles, un byte cada uno: ${R.before} bytes (hipotético). La <b>codificación por longitud de repetición</b> guarda cada serie de un mismo color como una cuenta y un color: <code>${R.code}</code>, ${R.runs.length} series × 2 bytes = ${R.after} bytes.</p>
      <p>Al decodificar se escribe ${R.runs.map(r => `${r.n} ${M.COLOUR[r.c]}`).join(', ')}: exactamente la fila original, píxel por píxel. No se perdió nada, así que <b>menos bits no significa necesariamente menos información</b>.</p>
      <p>La reducción de tamaño depende tanto de <b>la cantidad de redundancia</b> de los datos originales como del <b>algoritmo de compresión</b> aplicado. Las series largas se comprimen bien. Una fila que alterna de color en cada píxel (<code>${R.alt.slice(0, 6)}…</code>) tiene ${R.alt.length} series de 1: codificada, ocupa ${R.altAfter} bytes, más de los ${R.alt.length} con que empezó.</p>`,
    cam: { target: [ST.rle, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'runs', look: {}, scene: 'rle',
    fig: "Codificación por longitud de repetición",
  },
  {
    kicker: '2.2', title: "Compresión con pérdida", sub: "aún más pequeño, pero solo una aproximación",
    body: `
      <p class="lede">Un algoritmo <b>con pérdida</b> puede reducir de forma significativa la cantidad de bits guardados o enviados, pero permite reconstruir solo una <b>aproximación</b> del original.</p>
      <p>Los ${L.v.length} píxeles de la figura (brillos hipotéticos, un byte cada uno) conservan solo el promedio de cada par: ${L.kept.length} bytes, la mitad del tamaño. Al decodificar, cada píxel recibe el promedio de su par: ${L.changed} de los ${L.v.length} regresan distintos, con una diferencia de hasta ${L.maxErr}. Los fantasmas grises son los originales, y nada de los ${L.kept.length} bytes puede recuperarlos: los pares ${L.v[0]}, ${L.v[1]} y ${L.kept[0]}, ${L.kept[0]} tienen ambos promedio ${L.kept[0]}.</p>
      <p>Los algoritmos con pérdida suelen reducir la cantidad de bits <b>más</b> que los que no tienen pérdida. Cuál elegir depende de la situación:</p>
      <table class="data"><tr><th>lo que más importa</th><th>lo que se suele elegir</th></tr>
        <tr><td>la calidad, o poder reconstruir el original exactamente (un archivo de programa, un documento de texto)</td><td>sin pérdida</td></tr>
        <tr><td>minimizar el tamaño de los datos o el tiempo de transmisión (video en streaming con una conexión lenta)</td><td>con pérdida</td></tr></table>`,
    cam: { target: [ST.lossy, 0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'approx', look: {}, scene: 'lossy',
    fig: "Promedio de pares de píxeles",
  },
  {
    kicker: '2.3', title: "Información a partir de los datos", sub: "patrones, y lo que no demuestran",
    body: `
      <p class="lede">La <b>información</b> es el conjunto de hechos y patrones extraídos de los datos. Los datos ofrecen oportunidades para identificar tendencias, establecer conexiones y abordar problemas.</p>
      <p>La figura grafica ${C.n} días hipotéticos en un pueblo de playa: helados vendidos contra casos de quemaduras de sol. Cuando uno sube, el otro también: una <b>correlación</b> fuerte (el coeficiente de correlación <i>r</i> = ${C.r.toFixed(2)}; 1 sería una recta perfecta).</p>
      <p>El helado no causa quemaduras de sol. Colorea los días según la temperatura y aparece la razón: los ${C.hotN} días calurosos (rojos, ${C.hot} °C o más) traen más helados y más sol. <b>Una correlación encontrada en los datos no indica necesariamente que exista una relación causal</b>; se necesita más investigación para entender la naturaleza exacta de la relación.</p>
      <p>Aquí los registros de ventas por sí solos no podían mostrarlo. A menudo una sola fuente no contiene los datos necesarios para sacar una conclusión, y hay que <b>combinar</b> datos de varias fuentes (ventas, visitas a la clínica, registros del clima).</p>`,
    cam: { target: [ST.corr, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'points', look: {}, scene: 'corr',
    fig: "Correlacionados, no causales",
  },
  {
    kicker: '2.3', title: "Metadatos", sub: "datos sobre los datos",
    body: `
      <p class="lede">Los <b>metadatos</b> son datos sobre los datos. La foto son los datos; sus metadatos pueden incluir la fecha en que se creó, el tamaño del archivo, sus dimensiones y sus etiquetas.</p>
      <p><b>Los cambios y eliminaciones hechos a los metadatos no cambian los datos primarios.</b> En la figura se elimina la etiqueta “atardecer”; ninguno de los ${Mt.w * Mt.h} píxeles cambia.</p>
      <p>Los metadatos se usan para <b>encontrar, organizar y administrar</b> la información: una biblioteca de fotos puede listar todas las fotos con fecha ${Mt.date}, o todas las etiquetadas “playa”, sin mirar un solo píxel. Los metadatos aumentan el uso eficaz de los datos al aportar información adicional, y permiten estructurar y organizar los datos.</p>
      <p>En el examen, un escenario da los datos y metadatos recopilados y pregunta qué se puede averiguar. Pregúntate qué registra cada campo. Una biblioteca con solo fechas y etiquetas puede responder “¿cuántas fotos se tomaron en junio?” pero no “¿dónde se tomó esta foto?”: ningún campo registra un lugar.</p>`,
    cam: { target: [ST.meta, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'tag', look: {}, scene: 'meta',
    fig: "Una foto y sus metadatos",
  },
  {
    kicker: '2.3', title: "Limpieza de datos", sub: "uniformes, sin cambiar el significado",
    body: `
      <p class="lede">Los conjuntos de datos plantean retos sin importar su tamaño: la necesidad de <b>limpiar</b> los datos, los datos <b>incompletos</b>, los datos <b>no válidos</b> y la necesidad de <b>combinar</b> fuentes de datos. La capacidad de procesar datos depende de las capacidades de los usuarios y de sus herramientas.</p>
      <p>Según cómo se hayan recopilado, los datos pueden no ser uniformes. Cuando los usuarios escriben en un campo abierto, la forma de abreviar, escribir o poner mayúsculas varía de un usuario a otro. El formulario de registro de la figura (hipotético) tiene ${Cl.before} escrituras distintas de ${Cl.after} ciudades.</p>
      <p>La <b>limpieza</b> hace uniformes los datos sin cambiar su significado, reemplazando todas las abreviaturas, escrituras y usos de mayúsculas equivalentes por la misma palabra: se reescriben ${Cl.changed} entradas, y ${Cl.before} escrituras se vuelven ${Cl.after}. Ahora un programa que cuente registros por ciudad cuenta correctamente.</p>
      <p>La limpieza no puede inventar lo que falta. Una fila no tiene edad (incompleta) y otra indica ${Cl.rows.find(r => Cl.flag(r) === 'invalid')[1]} (no válida); se marcan, para revisarlas o dejarlas fuera del análisis, no para adivinarlas.</p>`,
    cam: { target: [ST.clean, -0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'table', look: {}, scene: 'clean',
    fig: "Limpieza de un formulario de campo abierto",
  },
  {
    kicker: '2.3', title: "Sesgo y escala", sub: "más datos no son mejores datos",
    body: `
      <p class="lede">Los problemas de <b>sesgo</b> suelen originarse por el tipo o la fuente de los datos que se recopilan. <b>El sesgo no se elimina simplemente recopilando más datos.</b></p>
      <p>La encuesta de la figura (hipotética) solo llega al lado izquierdo de la población, digamos a los lectores de un sitio web. En toda la población ${pc(Bi.pop)} tienen la opinión roja. Después de ${half} respuestas la encuesta dice ${pc(M.biasShare(half))}; después de ${Bi.max}, ${pc(M.biasShare(Bi.max))}. El doble de respuestas, la misma imagen equivocada, porque todas las respuestas vienen de la misma fuente no representativa.</p>
      <p>El tamaño sí importa: el tamaño de un conjunto de datos afecta la cantidad de información que se puede extraer de él. Pero <b>los conjuntos de datos grandes son difíciles de procesar con una sola computadora</b> y pueden requerir <b>sistemas paralelos</b>, muchos procesadores trabajando a la vez en partes de los datos.</p>
      <p>La <b>escalabilidad</b> de los sistemas es una consideración importante al trabajar con conjuntos de datos, ya que la capacidad de cómputo de un sistema afecta cómo se pueden procesar y almacenar los conjuntos de datos.</p>`,
    cam: { target: [ST.bias, -0.2, 0], az: -8, el: 8, dist: 32 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "Una encuesta que solo llega a algunos",
  },
  {
    kicker: '2.4', title: "Filtrado y transformación", sub: "programas que procesan listas",
    body: `
      <p class="lede">Los programas se pueden usar para procesar datos y obtener información. Las <b>herramientas de búsqueda</b> son útiles para encontrar información de forma eficiente, y los <b>sistemas de filtrado de datos</b> son herramientas importantes para encontrar información y reconocer patrones en los datos.</p>
      <p>El <b>filtrado</b> conserva solo los elementos que cumplen una condición, como conservar solo los números positivos de una lista, o solo los estudiantes que se inscribieron en la banda:</p>
      ${code(M.FILTER_CODE)}
      <p>La figura lo ejecuta con la línea en curso en rojo. Se prueba cada <code>n</code>; solo las que cumplen <code>n &gt; 0</code> se agregan. <code>positives</code> termina como ${list(F.out)}; el 0 no se conserva, porque <code>0 &gt; 0</code> es falso.</p>
      <p>La <b>transformación</b> cambia cada elemento, como duplicar cada elemento de una lista, o agregar el correo del padre o la madre a cada registro de estudiante. Con <code>doubled ← []</code> primero:</p>
      ${code(M.DOUBLE_CODE)}
      <p><code>doubled</code> termina como ${list(F.doubled)}. Se puede obtener conocimiento al traducir y transformar datos, y <b>pueden surgir patrones cuando los datos se transforman</b> con programas. Los programadores también usan programas para filtrar y limpiar datos.</p>`,
    cam: { target: [ST.filter - 0.1, 0.4, 0], az: -6, el: 4, dist: 37 }, lit: 'data', look: {}, scene: 'filter',
    fig: "Filtrado de una lista",
  },
  {
    kicker: '2.4', title: "Combinación y visualización", sub: "un número a partir de muchos, y una gráfica",
    body: `
      <p class="lede"><b>Combinar o comparar</b> datos reduce muchos valores a una respuesta: sumar una lista de números, o encontrar al estudiante con el promedio más alto. <b>Visualizar</b> muestra un conjunto de datos como una gráfica, un diagrama u otra representación visual.</p>
      <p>Un club registra las inscripciones de ${Ch.weeks.length} semanas (hipotético): <code>signups ← ${list(Ch.weeks)}</code>.</p>
      ${code(M.CHART_CODE)}
      <p>Muestra <code>${Ch.total} ${Ch.most}</code>: ${Ch.weeks.length} semanas, ${Ch.total} inscripciones en total, ${Ch.most} en la mejor semana. <code>most</code> empieza en <code>signups[1]</code>, el primer valor, no en 0, así que seguiría funcionando aunque todos los valores fueran negativos. Mientras se ejecuta, la figura dibuja cada semana como una barra: la gráfica se forma conforme se leen los datos.</p>
      <p>Tablas, diagramas, texto y otras herramientas visuales sirven para comunicar el conocimiento obtenido de los datos. Programas como las <b>hojas de cálculo</b> ayudan a organizar la información y a encontrar tendencias en ella de forma eficiente.</p>
      <p>Los programas se usan de manera <b>iterativa e interactiva</b>: ves la gráfica, haces una nueva pregunta, filtras o transformas de nuevo. Combinar fuentes de datos, <b>agrupar</b> datos (juntar elementos similares) y <b>clasificar</b> datos (ordenar elementos en categorías) son parte de usar programas para obtener conocimiento a partir de los datos.</p>`,
    cam: { target: [ST.chart - 0.5, 0, 0], az: -6, el: 4, dist: 38 }, lit: 'bars', look: {}, scene: 'chart',
    fig: "Un total, el máximo y una gráfica",
  },
];

export const PLATES = {
  rail: { text: "En binario cada posición vale el doble que la de su derecha: 2<sup>0</sup> = 1 a la derecha, hasta 2<sup>7</sup> = 128 a la izquierda de un byte.", facts: () => [['places', M.PV(8).join(', ')], ["suma de los ocho", M.VALUES(8) - 1]] },
  tiles: { text: "Ocho bits, un byte. Al contar hacia arriba, el bit de más a la derecha cambia en cada paso; un 1 que pasa a 0 se acarrea al siguiente lugar, así que los acarreos se propagan hacia la izquierda.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['bits', M.toBin(c.v, 8)], ['value', c.v], ["bits que cambiaron", [...M.toBin(c.v ^ c.prev, 8)].filter(b => b === '1').length]]; } },
  value: { text: "El valor decimal es la suma de los valores posicionales donde el bit es 1: los mismos datos, traducidos para que las personas los lean.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['binary', M.toBin(c.v, 8)], ['decimal', c.v]]; } },
  byte: { text: "Ocho bits. El patrón por sí solo no dice si es un número, una letra o un color: lo decide el programa que lo lee.", facts: () => [['bits', M.BYTE.bits], ['bytes', 1]] },
  asnum: { text: "Leído con valores posicionales binarios, el byte es un número entero.", facts: () => [['value', `${M.PV(8).filter((_, i) => M.BYTE.bits[i] === '1').join(' + ')} = ${M.BYTE.v}`]] },
  aschar: { text: "Los códigos de caracteres dan un número a cada carácter. En ASCII, y en Unicode, que lo extiende, el código de la letra mayúscula A es 65.", facts: () => [['code', M.BYTE.v], ['character', M.BYTE.char]] },
  ascol: { text: "Leído como un brillo de 0 (negro) a 255 (blanco), el byte es un píxel gris. Los píxeles a color suelen usar tres bytes: rojo, verde y azul.", facts: () => [['brightness', `${M.BYTE.v} de 255`]] },
  b2dbits: { text: "El número binario que se convierte. Las posiciones se numeran desde 0 a la derecha.", facts: () => [['bits', B.bits], ["bits en 1", B.terms.length]] },
  reader: { text: "Una posición a la vez: el bit por su valor posicional. Un 0 no aporta nada.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return c.i >= 0 && c.i < 8 ? [['position', 7 - c.i], ["valor posicional", M.PV(8)[c.i]], ['bit', B.bits[c.i]]] : [['position', '—']]; } },
  b2dsum: { text: "El valor decimal: los valores posicionales de los bits en 1, sumados.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return [["suma hasta ahora", M.b2dSum(c.i, c.p)], ['final', B.v]]; } },
  d2bbits: { text: "Los bits que se van escribiendo, del mayor valor posicional hacia abajo.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [["escrito hasta ahora", D.bits.slice(0, Math.max(0, Math.min(8, c.i + (c.p > 0.6 ? 1 : 0))))], ['result', D.bits]]; } },
  d2brem: { text: "Lo que falta por escribir. A cada valor posicional que cabe se le resta de aquí; cuando llega a 0, todos los bits restantes son 0.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [['remaining', M.d2bRem(c.i, c.p)], ["empezó en", D.v]]; } },
  patterns: { text: "Todos los patrones de 1, 2, 3 y 4 bits. Cada columna es la anterior dos veces, una con un 0 al frente y otra con un 1, así que la cantidad se duplica.", facts: () => [1, 2, 3, 4].map(n => [n > 1 ? `${n} bits` : "1 bit", `${M.VALUES(n)} patterns`]) },
  reg: { text: `Un contador hipotético con ${M.REG.bits} bits fijos: valores de 0 a ${M.REG.max}, y no más.`, facts: s => { const r = M.regAt(M.U(s, 'limits')); return [['bits', M.toBin(r.v, 4)], ['value', r.v], ['largest', M.REG.max]]; } },
  nobit: { text: `${M.REG.max} + 1 = ${M.REG.max + 1} necesita un quinto bit. No lo hay, así que el acarreo se pierde y el contador marca 0: desbordamiento.`, facts: () => [[`${M.REG.max} + 1 necesita`, `${M.toBin(M.REG.max + 1, 5)} (5 bits)`], ['stored', M.toBin(0, 4)]] },
  fline: { text: `Con ${M.FRAC.bits} bits de fracción solo se pueden guardar múltiplos de ${M.FRAC.q}, las marcas de la escala.`, facts: () => [['step', M.FRAC.q], ["valores de 0 a 1", 2 ** M.FRAC.bits + 1]] },
  ftrue: { text: "El número real que queríamos guardar.", facts: s => [["valor verdadero", M.fracX(M.U(s, 'limits')).toFixed(4)]] },
  fstored: { text: "El valor más cercano que pueden guardar los bits. La diferencia es el error de redondeo.", facts: s => { const x = M.fracX(M.U(s, 'limits')); return [['stored', M.stored(x).toFixed(3)], ["error de redondeo", Math.abs(M.stored(x) - x).toFixed(4)]]; } },
  wave: { text: "Una señal analógica: su valor cambia de forma continua, sin escalones.", facts: () => [['kind', 'analog']] },
  samples: { text: "Muestras: la señal medida a intervalos regulares, cada una redondeada al nivel más cercano que permiten los bits. La escalera es la aproximación digital.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['samples', P.n], ["bits por muestra", P.b], ['levels', P.levels], ["bits en total", P.total]]; } },
  scanner: { text: "El muestreador toma una medición por intervalo, a pasos regulares.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['interval', `1/${P.n} de la señal`]]; } },
  row: { text: `${R.before} píxeles, un byte cada uno (hipotético). Las series largas de un mismo color son redundancia que la compresión puede eliminar.`, facts: () => [['pixels', R.before], ['bytes', R.before]] },
  runs: { text: "Cada serie guardada como una cuenta y un color. Al decodificar se repite cada color tantas veces como indica la cuenta: exactamente la fila original.", facts: () => [['encoded', R.code], ['bytes', R.after], ['lossless', 'yes']] },
  lbase: { text: "Píxeles en una fila; la altura de una barra es el brillo del píxel.", facts: () => [['pixels', L.v.length]] },
  orig: { text: "Los brillos originales, que aquí se conservan solo como fantasmas grises para comparar. Los datos comprimidos ya no los contienen.", facts: () => [['values', L.v.join(', ')]] },
  approx: { text: "Un promedio guardado por par; al decodificar, ambos píxeles de un par reciben el promedio.", facts: () => [['stored', L.kept.join(', ')], ['bytes', `${L.v.length} → ${L.kept.length}`], ["píxeles cambiados", L.changed], ["mayor cambio", L.maxErr]] },
  points: { text: `${C.n} días hipotéticos. Los días rojos fueron de ${C.hot} °C o más calurosos, los azules más frescos.`, facts: s => [["días mostrados", M.corrAt(M.U(s, 'corr')).k], ["días calurosos", C.hotN]] },
  trend: { text: "La tendencia: más helados, más quemaduras de sol. Una correlación, no una causa: el calor impulsa ambos.", facts: () => [['r', C.r.toFixed(2)]] },
  image: { text: "Los datos primarios: los píxeles de la foto.", facts: () => [['pixels', Mt.w * Mt.h], ["datos de píxeles", `${Mt.bytes} bytes (3 por píxel)`]] },
  tag: { text: "Datos sobre la foto: su nombre, fecha, tamaño y etiquetas. Editarlos o eliminarlos no afecta los píxeles.", facts: s => [['tags', M.metaAt(M.U(s, 'meta')).edit < 0.5 ? Mt.tags0 : Mt.tags1], ["píxeles cambiados", 0]] },
  table: { text: "Entradas escritas en campos abiertos: la misma ciudad escrita, abreviada y con mayúsculas de varias formas.", facts: s => { const n = Math.min(Cl.rows.length, Math.floor(M.cleanAt(M.U(s, 'clean')).done + 0.5)); return [["filas limpiadas", `${n} of ${Cl.rows.length}`], ["escrituras antes", Cl.before], ['after', Cl.after]]; } },
  flags: { text: "Un valor faltante (incompleto) y uno imposible (no válido). La limpieza los marca; no inventa un valor.", facts: () => Cl.rows.filter(r => Cl.flag(r)).map(r => [r[0], `edad “${r[1]}”: ${Cl.flag(r)}`]) },
  sweep: { text: "La pasada de limpieza reemplaza cada escritura equivalente por una palabra estándar. El significado no cambia.", facts: () => [["entradas reescritas", Cl.changed]] },
  pop: { text: "Toda la población (hipotética). Cada punto es una persona; el rojo y el azul son dos opiniones.", facts: () => [['people', Bi.dots.length], ['red', pc(Bi.pop)]] },
  reach: { text: "Las únicas personas a las que llega la encuesta. Sin importar cuántas respondan, la muestra viene de la misma fuente, así que su sesgo permanece.", facts: s => { const n = M.biasAt(M.U(s, 'bias')).n; return [['answers', n], ["rojos en las respuestas", n ? pc(M.biasShare(n)) : '—'], ["rojos en la población", pc(Bi.pop)]]; } },
  data: { text: "La lista que se filtra. FOR EACH recorre sus elementos en orden, del primero al último.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['data', list(F.data)], ['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  out: { text: "El resultado: solo los elementos para los que n > 0 fue verdadero, en su orden original.", facts: s => [['positives', list(F.out.slice(0, M.filterAt(M.U(s, 'filter')).n))]] },
  nvar: { text: "La variable del ciclo: cada elemento de data por turno, una copia de su valor.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  bars: { text: "La gráfica: una barra por semana, dibujada conforme el programa lee cada valor.", facts: s => [["semanas dibujadas", Math.floor(M.chartAt(M.U(s, 'chart')).bars)], ['data', list(Ch.weeks)]] },
  most: { text: "El mayor valor visto hasta ahora. Cada valor nuevo se compara con él y lo reemplaza si es mayor.", facts: s => [['most', Ch.weeks[M.chartAt(M.U(s, 'chart')).best]]] },
  vars: { text: "total suma cada valor; most conserva el mayor. Dos maneras de combinar muchos valores en uno.", facts: s => { const a = M.chartAt(M.U(s, 'chart')); return [['total', a.total], ['most', Ch.weeks[a.best]]]; } },
};
