// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a listing on the page; note(i) may add a comment after line i
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c">// ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const list = a => `{${a.join(', ')}}`;
const brk = a => `[${a.join(', ')}]`;
const C = s => `<code>${esc(s)}</code>`;
const S = M.ALGO_STATS, LIN = M.LIN_T.map(t => M.linearSearch(M.LIN_A, t)), BIN = M.BIN_T.map(t => M.binarySearch(M.BIN_A, t));
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const insPasses = M.insertionPasses(M.SORT_A);
const passTable = `<table class="data"><tr><th>después de la pasada</th><th>ordenamiento por selección</th><th>ordenamiento por inserción</th></tr>${M.SEL_RUN.passes.map((p, k) => `<tr><td>${k + 1}</td><td>${C(list(p))}</td><td>${C(list(insPasses[k]))}</td></tr>`).join('')}</table>`;
const methods = `<table class="data"><tr><th>método</th><th>qué hace</th></tr>
  <tr><td>${C("int size()")}</td><td>el número de elementos</td></tr>
  <tr><td>${C("boolean add(E obj)")}</td><td>agrega obj al final; devuelve true</td></tr>
  <tr><td>${C("void add(int index, E obj)")}</td><td>inserta obj en index (0 ≤ index ≤ size), moviendo a la derecha los elementos desde index en adelante; size aumenta en 1</td></tr>
  <tr><td>${C("E get(int index)")}</td><td>devuelve el elemento en index</td></tr>
  <tr><td>${C("E set(int index, E obj)")}</td><td>reemplaza el elemento en index con obj; devuelve el elemento que estaba ahí</td></tr>
  <tr><td>${C("E remove(int index)")}</td><td>elimina el elemento en index, moviendo a la izquierda los elementos que le siguen; size disminuye en 1; devuelve el elemento eliminado</td></tr></table>`;
const scanner = `<table class="data"><tr><th>miembro</th><th>qué hace</th></tr>
  <tr><td>${C('File(String pathname)')}</td><td>un File para el archivo indicado</td></tr>
  <tr><td>${C('Scanner(File f)')}</td><td>un Scanner que lee el archivo</td></tr>
  <tr><td>${C("int nextInt()")}, ${C("double nextDouble()")}, ${C("boolean nextBoolean()")}</td><td>el siguiente int, double o boolean; una ${C('InputMismatchException')} si el siguiente token no es de ese tipo</td></tr>
  <tr><td>${C("String next()")}</td><td>el siguiente token, como String</td></tr>
  <tr><td>${C("String nextLine()")}</td><td>el resto de la línea actual (puede ser la cadena vacía justo después de otro método de Scanner)</td></tr>
  <tr><td>${C("boolean hasNext()")}</td><td>true si hay otro token por leer</td></tr>
  <tr><td>${C("void close()")}</td><td>cierra el scanner y el archivo</td></tr></table>`;
const R = M.CREATE_RUN, DR = M.DATA_RUN, G = M.GRID_RUN;
const SCORE_AFTER = M.SCORE_PTS.map(p => p + M.SCORE_BONUS).join(' and '), LIN_ALL = M.BIN_A.length;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Colecciones de datos", sub: "arreglos, ArrayList, búsqueda y ordenamiento",
    body: `
      <p class="lede">Una <b>colección</b> guarda muchos valores relacionados bajo un solo nombre: un <b>arreglo 1D</b>, un <b>ArrayList</b> o un <b>arreglo 2D</b>. Cada valor, un <b>elemento</b>, se alcanza por su <b>índice</b>, contando desde 0.</p>
      <p>La figura es un ${C(`int[] a = ${list(M.COVER)};`)} que se ordena por <b>inserción</b>: el siguiente elemento (rojo) se levanta, la parte ordenada (azul) se desplaza a la derecha para abrir un hueco, y el elemento cae en él. Ordenar estos ${M.COVER.length} valores toma ${M.COVER_SORT.cmp} comparaciones y ${M.COVER_SORT.shifts} desplazamientos, y termina ${C(list(M.COVER_SORT.a))}.</p>
      <p>Esta es la Unidad 4 de AP Computer Science A, la más grande: <b>30–40%</b> de la sección de opción múltiple, y el tema de dos de las cuatro preguntas de respuesta libre (análisis de datos con ArrayList y arreglo 2D).</p>
      <p>Avanza así: los datos y su ética (4.1–4.2); arreglos: creación, recorrido y algoritmos estándar (4.3–4.5); lectura de un archivo de texto (4.6); clases envoltorio (4.7); ArrayList (4.8–4.10); arreglos 2D (4.11–4.13); búsqueda y ordenamiento (4.14–4.15); y recursión, con búsqueda binaria y ordenamiento por mezcla (4.16–4.17).</p>`,
    cam: cam([0, 0.8, 0], 22), lit: 'cArr', look: { p: 0 }, scene: 'cover',
    fig: "Ordenamiento por inserción en un arreglo",
  },
  {
    kicker: '4.1–4.2', title: "Conjuntos de datos y las personas que hay en ellos", sub: "privacidad, sesgo y calidad de los datos",
    body: `
      <p class="lede">Un <b>conjunto de datos</b> es una colección de piezas específicas de información. Para responder una pregunta con él, un programa lee sus valores uno por uno y procesa cada uno según el resultado que busca.</p>
      <p>La figura es un conjunto de datos hipotético: un día de registros de una app que cuenta pasos, mostrado como tabla y como gráfica (una gráfica o una tabla es una buena forma de planear el algoritmo). Para obtener el promedio, el programa lee un registro a la vez: si el valor de pasos está, lo suma al total y suma 1 al conteo; al final, divide. ${DR.count} de los ${M.DATA.length} registros tienen un valor, con un total de ${DR.total}, así que el promedio es de ${DR.avg} pasos.</p>
      <p><b>Calidad de los datos.</b> Algunos conjuntos de datos están <b>incompletos</b> o contienen datos <b>inexactos</b>, y un programa que los use puede funcionar de forma incorrecta o ineficiente. Aquí a un registro le falta su valor; un programa que lo contara como 0 daría un promedio más bajo.</p>
      <p><b>Sesgo.</b> Los programadores deben saber cómo se recopiló un conjunto de datos, y qué posibilidad de sesgo tiene ese método, antes de usarlo para sacar conclusiones o extrapolar. Este vino solo de personas que usan la app, y no incluye a nadie de ${M.DATA_MISSING_AGE} años; no dice nada sobre ellas. El <b>sesgo algorítmico</b> son errores sistemáticos y repetidos en un programa que crean resultados injustos para un grupo específico de usuarios.</p>
      <p><b>Idoneidad.</b> Un conjunto de datos recopilado para una pregunta puede no dar respuestas correctas a otra distinta. Los pasos que registran los usuarios de una app pueden describir los días de esos usuarios; no pueden decirte qué tan activa es toda una ciudad.</p>
      <p><b>Privacidad.</b> Recopilar y almacenar datos personales en sistemas de cómputo pone en riesgo la privacidad personal. Al desarrollar programas, los programadores deben procurar protegerla: aquí los nombres se omiten, y el programa no necesita más que los pasos que promedia.</p>`,
    cam: cam([ST.data - 0.45, -1.1, 0], 29), lit: 'dRead', look: { p: 1 }, scene: 'data',
    fig: "Un conjunto de datos, leído un registro a la vez",
  },
  {
    kicker: '4.3', title: "Creación de un arreglo", sub: "new, length e índices de 0 a length − 1",
    body: `
      <p class="lede">Un <b>arreglo</b> guarda varios valores del <b>mismo tipo</b>, ya sean valores primitivos o referencias a objetos. Su <b>longitud</b> se fija cuando se crea y no puede cambiar.</p>
      ${pre(M.CREATE, i => [`${R.scores.length} elementos, todos 0`, '', '', `${R.scores[4]}`, `${R.n}`, R.error][i])}
      <p>Cuando se crea con <b>new</b>, cada elemento empieza en el valor predeterminado de su tipo: <b>0</b> para int, <b>0.0</b> para double, <b>false</b> para boolean y <b>null</b> para un tipo de referencia como String. ${C('scores.length')} es la longitud, un atributo (sin paréntesis).</p>
      <p>Los <b>corchetes</b> acceden a un elemento y lo modifican mediante su índice. Los índices válidos son de <b>0 a length − 1</b>, inclusive: aquí de 0 a ${R.n - 1}. ${C(`scores[${R.n}]`)} está más allá del final y lanza una <b>${R.error}</b>, igual que los índices negativos.</p>
      <p>Una <b>lista de inicialización</b> crea y llena un arreglo en un solo paso; su longitud es el número de valores:</p>
      ${pre(M.SNIP.init, i => ['', "{null, null, null}", '4', '7', 'null'][i])}`,
    cam: cam([ST.create + 0.9, 0.2, 0], 31), lit: 'crArr', look: { p: 2 }, scene: 'create',
    fig: "new int[5], y luego un índice fuera del final",
  },
  {
    kicker: '4.4', title: "Recorrido de un arreglo", sub: "for con índice, while y for mejorado",
    body: `
      <p class="lede">Un <b>recorrido</b> usa un ciclo para acceder a todos los elementos de un arreglo, o a una secuencia ordenada de ellos.</p>
      <p>Un ciclo <b>for</b> con índice o un ciclo <b>while</b> llega a cada elemento mediante su índice, así que puede cambiar el arreglo. La fila de arriba de la figura duplica cada elemento de ${C(`a = ${list(M.TRAV_A)}`)}, que se convierte en ${C(list(M.TRAV_RUN.a))}. Un recorrido con ciclo <b>while</b>, que imprime cada elemento:</p>
      ${pre(M.SNIP.whileT)}
      <p>Un ciclo <b>for mejorado</b>, ${C("for (int v : b)")}, no tiene índice. En cada vuelta, su <b>variable del ciclo for mejorado</b> v recibe una <b>copia</b> del siguiente elemento. Asignarle un valor nuevo a v cambia la copia, <b>no el arreglo</b>: después del ciclo de abajo, b sigue siendo ${C(list(M.TRAV_RUN.b))}.</p>
      <p>Cuando un arreglo guarda <b>referencias a objetos</b>, la variable es una copia de la referencia, así que llamar a un método con ella sí puede cambiar los atributos del objeto. Asignarle un objeto nuevo, en cambio, no cambia nada en el arreglo. Con una clase Score cuyo ${C('addBonus')} suma a sus puntos, y ${C(`scores`)} con Score de ${M.SCORE_PTS.join(' and ')} puntos:</p>
      ${pre(M.SNIP.objects, i => ['', `los Score ahora tienen ${SCORE_AFTER} puntos`, '', "el arreglo no cambia"][i])}
      <p>Cualquier ciclo for mejorado se puede reescribir como un ciclo for con índice o como un ciclo while; no todo ciclo con índice se puede reescribir como un for mejorado (no puede asignar a los elementos ni visitar solo algunos índices).</p>`,
    cam: cam([ST.trav + 0.8, 0.05, 0], 25), lit: 'tvV', look: { p: 3 }, scene: 'trav',
    fig: "El for con índice cambia el arreglo; el for mejorado copia",
  },
  {
    kicker: '4.5', title: "Algoritmos con arreglos", sub: "los recorridos estándar",
    body: `
      <p class="lede">Un puñado de algoritmos estándar, cada uno un recorrido, resuelve la mayoría de los problemas con arreglos. Con ${C(`int[] a = ${list(M.ALGO_A)};`)}:</p>
      <p><b>Mínimo o máximo.</b> Empieza con el primer elemento y reemplázalo cada vez que aparezca uno mayor (o menor): la figura encuentra ${M.ALGO_RUN.max}. Empezar desde a[0], y no desde 0, mantiene correcto el resultado con datos todos negativos.</p>
      <p><b>Suma o promedio.</b> Haz la conversión de tipo antes de dividir, o la división entera descarta la fracción:</p>
      ${pre(M.SNIP.sum, i => i === 3 ? `${S.avg}` : '')}
      <p><b>Al menos uno</b>, <b>todos</b> y <b>cuántos</b> tienen una propiedad:</p>
      ${pre([...M.SNIP.any, ...M.SNIP.all, ...M.SNIP.count], i => i === 3 ? `${S.anyNeg}` : i === 7 ? `${S.allPos}` : i === 11 ? `${S.evens}` : '')}
      <p><b>Pares consecutivos</b> (detente una vuelta antes, para que exista a[i + 1]) y <b>duplicados</b> (compara cada elemento con todos los que le siguen):</p>
      ${pre([...M.SNIP.pairs, ...M.SNIP.dup], i => i === 3 ? `${S.rises}` : i === 8 ? `${S.dup}` : '')}
      <p><b>Desplazar o rotar</b>: guarda el elemento que se sale, mueve los demás un lugar y colócalo al otro extremo. Rotar a la izquierda da ${C(list(S.rotL))}:</p>
      ${pre(M.SNIP.rotate)}
      <p><b>Invertir</b>: intercambia los extremos y avanza hacia dentro, durante a.length / 2 intercambios (${M.ALGO_RUN.swaps} aquí; el elemento del centro se queda). Un intercambio necesita temp, o la primera asignación sobrescribe un valor antes de copiarlo. La figura termina en ${C(list(M.ALGO_RUN.reversed))}.</p>`,
    cam: cam([ST.algo + 0.6, 3.8, 0], 28), lit: 'agArr', look: { p: 4 }, scene: 'algo',
    fig: "Encontrar el máximo y luego invertir",
  },
  {
    kicker: '4.6', title: "Lectura de un archivo de texto", sub: "File, Scanner y throws IOException",
    body: `
      <p class="lede">Un <b>archivo</b> es almacenamiento para datos que persisten cuando el programa no se está ejecutando; un programa puede leerlo mientras corre.</p>
      <p>Un archivo se conecta a un programa con las clases <b>File</b> y <b>Scanner</b>: crea un File con el nombre del archivo y luego un Scanner a partir del File. La figura lee ${C(M.FILE_NAME)}, cuyas ${M.FILE_LINES.length} líneas contienen ${M.FILE_TOKENS.length} números, en un arreglo:</p>
      ${pre(M.SNIP.fileMethod)}
      <p>Un archivo puede no abrirse (el nombre puede estar mal), y Java exige que el programa diga qué hacer en ese caso. Una forma es agregar <b>throws IOException</b> al encabezado del método; si el archivo no se puede abrir, el programa termina. File e IOException están en el paquete <b>java.io</b> (Scanner está en java.util), así que necesitan instrucciones import.</p>
      <p><b>hasNext</b> como condición del ciclo lee hasta que se acaban los datos. Usa <b>close</b> en el archivo cuando termines.</p>
      ${scanner}
      <p>Una línea se puede leer completa y cortar con ${C('split')}, que devuelve un arreglo de String con las piezas entre las coincidencias de su argumento; ${C('Integer.parseInt')} convierte una pieza en un int (4.7):</p>
      ${pre(M.SNIP.split, i => ['', "{\"Ada\", \"90\"}", '', '90'][i])}
      <p>Fuera del curso y del examen: la entrada desde el teclado; el código que usa tanto nextLine como los demás métodos de Scanner sobre la misma fuente de entrada (su manejo distinto de los espacios en blanco requiere ajustes); y las propiedades especiales de las expresiones regulares que acepta split.</p>`,
    cam: cam([ST.file - 0.5, 3.3, 0], 36), lit: 'flArr', look: { p: 5 }, scene: 'file',
    fig: "Tokens de un archivo a un arreglo",
  },
  {
    kicker: '4.7', title: "Clases envoltorio", sub: "Integer, Double, autoboxing y unboxing",
    body: `
      <p class="lede"><b>Integer</b> y <b>Double</b> son clases cuyos objetos guardan cada uno un int o un double. Están en <b>java.lang</b>, así que no necesitan import.</p>
      ${pre(M.WRAP_CODE, i => ['autoboxing', 'unboxing', `un nuevo Integer, ${M.WRAP_RUN.x}`][i])}
      <p>El <b>autoboxing</b> es la conversión automática que hace el compilador de un int a un Integer, o de un double a un Double. Ocurre cuando se asigna un primitivo a una variable de la clase envoltorio, o se pasa a un método que espera la clase envoltorio. El <b>unboxing</b> es lo contrario, cuando un objeto envoltorio se asigna a una variable primitiva o se pasa a un método que espera el primitivo.</p>
      <p>Los objetos Integer y Double son <b>inmutables</b>: una vez creados, no se pueden cambiar. ${C("x = x + 1")} no cambia el objeto al que hace referencia x. Hace unboxing de ${M.WRAP_RUN.y}, suma 1 y empaqueta un Integer ${M.WRAP_RUN.x} <b>nuevo</b>; x ahora hace referencia a él, y el objeto anterior (gris) no se toca. y era una copia del valor, y sigue en ${M.WRAP_RUN.y}.</p>
      <p>Las colecciones como ArrayList solo guardan referencias a objetos, y por eso importan las clases envoltorio: un ${C("ArrayList<Integer>")} acepta ints mediante autoboxing y los devuelve mediante unboxing. Dos métodos de clase convierten String en números:</p>
      ${pre(M.SNIP.parse, i => ['42', '2.5', '', 'autoboxed', "unboxing: 42"][i])}`,
    cam: cam([ST.wrap - 0.55, 0.45, 0], 22), lit: 'wpObj', look: { p: 6 }, scene: 'wrap',
    fig: "Empaquetado, desempaquetado y un Integer nuevo",
  },
  {
    kicker: '4.8', title: "Métodos de ArrayList", sub: "una lista que crece y se reduce",
    body: `
      <p class="lede">Un <b>ArrayList</b> es mutable en tamaño: se pueden agregar y eliminar elementos, y crece y se reduce según haga falta. Guarda <b>referencias a objetos</b>, nunca primitivos.</p>
      ${pre(M.ALIST_CODE, i => ['', '', '', '', '', `old es "${M.ALIST_RUN.old}"`, `gone es "${M.ALIST_RUN.gone}"`][i])}
      <p>${C('ArrayList()')} construye una lista vacía. El <b>parámetro de tipo</b> en ${C("ArrayList<E>")} establece el tipo de los elementos y, por lo tanto, de los parámetros y valores de retorno de los métodos: ${C("ArrayList<String>")} permite que el compilador detecte, al compilar, errores que un ${C('ArrayList')} simple dejaría para el tiempo de ejecución. ArrayList está en <b>java.util</b>: ${C("import java.util.ArrayList;")}</p>
      <p>Los índices van de <b>0 a size() − 1</b>. En la figura, ${C('add(1, "Bo")')} mueve a Lin y a Raj a la derecha para hacer lugar; ${C('set')} reemplaza sin mover nada y devuelve el elemento que reemplazó; ${C('remove(0)')} cierra el hueco moviendo todo a la izquierda y devuelve lo que eliminó. La lista termina ${C(brk(M.ALIST_RUN.list))}, con size ${M.ALIST_RUN.size}.</p>
      ${methods}
      <p>El tamaño de un arreglo es ${C('a.length')}, el de un String es ${C('s.length()')} y el de un ArrayList es ${C('list.size()')}.</p>`,
    cam: cam([ST.alist + 0.2, 3.6, 0], 29), lit: 'alList', look: { p: 7 }, scene: 'alist',
    fig: "Agregar, insertar, asignar y eliminar",
  },
  {
    kicker: '4.9', title: "Recorrido de un ArrayList", sub: "y eliminación sin saltarse elementos",
    body: `
      <p class="lede">Un ArrayList se recorre como un arreglo, con ${C('size()')} para la longitud y ${C('get(i)')} para el elemento. Un recorrido puede usar iteración (un ciclo) o recursión (4.16).</p>
      <p>Eliminar durante un recorrido requiere cuidado. ${C('remove(i)')} mueve cada elemento posterior un lugar a la izquierda, así que el siguiente elemento cae en el índice i, y el ${C('i++')} del ciclo pasa de largo sin revisarlo. La fila de arriba elimina los números pares de ${C(brk(M.SKIP_A))} avanzando: ${M.SKIP_F.skipped.join(' and ')} se desliza al lugar recién revisado y nunca se mira, y la lista termina ${C(brk(M.SKIP_F.list))}, todavía con un número par.</p>
      ${pre(M.SKIP_FWD, i => i === 2 ? `se salta el siguiente elemento` : '')}
      <p>Hay dos soluciones. Recorrer <b>hacia atrás</b>: eliminar solo mueve elementos ya revisados (fila de abajo, que termina ${C(brk(M.SKIP_B.list))}). O avanzar, pero <b>solo incrementar i cuando no se eliminó nada</b>:</p>
      ${pre(M.SNIP.removeWhile, i => i === 7 ? brk(M.SKIP_B.list) : '')}
      <p>Un índice fuera del rango de 0 a size() − 1 lanza una <b>IndexOutOfBoundsException</b>. Y cambiar el tamaño de un ArrayList mientras se recorre con un ciclo <b>for mejorado</b> puede lanzar una <b>ConcurrentModificationException</b>: en un ciclo for mejorado, no agregues ni elimines elementos.</p>`,
    cam: cam([ST.skip - 0.5, 0.55, 0], 28), lit: 'skF', look: { p: 8 }, scene: 'skip',
    fig: "Eliminar hacia adelante se salta elementos; hacia atrás no",
  },
  {
    kicker: '4.10', title: "Algoritmos con ArrayList", sub: "insertar, eliminar y dos colecciones a la vez",
    body: `
      <p class="lede">Todo algoritmo estándar con arreglos (4.5) funciona con un ArrayList, usando get, set y size(). Dos más son naturales en una lista: <b>insertar</b> y <b>eliminar</b> elementos.</p>
      ${pre(M.INSERT_CODE)}
      <p>La figura mantiene una lista en orden. Para insertar ${M.INSERT_VALS[0]} en ${C(brk(M.INSERT_START))}, i avanza más allá de cada elemento menor que él y se detiene en ${M.INSERT_RUN.at[0]}; ${C(`add(${M.INSERT_RUN.at[0]}, ${M.INSERT_VALS[0]})`)} mueve a la derecha los mayores. ${M.INSERT_VALS[1]} es mayor que todos, así que i llega a size() y se agrega al final: ${C('add(size(), val)')} está permitido, porque el índice de add puede ir de 0 a size. La lista termina ${C(brk(M.INSERT_RUN.list))}.</p>
      <p>El orden de la prueba importa: ${C("i < list.size()")} se revisa primero, así que ${C('list.get(i)')} nunca se llama con i igual a size() (evaluación de cortocircuito).</p>
      <p>Algunos algoritmos recorren <b>varias colecciones a la vez</b>, con un solo índice para todas. Aquí dos arreglos paralelos, ${C(`names = ${list(M.PAR_NAMES.map(s => `"${s}"`))}`)} y ${C(`scores = ${list(M.PAR_SCORES)}`)}, construyen una lista de quienes aprobaron:</p>
      ${pre(M.SNIP.parallel, i => i === 3 ? brk(M.PAR_RUN) : '')}
      <p>Esta es la forma de la pregunta de respuesta libre sobre análisis de datos con un ArrayList: recorrer, probar, y construir o cambiar una lista.</p>`,
    cam: cam([ST.insert - 0.4, 2.85, 0], 29), lit: 'inList', look: { p: 9 }, scene: 'insert',
    fig: "Insertar en orden",
  },
  {
    kicker: '4.11', title: "Arreglos 2D", sub: "un arreglo de arreglos",
    body: `
      <p class="lede">Un <b>arreglo 2D</b> se almacena como un <b>arreglo de arreglos</b>: un arreglo exterior cuyos elementos son referencias a arreglos de filas. Se crea y se indexa de forma muy parecida a un arreglo 1D, su tamaño se fija cuando se crea, y puede guardar primitivos o referencias a objetos.</p>
      ${pre(M.GRID_CODE, i => ["3 filas de 4 ceros", '', "la misma fila, no una copia", "grid[1][0] también es 5", `${G.r}`, `${G.c}`][i])}
      <p><b>[fila][col]</b> accede a un elemento y lo modifica: en el examen el primer índice es la fila y el segundo la columna. Un solo par de corchetes, ${C('grid[1]')}, es una fila completa, un arreglo 1D. Como es una referencia a esa fila, cambiar ${C('row[0]')} cambia ${C('grid[1][0]')}.</p>
      <p><b>grid.length</b> es el número de filas, ${G.r}; <b>grid[0].length</b> el número de columnas, ${G.c}. Los índices de fila válidos van de 0 a ${G.r - 1}, los de columna de 0 a ${G.c - 1}; cualquier otro lanza una ArrayIndexOutOfBoundsException. Los elementos creados con new reciben los mismos valores predeterminados que los de un arreglo 1D.</p>
      <p>Una lista de inicialización es una lista de listas de filas:</p>
      ${pre(M.SNIP.init2D, i => ['', '{1, 2, 3}', '4', '2 3'][i])}
      <p>Solo los arreglos 2D rectangulares (todas las filas con la misma longitud) forman parte del curso.</p>`,
    cam: cam([ST.grid - 0.2, 1.4, 0], 27), lit: 'grOuter', look: { p: 10 }, scene: 'grid',
    fig: "Filas referenciadas desde un arreglo exterior",
  },
  {
    kicker: '4.12', title: "Recorrido de un arreglo 2D", sub: "orden por filas y por columnas",
    body: `
      <p class="lede">Los <b>ciclos anidados</b> recorren un arreglo 2D: un ciclo elige una fila o una columna, y el otro avanza a lo largo de ella.</p>
      <p>El <b>orden por filas</b> recorre cada fila de lado a lado, una tras otra: el ciclo exterior elige la fila. El <b>orden por columnas</b> baja por cada columna: el ciclo exterior elige la columna. Con la cuadrícula del 1 al ${M.ORDER_RUN.row.length} de la figura:</p>
      <table class="data"><tr><th>orden</th><th>imprime</th></tr><tr><td>por filas</td><td>${C(M.ORDER_RUN.row.join(' '))}</td></tr><tr><td>por columnas</td><td>${C(M.ORDER_RUN.col.join(' '))}</td></tr></table>
      <p>En ambos, el índice de fila va con ${C('g.length')} y el de columna con ${C('g[0].length')}, y el acceso sigue siendo ${C('g[r][c]')}; solo cambia cuál ciclo queda por fuera. Otros órdenes definidos de forma única (una sola columna, la diagonal, el borde) son ciclos anidados o simples del mismo tipo.</p>
      <p>Con ciclos <b>for mejorados</b>, la variable exterior es una fila, así que su tipo es ${C('int[]')}; la variable interior es un elemento, un ${C('int')}. Este siempre es por filas:</p>
      ${pre(M.SNIP.enhanced2D, i => i === 3 ? `${M.ORDER_RUN.row.reduce((a, b) => a + b, 0)}` : '')}
      <p>Como en 1D, asignar a la variable del ciclo for mejorado no cambia el arreglo.</p>`,
    cam: cam([ST.order - 0.7, 0.3, 0], 37), lit: 'orRow', look: { p: 11 }, scene: 'order',
    fig: "Por filas y por columnas",
  },
  {
    kicker: '4.13', title: "Algoritmos con arreglos 2D", sub: "una fila, una columna o toda la cuadrícula",
    body: `
      <p class="lede">Todos los algoritmos estándar se trasladan a 2D, sobre todo el arreglo o sobre una fila, una columna u otra parte designada: mínimo o máximo, suma o promedio, al menos uno, todos, cuántos, pares consecutivos, duplicados, desplazar o rotar una fila o columna, e invertirla.</p>
      <p>La figura suma cada columna, en orden por columnas. El arreglo sums tiene una casilla por columna, así que se crea con ${C('grid[0].length')}:</p>
      ${pre(M.GSUM_CODE, i => i === 3 ? `sums es ${list(M.GSUM_RUN)}` : '')}
      <p>Para una fila, fija el índice de fila y recorre las columnas. El máximo de la fila ${C('r')} (aquí la fila 1, ${C(list(M.GSUM_G[1]))}):</p>
      ${pre(M.SNIP.rowMax, i => i === 3 ? `${Math.max(...M.GSUM_G[1])}` : '')}
      <p>Para una columna, fija la columna y recorre las filas, hasta ${C('grid.length')}. Confundir los dos límites es el error clásico con arreglos 2D: lanza ArrayIndexOutOfBoundsException en una cuadrícula que no es cuadrada, y pasa desapercibido en una que sí lo es, donde las dos longitudes son iguales.</p>
      <p>Esta es la pregunta de respuesta libre sobre arreglos 2D: recorrer toda una cuadrícula o parte de ella y calcular, comprobar o reorganizar.</p>`,
    cam: cam([ST.gsum - 1.1, 1.15, 0], 31), lit: 'gsSums', look: { p: 12 }, scene: 'gsum',
    fig: "La suma de cada columna",
  },
  {
    kicker: '4.14', title: "Búsqueda lineal", sub: "revisar cada elemento en orden",
    body: `
      <p class="lede">La <b>búsqueda lineal</b> revisa cada elemento en orden hasta encontrar el valor que busca o haberlos revisado todos. Funciona con un arreglo o un ArrayList, ordenado o no, y puede empezar por cualquiera de los dos extremos.</p>
      ${pre(M.LINEAR_CODE)}
      <p>En la figura, ${C(`arr = ${list(M.LIN_A)}`)}. Buscar ${M.LIN_T[0]} devuelve ${LIN[0].at} tras ${LIN[0].cmp} comparaciones. Buscar ${M.LIN_T[1]}, que no está, revisa los ${LIN[1].cmp} elementos y devuelve −1.</p>
      <p>El ${C("return -1")} va después del ciclo: una búsqueda solo puede decir “no encontrado” cuando se han revisado todos los elementos. Si se pone en un else dentro del ciclo, devuelve −1 en la primera diferencia.</p>
      <p>En un <b>arreglo 2D</b>, accede a cada fila y luego busca en esa fila:</p>
      ${pre(M.SNIP.search2D)}`,
    cam: cam([ST.linear - 0.3, 2.75, 0], 32), lit: 'lnArr', look: { p: 13 }, scene: 'linear',
    fig: "Búsqueda lineal: encontrado y luego no encontrado",
  },
  {
    kicker: '4.15', title: "Ordenamiento por selección y por inserción", sub: "dos formas de poner una lista en orden",
    body: `
      <p class="lede">El ordenamiento por selección y el ordenamiento por inserción son algoritmos de ordenamiento iterativos para un arreglo o un ArrayList. Los dos hacen crecer una parte ordenada desde la izquierda, un elemento por pasada.</p>
      <p>El <b>ordenamiento por selección</b> <b>selecciona el menor</b> elemento de la parte sin ordenar una y otra vez, y lo intercambia a su posición correcta y <b>final</b> al final de la parte ordenada (o selecciona el mayor y llena desde la derecha).</p>
      ${pre(M.SELECTION)}
      <p>El <b>ordenamiento por inserción</b> toma el siguiente elemento de la parte sin ordenar y lo <b>inserta</b> en su posición correcta, aunque no necesariamente final, dentro de la parte ordenada, desplazando a la derecha los elementos ordenados para hacer lugar (el código está en la primera página).</p>
      <p>La figura ejecuta ambos con ${C(list(M.SORT_A))}. El ordenamiento por selección siempre hace n(n − 1)/2 comparaciones, ${M.SEL_RUN.cmp} para ${M.SORT_A.length} elementos, sin importar cómo empiecen los datos. El ordenamiento por inserción hizo ${M.INS_RUN.cmp}: deja de comparar en cuanto encuentra el lugar de la clave, así que con datos ya casi en orden trabaja mucho menos.</p>
      ${passTable}
      <p>Las preguntas del examen suelen mostrar el arreglo después de algunas pasadas y preguntar de qué ordenamiento se trata. Después de las pasadas del ordenamiento por selección, la parte ordenada contiene los valores más pequeños de todo el arreglo; después de las del ordenamiento por inserción, contiene los primeros valores, en orden.</p>
      <p>Solo el ordenamiento por selección, el ordenamiento por inserción y el ordenamiento por mezcla (4.17) forman parte del curso.</p>`,
    cam: cam([ST.sorts - 0.4, -1.75, 0], 29), lit: 'soIns', look: { p: 14 }, scene: 'sorts',
    fig: "Ordenamiento por selección arriba, por inserción abajo",
  },
  {
    kicker: '4.16', title: "Recursión", sub: "un método que se llama a sí mismo",
    body: `
      <p class="lede">Un <b>método recursivo</b> se llama a sí mismo. Tiene al menos un <b>caso base</b>, que detiene la recursión, y al menos una <b>llamada recursiva</b>. La recursión es otra forma de repetición.</p>
      ${pre(M.SUMTO)}
      <p>Cada llamada tiene <b>su propio conjunto de variables locales</b>, incluidos sus parámetros. La figura apila un marco por cada llamada: ${C(`sumTo(${M.SUM_N})`)} llama a ${C(`sumTo(${M.SUM_N - 1})`)} y espera, y así hasta ${C('sumTo(0)')}, el caso base, que devuelve 0 sin volver a llamar. Entonces cada marco en espera termina a su vez, sumando su propia n a lo que regresó: ${C(`sumTo(${M.SUM_N})`)} es ${M.SUM_RES}.</p>
      <p>Los valores de los parámetros reflejan el avance de la recursión, igual que la variable de control de un ciclo refleja el avance del ciclo. Aquí n va ${Array.from({ length: M.SUM_N + 1 }, (_, k) => M.SUM_N - k).join(', ')}: cada llamada se acerca un paso más al caso base. Una llamada que nunca llega a un caso base sigue recursando hasta que el programa se queda sin memoria para los marcos.</p>
      <p>Toda solución recursiva se puede escribir de forma iterativa, y viceversa. La misma suma como ciclo:</p>
      ${pre(M.SNIP.sumToLoop, i => i === 2 ? `${M.SUM_RES} cuando n es ${M.SUM_N}` : '')}
      <p>En el examen, la recursión se lee y se rastrea, no se escribe: <b>escribir código recursivo queda fuera del curso y del examen</b>. Para rastrear una, anota cada llamada con sus parámetros, encuentra el caso base y luego regresa hacia arriba.</p>`,
    cam: cam([ST.stack - 1.25, 0.3, 0], 27), lit: 'stStack', look: { p: 15 }, scene: 'stack',
    fig: "La pila de llamadas de sumTo(4)",
  },
  {
    kicker: '4.17', title: "Búsqueda binaria", sub: "divide a la mitad un arreglo ordenado en cada llamada",
    body: `
      <p class="lede">La <b>búsqueda binaria</b> necesita los datos en <b>orden</b>. Empieza por el elemento del medio y descarta la mitad del arreglo o ArrayList con cada llamada recursiva, hasta que encuentra el valor o ha descartado todo.</p>
      ${pre(M.BINARY)}
      <p>Se llama como ${C('search(a, target, 0, a.length - 1)')} sobre los ${M.BIN_A.length} valores ordenados de la figura. Para ${M.BIN_T[0]}: mid es ${BIN[0].calls.map(c => c.mid).join(', then ')}, y devuelve ${BIN[0].at} después de ${BIN[0].calls.length} llamadas. Para ${M.BIN_T[1]}, que no está: mid es ${BIN[1].calls.filter(c => c.mid !== null).map(c => c.mid).join(', ')}, luego low pasa a high y la llamada número ${BIN[1].calls.length} devuelve −1. La búsqueda lineal habría revisado ${LIN_ALL} elementos para decir “no encontrado”.</p>
      <p>${C("(low + high) / 2")} es una división entera, así que mid se redondea hacia abajo. La búsqueda binaria suele ser más eficiente que la lineal: cada comparación reduce a la mitad lo que queda. Se puede escribir de forma iterativa o recursiva:</p>
      ${pre(M.SNIP.binIter)}
      <p>La recursión puede recorrer <b>Strings, arreglos y ArrayLists</b>: se atiende la primera parte y una llamada recursiva atiende el resto. Este método cuenta las x de un String; ${C(`countX("${M.COUNTX_S}")`)} devuelve ${M.COUNTX_RUN}:</p>
      ${pre(M.SNIP.countX)}
      <p>Solo la búsqueda lineal y la búsqueda binaria forman parte del curso.</p>`,
    cam: cam([ST.bsearch - 1.1, 5.15, 0], 33), lit: 'bsArr', look: { p: 16 }, scene: 'bsearch',
    fig: "Búsqueda binaria, llamada por llamada",
  },
  {
    kicker: '4.17', title: "Ordenamiento por mezcla", sub: "dividir y luego mezclar",
    body: `
      <p class="lede">El <b>ordenamiento por mezcla</b> es un algoritmo recursivo para ordenar un arreglo o un ArrayList. Divide el arreglo repetidamente en subarreglos más pequeños hasta que cada uno tiene un elemento, y luego mezcla los subarreglos ordenados, en orden, hasta formar el arreglo final ordenado.</p>
      <p>Un subarreglo de un elemento ya está ordenado: ese es el caso base. Para mezclar dos subarreglos ordenados solo se necesitan sus primeros elementos: toma el menor, avanza y repite. La figura ordena ${C(list(M.MERGE_A))}:</p>
      <table class="data"><tr><th>etapa</th><th>subarreglos</th></tr>${M.MERGE_RUN.levels.map((L, k) => `<tr><td>${k ? `mezclados en grupos de ${L[0].length}` : "dividido en grupos de 1"}</td><td>${C(L.map(g => list(g)).join(' '))}</td></tr>`).join('')}</table>
      <p>Una forma de escribirlo (el paso de mezcla usa un arreglo temporal):</p>
      ${pre(M.SNIP.mergeSort)}
      <p>Las preguntas del examen piden el resultado de un paso: qué subarreglos existen tras la división, o qué contiene el arreglo después de cierta mezcla. El ordenamiento por mezcla suele ser mucho más rápido que el de selección o inserción con datos grandes, a costa del arreglo adicional. Los algoritmos de ordenamiento distintos de selección, inserción y mezcla quedan fuera del curso.</p>`,
    cam: cam([ST.merge, 0.1, 0], 32, -3, 4), lit: 'mgTree', look: { p: 17 }, scene: 'merge',
    fig: "Ordenamiento por mezcla: dividir y luego mezclar",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cArr: { text: `Un arreglo int de ${M.COVER.length}, ordenado en el lugar por inserción: el rojo es la clave que se coloca, el azul la parte ordenada.`, facts: s => [['now', M.at(s, 'cover').cur.ro], ["comparaciones en total", M.COVER_SORT.cmp], ["desplazamientos en total", M.COVER_SORT.shifts]] },
  dTable: { text: "Un conjunto de datos hipotético: un registro por usuario, sin nombres. Cada fila es un dato que lee el programa.", facts: () => [['records', M.DATA.length], ["con un valor de pasos", DR.count]] },
  dBars: { text: "Los mismos valores en una gráfica. Una gráfica o una tabla ayuda a planear el algoritmo antes de escribirlo.", facts: () => [['largest', Math.max(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))], ['smallest', Math.min(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))]] },
  dGap: { text: `Nadie de ${M.DATA_MISSING_AGE} años está en los datos: no se pueden sacar conclusiones sobre esas personas, ni sobre todos, a partir de ellos.`, facts: () => [["registros de este grupo", 0]] },
  dRead: { text: "El registro que se lee. Los valores se acceden uno por uno y se procesan: se suman al total y se cuentan, o se omiten si faltan.", facts: s => { const k = M.dataAt(s), st = k >= 0 ? DR.steps[Math.min(k, M.DATA.length - 1)] : { total: 0, count: 0 }; return [['total', st.total], ['count', st.count], ["promedio al final", DR.avg]]; } },
  crArr: { text: "new int[5]: cinco elementos, cada uno en 0 hasta que se le asigna un valor. Índices válidos del 0 al 4.", facts: nowFacts('create') },
  crN: { text: "n = scores.length: el atributo length, fijo desde que se creó el arreglo.", facts: () => [['scores.length', R.n], ["último índice válido", R.n - 1]] },
  crDef: { text: "Los valores predeterminados que new da a cada tipo de elemento.", facts: () => M.DEFAULTS.map(([t, v]) => [t, v]) },
  tvA: { text: "El ciclo con índice llega a a[i], el elemento mismo, así que a[i] = a[i] * 2 modifica el arreglo.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.a)]] },
  tvB: { text: "El ciclo for mejorado da a v una copia de cada elemento; b nunca cambia.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.b)]] },
  tvV: { text: "La variable del ciclo for mejorado: una copia del elemento actual. Duplicarla duplica solo la copia.", facts: nowFacts('trav') },
  agArr: { text: "El arreglo a, recorrido por índice: una vez para hallar el máximo y otra para invertirlo.", facts: nowFacts('algo') },
  agMax: { text: "max empieza como a[0] y se reemplaza cada vez que aparece un elemento mayor.", facts: () => [['maximum', M.ALGO_RUN.max]] },
  agTemp: { text: "temp guarda un valor durante un intercambio, para que la primera asignación no lo pierda.", facts: () => [["intercambios para invertir", M.ALGO_RUN.swaps]] },
  flArr: { text: "scores, llenado desde el archivo con un nextInt() a la vez.", facts: nowFacts('file') },
  flSheet: { text: `${M.FILE_NAME}: un archivo de texto con tokens separados por espacios en blanco, leídos en orden.`, facts: () => [['lines', M.FILE_LINES.length], ['tokens', M.FILE_TOKENS.length]] },
  wpX: { text: "Una variable Integer guarda una referencia a un objeto Integer (la flecha), no el número mismo.", facts: () => [["x al final", M.WRAP_RUN.x]] },
  wpY: { text: "Una variable int guarda el valor mismo. El unboxing copió 5 en ella.", facts: () => [['y', M.WRAP_RUN.y]] },
  wpObj: { text: "Objetos Integer. Inmutables: x + 1 crea un objeto nuevo y el anterior no cambia.", facts: nowFacts('wrap') },
  alList: { text: "Un ArrayList<String>: su tamaño cambia al agregar y quitar elementos, y los elementos posteriores se desplazan.", facts: nowFacts('alist') },
  alVars: { text: "set y remove devuelven el elemento que estaba en el índice.", facts: () => [["set devolvió", `"${M.ALIST_RUN.old}"`], ["remove devolvió", `"${M.ALIST_RUN.gone}"`]] },
  skF: { text: "Hacia adelante: tras remove(i), el siguiente elemento queda en i, e i++ lo salta sin revisarlo.", facts: () => [['result', brk(M.SKIP_F.list)], ["nunca revisado", M.SKIP_F.skipped.join(', ')]] },
  skB: { text: "Hacia atrás: remove(i) solo mueve elementos ya revisados, así que no se salta ninguno.", facts: () => [['result', brk(M.SKIP_B.list)]] },
  inList: { text: "Una lista que se mantiene en orden creciente: cada valor se agrega en el primer índice cuyo elemento no es menor.", facts: nowFacts('insert') },
  inVal: { text: "El valor que se inserta.", facts: () => M.INSERT_VALS.map((v, k) => [`${v} agregado en`, M.INSERT_RUN.at[k]]) },
  grOuter: { text: "El arreglo exterior: grid.length elementos, cada uno una referencia a una fila.", facts: () => [['grid.length', G.r]] },
  grRows: { text: "Cada fila es un int[] de longitud grid[0].length.", facts: () => [['grid[0].length', G.c], ['grid[1]', list(G.grid[1])]] },
  grRow: { text: "row = grid[1] copia la referencia, así que row y grid[1] son el mismo arreglo.", facts: () => [['row', list(G.grid[1])]] },
  orRow: { text: "Por filas: el ciclo exterior elige la fila; se avanza a lo largo de cada fila en turno.", facts: () => [['prints', M.ORDER_RUN.row.join(' ')]] },
  orCol: { text: "Por columnas: el ciclo exterior elige la columna; se baja por cada columna en turno.", facts: () => [['prints', M.ORDER_RUN.col.join(' ')]] },
  gsGrid: { text: "Una cuadrícula de 3 × 4, leída columna por columna.", facts: nowFacts('gsum') },
  gsSums: { text: "sums[c] suma la columna c.", facts: () => [['sums', list(M.GSUM_RUN)]] },
  lnArr: { text: "Se revisan uno por uno desde el índice 0; los elementos descartados se oscurecen.", facts: nowFacts('linear') },
  lnT: { text: "El valor que se busca.", facts: () => M.LIN_T.map((t, k) => [`${t}`, `devuelve ${LIN[k].at} después de ${LIN[k].cmp} comparaciones`]) },
  soSel: { text: "Ordenamiento por selección: el menor elemento restante (rojo) se intercambia a su lugar final.", facts: () => [['comparisons', M.SEL_RUN.cmp], ['sorted', list(M.SEL_RUN.a)]] },
  soIns: { text: "Ordenamiento por inserción: la clave (roja) se levanta, los elementos ordenados mayores se desplazan a la derecha y cae en su lugar.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts]] },
  stStack: { text: "Un marco por llamada, cada uno con su propia n. Las llamadas se apilan hasta el caso base y luego regresan en orden inverso.", facts: nowFacts('stack') },
  stRet: { text: "El valor que devuelve una llamada terminada, entregado a la llamada que espera debajo.", facts: () => [[`sumTo(${M.SUM_N})`, M.SUM_RES]] },
  bsArr: { text: "Ordenado. Cada llamada compara a[mid] y descarta la mitad de lo que queda (oscurecida).", facts: nowFacts('bsearch') },
  bsT: { text: "El valor que se busca.", facts: () => M.BIN_T.map((t, k) => [`${t}`, `returns ${BIN[k].at}`]) },
  mgTree: { text: "Ordenamiento por mezcla: se divide hasta llegar a elementos individuales y luego se mezclan pares de tramos ordenados.", facts: s => [['now', M.at(s, 'merge').cur.ro], ['sorted', list(M.MERGE_RUN.a)]] },
};
