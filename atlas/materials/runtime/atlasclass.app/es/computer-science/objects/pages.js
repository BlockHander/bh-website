// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js; each snippet was compiled and run (Java 8).
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

// a listing, with what each line prints (or a note) as a comment beside it
const pre = (lines, notes = []) => `<pre class="code">${lines.map((l, i) => esc(l) + (notes[i] ? `   <span class="c">// ${esc(String(notes[i]))}</span>` : '')).join('\n')}</pre>`;
const out = text => `<pre class="code"><span class="c">${esc(text)}</span></pre>`;
const cam = (scene, dx = -0.2, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const R = M.REFS, A = M.ARITH, C = M.COMP, P = M.POW, RD = M.RAND, B0 = M.BOOKS[0], CMP = M.CMP;
const [syn, exc, lgc] = M.COMPILE;
const rollCounts = M.rollCounts(RD.k);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => `<code>${esc(String(s))}</code>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Uso de objetos y métodos", sub: "valores, referencias y los métodos que los usan",
    body: `
      <p class="lede">Una variable es una caja con nombre en la memoria. Una variable <b>primitiva</b> guarda su valor; una variable de <b>referencia</b> guarda la ubicación de un <b>objeto</b>.</p>
      ${pre(R.lines, ['', `copy recibe su propio ${R.score}`, `score sigue siendo ${R.score}`, "una referencia", "la misma referencia"])}
      <p>La figura ejecuta estas líneas. ${code("copy = score")} copia el valor ${R.score} en una segunda caja, así que cuando ${code('copy')} pasa a ser ${R.later}, ${code('score')} no se toca. ${code('name')} no guarda ningún carácter: su caja guarda una flecha (roja) hacia un objeto String creado en otro lugar de la memoria. ${code("other = name")} copia la flecha, no el objeto: dos flechas, un objeto.</p>
      <p>Esa diferencia atraviesa todo Java y este capítulo: lo que guarda una variable, lo que recibe y devuelve un método, lo que crea ${code('new')} y por qué un String no cambia una vez que existe.</p>
      <p>Este capítulo es la Unidad 1 de AP Computer Science A, <b>Uso de objetos y métodos</b>, el 15–25% de la calificación de opción múltiple: compilación y errores (1.1), tipos, expresiones y asignación (1.2–1.6), bibliotecas, documentación y métodos (1.7–1.11), objetos y su creación (1.12–1.14) y Strings (1.15). Las 42 preguntas de opción múltiple del examen vienen con la Java Quick Reference, que enumera todos los métodos de biblioteca que pueden usarse; su primera pregunta de respuesta libre llama a métodos de String.</p>`,
    cam: cam('refs', -0.2, 0.3), lit: 'refs', look: {}, scene: 'refs',
    fig: "Un tipo primitivo y una referencia",
  },
  {
    kicker: '1.1', title: "Algoritmos, programas y compiladores", sub: "y los tres tipos de error",
    body: `
      <p class="lede">Un <b>algoritmo</b> es un proceso paso a paso para realizar una tarea o resolver un problema. Se puede escribir con palabras, dibujar como diagrama o escribir como programa.</p>
      <p>La <b>secuenciación</b> pone los pasos en orden, y se ejecutan uno a la vez: un método de Java ejecuta sus instrucciones de arriba abajo, a menos que algo cambie el flujo.</p>
      <p>El código se puede escribir en cualquier editor de texto, pero la mayoría de los programadores usa un <b>entorno de desarrollo integrado</b> (IDE), que tiene herramientas para escribirlo, compilarlo y ejecutarlo. El <b>compilador</b> revisa el código fuente en busca de algunos errores y lo traduce; el compilador de Java genera bytecode, que ejecuta la máquina virtual de Java (JVM). Los errores que encuentra el compilador deben corregirse antes de que el programa pueda ejecutarse.</p>
      <p>La figura envía tres programas por la línea, cada uno con un tipo de error.</p>
      ${pre(syn.lines, ["falta ;"])}
      <p>Un <b>error de sintaxis</b> rompe las reglas del lenguaje. El compilador lo encuentra (${code(syn.msg)}) y nada se ejecuta.</p>
      ${pre(exc.lines)}
      <p>Un <b>error en tiempo de ejecución</b> ocurre mientras el programa se ejecuta, y normalmente lo termina de forma anormal. Este es una <b>excepción</b>: un error que el compilador no detectó, que interrumpe el flujo normal de ejecución (${code(exc.msg)}).</p>
      ${pre(lgc.lines, ['', `prints ${lgc.out}`])}
      <p>Un <b>error lógico</b> compila y se ejecuta, pero se comporta de forma incorrecta: el promedio de ${lgc.lines[0].match(/\((.*)\)/)[1].replace(' + ', ' and ')} debería ser ${lgc.want}. Solo las <b>pruebas</b> con datos específicos, comparadas con el resultado esperado, lo encuentran. (Por qué imprime ${lgc.out}: página 1.3.)</p>`,
    cam: cam('compile', 0, 0.6, 30.5), lit: 'compiler', look: {}, scene: 'compile',
    fig: "Compilar y luego ejecutar",
  },
  {
    kicker: '1.2', title: "Variables y tipos de dato", sub: "int, double, boolean y referencias",
    body: `
      <p class="lede">Un <b>tipo de dato</b> es un conjunto de valores y las operaciones sobre ellos. Todo tipo es <b>primitivo</b> o de <b>referencia</b>.</p>
      <p>El curso usa tres tipos primitivos, para números y valores booleanos:</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", 'integers', '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>double</code>", "números reales", '<code>2.5</code>, <code>7.0</code>, <code>-0.01</code>'], ["<code>boolean</code>", "<code>true</code> or <code>false</code>", "<code>true</code>"]])}
      <p>Java tiene otros cinco tipos primitivos (<code>long</code>, <code>short</code>, <code>byte</code>, <code>float</code>, <code>char</code>); quedan fuera del curso y del examen. Todo lo que no es primitivo, como un String, es un objeto, y su tipo es un <b>tipo de referencia</b>.</p>
      <p>Una <b>variable</b> es un espacio de almacenamiento que guarda un valor, el cual puede cambiar mientras el programa se ejecuta. Toda variable tiene un <b>nombre</b> y un <b>tipo</b>, y una variable de tipo primitivo guarda un valor de ese tipo.</p>
      ${pre(M.TYPES.map(t => t.line), M.TYPES.map(t => t.error ? "no compila" : t.lit !== t.stored ? `stores ${t.stored}` : ''))}
      <p>Un int cabe en un double: ${code("double w = 7;")} guarda ${M.TYPES[3].stored}. Un double no cabe en un int, así que ${code("int m = 2.5;")} es un error de compilación: <i>${M.TYPE_ERR}</i>.</p>
      <p>Elige el tipo según lo que el valor puede ser: el número de estudiantes es un <code>int</code>, un precio o un promedio es un <code>double</code>, y si un foco está encendido es un <code>boolean</code>.</p>`,
    cam: cam('types', -0.2, 0.6), lit: 'typed', look: {}, scene: 'types',
    fig: "Variables con tipo",
  },
  {
    kicker: '1.3', title: "Salida y literales de cadena", sub: "print, println y secuencias de escape",
    body: `
      <p class="lede"><code>System.out.print</code> y <code>System.out.println</code> muestran información en la pantalla. <code>println</code> mueve después el cursor a una línea nueva; <code>print</code> lo deja donde está.</p>
      <p>Un <b>literal</b> es la representación en código de un valor fijo: <code>7</code>, <code>2.5</code>, <code>true</code>. Un <b>literal de cadena</b> es una secuencia de caracteres entre comillas dobles: <code>"CSA"</code>.</p>
      <p>Algunos caracteres no se pueden escribir directamente dentro de las comillas. Una <b>secuencia de escape</b> empieza con una diagonal inversa y tiene un significado especial. El curso usa tres:</p>
      ${tbl(["secuencia de escape", 'means'], [['<code>\\"</code>', "unas comillas dobles"], ['<code>\\\\</code>', "una diagonal inversa"], ["<code>\\n</code>", "un salto de línea"]])}
      ${pre(M.PRINT)}
      <p>La consola muestra entonces (la figura lo escribe poco a poco):</p>
      ${out(M.consoleAt(M.PRINT.length))}
      <p>El primer <code>print</code> deja el cursor después de <code>AP </code>, así que <code>CSA</code> queda en la misma línea. En la última línea, <code>\\\\</code> imprime una diagonal inversa y <code>\\n</code> empieza una línea nueva en medio de la cadena.</p>`,
    cam: cam('print', -0.2, 0.8), lit: 'console', look: {}, scene: 'print',
    fig: "La consola",
  },
  {
    kicker: '1.3', title: "Expresiones aritméticas", sub: "división entera, residuo y precedencia",
    body: `
      <p class="lede">Una expresión aritmética combina valores numéricos, variables y los operadores <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> y <code>%</code>. Dos valores <code>int</code> dan un <code>int</code>; al menos un <code>double</code> da un <code>double</code>.</p>
      ${pre(A.lines, A.out)}
      <p>Al dividir dos ints solo se conserva la <b>parte entera</b> del cociente: ${A.a} bloques forman ${A.q} grupos completos de ${A.b}. El <b>operador de residuo</b> <code>%</code> da lo que sobra: ${A.r}. Con un double en la división, el resultado es el cociente mismo, ${A.out[2]}. (El curso usa <code>%</code> solo con <code>a ≥ 0</code> y <code>b &gt; 0</code>.)</p>
      <p><b>Precedencia</b>: <code>*</code>, <code>/</code> y <code>%</code> se aplican antes que <code>+</code> y <code>-</code>; los operadores de igual precedencia van de izquierda a derecha; los paréntesis cambian la agrupación. El compilador agrupa así los valores con sus operadores en tiempo de compilación.</p>
      ${tbl(['expression', 'value'], M.PREC.map(([e, v]) => [code(e), code(v)]))}
      <p>En <code>1 / 2 * 4.0</code>, <code>1 / 2</code> es una división entera y ya vale ${M.idiv(1, 2)} antes de que aparezca el double.</p>
      <p>Dividir un int entre el int cero lanza una <b>ArithmeticException</b> cuando se ejecuta la línea. (Dividir entre cero con un double, y los valores especiales de double que resultan, quedan fuera del curso.)</p>`,
    cam: cam('arith', -0.2, 0.4), lit: 'blocks', look: {}, scene: 'arith',
    fig: "Diecisiete entre cinco",
  },
  {
    kicker: '1.4', title: "Instrucciones de asignación y entrada", sub: "se evalúa el lado derecho y se guarda en el izquierdo",
    body: `
      <p class="lede">El <b>operador de asignación</b> <code>=</code> evalúa la expresión de su derecha hasta obtener un solo valor y lo guarda en la variable de su izquierda.</p>
      <p>A una variable se le debe dar un valor antes de usarla en una expresión, y el valor debe ser de un tipo compatible. La primera asignación la <b>inicializa</b>. Cada asignación posterior reemplaza el valor: el anterior se pierde.</p>
      ${pre(M.SWAP.lines, M.SWAP.lines.map((_, k) => { const m = M.swapAfter(k); return Object.entries(m).map(([v, x]) => `${v} ${x}`).join(', '); }))}
      <p>Por eso intercambiar dos variables requiere una tercera. Sin <code>temp</code>, <code>a = b</code> destruiría el ${M.SWAP.a} de a antes de que b pudiera recibirlo. La figura mueve cada copia de una caja a otra: la fuente conserva su valor.</p>
      <p>Cuando el programa se ejecuta, una expresión se evalúa a un solo valor, y ese valor tiene un tipo: <code>a + b</code> es un <code>int</code>, <code>a + 0.5</code> es un <code>double</code>. Una instrucción como <code>count = count + 1</code> no es una ecuación; lee count, suma 1 y guarda el resultado de vuelta.</p>
      <p>A una variable de referencia se le puede asignar un objeto nuevo o <code>null</code>. El literal <b><code>null</code></b> significa que la referencia no está asociada a ningún objeto.</p>
      <p>Las asignaciones dentro de expresiones, como <code>a = b = 4;</code>, quedan fuera del curso.</p>
      <p>La <b>entrada</b> puede ser táctil, de audio, visual o de texto. La clase <code>Scanner</code> es una forma de leer texto escrito con el teclado; el examen no evalúa ninguna forma específica de entrada del usuario.</p>`,
    cam: cam('assign', -0.2, 0.6), lit: 'copy', look: {}, scene: 'assign',
    fig: "Un intercambio",
  },
  {
    kicker: '1.5', title: "Conversión de tipo (casting)", sub: "truncar, ampliar y redondear",
    body: `
      <p class="lede">Los operadores de conversión <code>(int)</code> y <code>(double)</code> convierten un valor de un tipo primitivo al otro.</p>
      <p>Convertir un double a int <b>trunca</b>: se cortan los dígitos después del punto decimal, así que el valor se mueve hacia cero, sea cual sea su signo.</p>
      ${tbl(['expression', 'value'], M.CASTEX.map(([e, v]) => [code(e), code(v)]))}
      <p>Una conversión se aplica al valor que sigue justo después. <code>(double) 7 / 2</code> convierte el 7 y luego divide como doubles; <code>(double) (7 / 2)</code> hace primero la división entera y convierte su resultado, ${M.CASTEX[4][1]}.</p>
      <p>Algunos códigos <b>amplían</b> un int a double automáticamente: en <code>1 + 2.5</code>, y cuando un int se guarda en una variable double (página 1.2).</p>
      <p>Para <b>redondear</b> un double al entero más cercano, desplázalo media unidad alejándose de cero y luego trunca: <code>(int) (x + 0.5)</code> para <code>x</code> no negativo, <code>(int) (x - 0.5)</code> para <code>x</code> negativo.</p>
      ${tbl(['x', "(int) x", 'rounded'], M.CASTS.map(x => [code(x), code(M.trunc(x)), code(M.round(x))]))}
      <p>La figura convierte cada uno de estos: el rojo trunca hacia cero; el azul se desplaza media unidad y luego trunca.</p>`,
    cam: cam('cast', -0.2, 0.6), lit: 'trunc', look: {}, scene: 'cast',
    fig: "Truncar y redondear",
  },
  {
    kicker: '1.5', title: "Rango de las variables", sub: "desbordamiento de enteros y error de redondeo",
    body: `
      <p class="lede">Un <code>int</code> se almacena en una cantidad fija de memoria, ${M.INT.bytes} bytes, por lo que tiene un rango: de <code>Integer.MIN_VALUE</code> a <code>Integer.MAX_VALUE</code>, inclusive.</p>
      ${tbl(['constant', 'value'], [["<code>Integer.MAX_VALUE</code>", code(M.INT.max)], ["<code>Integer.MIN_VALUE</code>", code(M.INT.min)]])}
      ${pre(M.OVF.lines, M.OVF.lines.map((_, k) => `n es ${M.ovfAfter(k)}`))}
      <p>Si una expresión se evaluara a un int fuera del rango, ocurre un <b>desbordamiento de enteros</b>. El resultado es un int dentro del rango, pero no el valor esperado: uno más que <code>MAX_VALUE</code> es <code>MIN_VALUE</code>. La figura dibuja los ints como un anillo (sin escala) con la unión arriba. No hay ningún mensaje de error; el programa sigue con el número equivocado.</p>
      <p>Los double tienen otro límite. Un double también se almacena en una cantidad fija de memoria, así que un resultado más preciso de lo que cabe se redondea al valor más cercano que se puede representar: un <b>error de redondeo</b>.</p>
      ${pre([`System.out.println(${M.ROUNDOFF.a} + ${M.ROUNDOFF.b});`], [M.ROUNDOFF.sum])}
      <p>Ni ${M.ROUNDOFF.a} ni ${M.ROUNDOFF.b} tienen una forma binaria exacta, y los pequeños errores se notan en la suma. Para evitar el error de redondeo, usa valores int cuando puedas: cuenta el dinero en centavos, no en pesos. (Los tipos decimales especiales que lo evitan quedan fuera del curso.)</p>`,
    cam: cam('overflow', -0.2, 0.4), lit: 'n', look: {}, scene: 'overflow',
    fig: "El anillo de los int",
  },
  {
    kicker: '1.6', title: "Operadores de asignación compuesta", sub: "+=, −=, *=, /=, %=, ++ y −−",
    body: `
      <p class="lede">Un <b>operador de asignación compuesta</b> hace la operación aritmética entre el valor de la variable y el valor de la derecha, y luego asigna el resultado a la variable.</p>
      <p><code>score += 5</code> hace lo mismo que <code>score = score + 5</code>. Lo mismo vale para <code>-=</code>, <code>*=</code>, <code>/=</code> y <code>%=</code>; <code>/=</code> sobre un int es una división entera.</p>
      <p>El operador de <b>post-incremento</b> <code>++</code> suma 1 a una variable numérica y lo guarda; el operador de <b>post-decremento</b> <code>--</code> resta 1.</p>
      ${pre(C.lines, C.vals.map(v => `score es ${v}`))}
      <p>La figura ejecuta las líneas y guarda cada valor en una cinta. Rastrea en papel de la misma manera: una línea, un valor nuevo.</p>
      <p>Las formas de prefijo (<code>++x</code>) y los incrementos dentro de otras expresiones (<code>arr[x++]</code>) quedan fuera del curso.</p>`,
    cam: cam('compound', -0.2, 0.6), lit: 'score', look: {}, scene: 'compound',
    fig: "Una variable, muchas asignaciones",
  },
  {
    kicker: '1.7–1.8', title: "Bibliotecas, API y comentarios", sub: "cómo usar clases que no escribiste",
    body: `
      <p class="lede">Una <b>biblioteca</b> es una colección de clases. Una especificación de <b>interfaz de programación de aplicaciones</b> (API) le dice a un programador cómo usarlas.</p>
      <p>Una <b>clase</b> define un tipo de referencia. Las clases de la biblioteca se agrupan en <b>paquetes</b>: String y Math están en <code>java.lang</code>, Scanner y ArrayList en <code>java.util</code>. Se pueden usar clases existentes para crear objetos sin ver su código; su documentación es lo que las hace utilizables.</p>
      <p>Los <b>atributos</b> de una clase son los datos relacionados con ella, guardados en variables: los caracteres de un String. Sus <b>comportamientos</b> son lo que sus instancias pueden hacer, o lo que se puede hacer con ellas, y se definen con <b>métodos</b>: <code>length()</code>, <code>substring</code>.</p>
      <p>Los <b>comentarios</b> explican el código al programador original y a otros. El compilador los ignora y nunca se ejecutan. Java tiene tres tipos:</p>
      ${pre(['// a comment to the end of the line', '/* a block of comment,', "   over several lines */", '/** a Javadoc comment, used to make API documentation */'])}
      <p>La figura toma String del estante y abre su documentación de <code>substring</code>.</p>
      <p>Una <b>precondición</b> debe ser verdadera justo antes de que un método se ejecute para que funcione como se espera. No se espera que el método la verifique: llamar a <code>substring</code> con <code>to</code> más allá del final rompe la precondición, y el resultado es una excepción, no una respuesta amable.</p>
      <p>Una <b>poscondición</b> debe ser siempre verdadera después de que el método se ejecuta. Describe el resultado: lo que se devuelve o los valores de los atributos del objeto después.</p>`,
    cam: cam('api', -0.2, 0.3), lit: 'doc', look: {}, scene: 'api',
    fig: "La biblioteca y su documentación",
  },
  {
    kicker: '1.9', title: "Firmas de métodos", sub: "parámetros, argumentos, valores de retorno",
    body: `
      <p class="lede">Un <b>método</b> es un bloque de código con nombre que se ejecuta solo cuando se le llama. Un <b>bloque</b> es cualquier código entre llaves.</p>
      <p><b>Abstracción procedimental</b>: puedes usar un método sabiendo qué hace, sin saber cómo se escribió. Su encabezado te dice lo que necesitas:</p>
      ${pre(["public static double pow(double base, double exponent)"])}
      <p>Un <b>parámetro</b> es una variable declarada en el encabezado (<code>base</code>, <code>exponent</code>), que se usa dentro del método. La <b>firma del método</b> es el nombre del método y la lista ordenada de los tipos de sus parámetros: <code>pow(double, double)</code>. Un método sin parámetros tiene una lista vacía: <code>length()</code>.</p>
      <p>Un <b>argumento</b> es un valor que se pasa cuando se llama al método. Los argumentos deben coincidir con los parámetros en número y orden. Se pasan <b>por valor</b>: cada parámetro empieza como una copia de su argumento. En la figura, ${P.base} y ${P.exp} se convierten en las copias ${P.args[0]} y ${P.args[1]}.</p>
      ${pre(P.lines, ['', P.r])}
      <p>Un método <b>no void</b> devuelve un valor de su tipo de retorno; para usarlo, guárdalo en una variable o úsalo en una expresión. Un método <b>void</b> no devuelve nada, así que no puede ser parte de una expresión: <code>int x = System.out.println(5);</code> no compila.</p>
      <p>Los métodos están <b>sobrecargados</b> cuando varios tienen el mismo nombre y firmas distintas: <code>Math.abs(int)</code> y <code>Math.abs(double)</code>. Los argumentos deciden cuál se ejecuta.</p>
      <p>Una llamada interrumpe la secuencia de instrucciones: primero se ejecutan las instrucciones del método y, cuando se ha ejecutado la última (o un <code>return</code>), el control regresa justo después de la llamada.</p>`,
    cam: cam('method', -0.2, 0.4), lit: 'pow', look: {}, scene: 'method',
    fig: "Un método como máquina",
  },
  {
    kicker: '1.10–1.11', title: "Métodos de clase y la clase Math", sub: "métodos estáticos y Math.random()",
    body: `
      <p class="lede">Los <b>métodos de clase</b> pertenecen a la clase, no a un objeto en particular. Su encabezado lleva la palabra clave <code>static</code>, y se llaman con el nombre de la clase y el operador punto: <code>Math.sqrt(2.0)</code>. Dentro de la clase que los define, se puede omitir el nombre de la clase.</p>
      <p>La clase <b>Math</b> está en <code>java.lang</code>, así que está disponible sin import, y solo tiene métodos de clase. La Java Quick Reference enumera cinco:</p>
      ${tbl(['method', 'returns'], [["<code>static int abs(int x)</code>", "el valor absoluto de un int"], ["<code>static double abs(double x)</code>", "el valor absoluto de un double"], ["<code>static double pow(double base, double exponent)</code>", "base elevada al exponente"], ["<code>static double sqrt(double x)</code>", "la raíz cuadrada no negativa"], ["<code>static double random()</code>", "un double ≥ 0.0 y &lt; 1.0"]])}
      <p>El rango de <code>Math.random()</code> incluye 0.0 (un extremo <b>inclusivo</b>) y excluye 1.0 (uno <b>exclusivo</b>). La aritmética y la conversión de tipo lo llevan al rango que quieres:</p>
      ${pre([RD.line])}
      <p>La figura lo hace por pasos. <code>* ${RD.n}</code> estira [0.0, 1.0) a [0.0, ${RD.n}.0). <code>(int)</code> trunca cada parte a 0, 1, …, ${RD.n - 1}: ${RD.n} partes iguales, así que ${RD.n} valores igualmente probables. <code>+ ${RD.lo}</code> los desplaza a ${RD.lo}, …, ${RD.lo + RD.n - 1}. En general, <code>(int) (Math.random() * count) + low</code> da uno de <code>count</code> ints a partir de <code>low</code>.</p>
      <p>Sus ${RD.k} tiradas cayeron ${rollCounts.map((n, i) => `${n} on ${i + RD.lo}`).join(', ')}: igualmente probable no significa igualmente frecuente en una serie corta.</p>`,
    cam: cam('random', -0.2, 0.3), lit: 'range', look: {}, scene: 'random',
    fig: "Math.random(), escalado y desplazado",
  },
  {
    kicker: '1.12', title: "Objetos: instancias de clases", sub: "el plano y lo que produce",
    body: `
      <p class="lede">Una <b>clase</b> es la implementación formal, o plano, de los atributos y comportamientos de un objeto. Un <b>objeto</b> es una <b>instancia</b> específica de una clase, con sus propios valores para esos atributos.</p>
      <p>La figura usa una clase hipotética, Book, con dos atributos (un título y un número de páginas) y dos comportamientos (<code>getTitle()</code> y <code>getPages()</code>). Cada Book creado a partir de ella tiene su propio título y sus propias páginas: ${M.BOOKS.map(b => `"${b.title}", ${b.pages}`).join('; ')}.</p>
      <p>Las clases relacionadas pueden compartir atributos y comportamientos comunes poniéndolos en una sola clase, una <b>superclase</b>. Las clases que la extienden, las <b>subclases</b>, aprovechan esos atributos y comportamientos sin escribirlos de nuevo: una relación de <b>herencia</b>. (Diseñar y escribir herencia queda fuera del curso.)</p>
      <p>Toda clase en Java es subclase de la clase <b>Object</b>, por eso todo objeto tiene métodos como <code>toString()</code> y <code>equals</code>.</p>
      <p>Una variable de un tipo de referencia guarda una <b>referencia al objeto</b>, que puede pensarse como la dirección de memoria del objeto: la flecha en las figuras, no el objeto.</p>
      ${pre(["Book b;", "String s;"], ["b puede guardar una referencia a un Book", "s puede guardar una referencia a un String"])}`,
    cam: cam('blueprint', -0.2, 0.4), lit: 'class', look: {}, scene: 'blueprint',
    fig: "Una clase y sus objetos",
  },
  {
    kicker: '1.13', title: "Creación y almacenamiento de objetos", sub: "new, constructores y null",
    body: `
      <p class="lede">Un objeto se crea con la palabra clave <b><code>new</code></b> seguida de una llamada a uno de los <b>constructores</b> de la clase.</p>
      <p>Un constructor tiene el mismo nombre que su clase. Su <b>firma</b> es ese nombre y la lista ordenada de los tipos de sus parámetros; su encabezado enumera los tipos y los nombres de los parámetros. La documentación de la clase hipotética Book enumera:</p>
      ${pre(M.BOOK_DOC)}
      <p>Dos constructores con firmas distintas: los constructores están <b>sobrecargados</b>, y los argumentos deciden cuál se llama. <code>new Book("${B0.title}")</code> llama al segundo.</p>
      ${pre(M.NEWOBJ)}
      <p>La figura ejecuta la primera línea en orden: <code>new</code> reserva memoria para un Book; se ejecuta el constructor, cuyos parámetros fijan los valores iniciales de los atributos; luego la referencia al nuevo objeto se guarda en <code>b</code>. Igual que una llamada a un método, la llamada a un constructor interrumpe la secuencia de instrucciones, y el control regresa justo después de la llamada cuando se ha ejecutado su última instrucción.</p>
      <p>Los argumentos del constructor deben ser compatibles en número y orden con los tipos de los parámetros, y se pasan por valor: <code>new Book(${B0.pages}, "${B0.title}")</code> no compila, porque ningún constructor recibe un int y luego un String.</p>
      <p>Una variable de un tipo de referencia guarda una referencia a un objeto o, si no hay objeto, <code>null</code>: <code>c</code> no se refiere a nada.</p>`,
    cam: cam('newobj', -0.2, 0.4), lit: 'nobj', look: {}, scene: 'newobj',
    fig: "new Book(…)",
  },
  {
    kicker: '1.14', title: "Llamadas a métodos de instancia", sub: "el operador punto y null",
    body: `
      <p class="lede">Los <b>métodos de instancia</b> se llaman sobre un objeto de la clase, con el nombre del objeto, el operador punto y el método: <code>b.getPages()</code>.</p>
      ${pre(M.CALL, [`p es ${B0.pages}`, 'NullPointerException'])}
      <p>La llamada sigue la referencia en <code>b</code> hasta su objeto, ejecuta <code>getPages()</code> sobre ese objeto, y el int que devuelve (${B0.pages}) se guarda en <code>p</code>. Otro objeto Book respondería con sus propias páginas.</p>
      <p><code>c</code> es <code>null</code>: no hay objeto al que seguir la flecha. Llamar a un método sobre una referencia null lanza una <b>NullPointerException</b> cuando se ejecuta la línea. Sí compila: el compilador solo verifica que un Book tenga un <code>getPages()</code>.</p>
      <p>Compáralo con el método de clase de la página 1.10: <code>Math.sqrt(x)</code> se llama sobre la clase; <code>s.length()</code> se llama sobre un objeto String y responde solo por esa cadena.</p>`,
    cam: cam('call', -0.2, 0.3), lit: 'callpt', look: {}, scene: 'call',
    fig: "Una llamada a través de una referencia",
  },
  {
    kicker: '1.15', title: "Objetos String", sub: "inmutables; la concatenación crea nuevos",
    body: `
      <p class="lede">Un objeto <b>String</b> representa una secuencia de caracteres. Se crea a partir de un literal de cadena, <code>"cat"</code>, o con el constructor, <code>new String("cat")</code>. String está en <code>java.lang</code>, disponible de manera predeterminada.</p>
      <p>Un objeto String es <b>inmutable</b>: una vez creado, sus caracteres nunca cambian. Los métodos llamados sobre un String no lo modifican; devuelven un valor nuevo.</p>
      ${pre(M.CONCAT_RUN.map(r => r.line), M.CONCAT_RUN.map(r => `${r.v} es "${r.s}"`))}
      <p><code>+</code> y <code>+=</code> <b>concatenan</b> Strings y crean un objeto String <b>nuevo</b>. En la figura, <code>s = s + "s"</code> construye "${M.CONCAT_RUN[1].s}" y hace que s apunte a él; el objeto "${M.CONCAT_RUN[0].s}" sigue siendo exactamente "${M.CONCAT_RUN[0].s}".</p>
      <p>Un primitivo concatenado con un String se convierte en String. <code>+</code> trabaja de izquierda a derecha, así que importa dónde aparece primero el String: en <code>${M.CONCAT_RUN[2].line.split(' = ')[1].slice(0, -1)}</code>, cada número se une como texto; en <code>${M.CONCAT_RUN[3].line.split(' = ')[1].slice(0, -1)}</code>, 1 + 2 se suma primero, como ints.</p>
      <p>Cualquier objeto se puede concatenar con un String: Java llama al método <code>toString</code> del objeto, que toda clase hereda de Object y que devuelve una cadena que representa al objeto. Las subclases a menudo lo <b>sobrescriben</b> (un método público con la misma firma que el de la superclase, con un comportamiento propio); escribir esa sobrescritura queda fuera del curso.</p>`,
    cam: cam('concat', -0.2, 0.5), lit: 'sobjs', look: {}, scene: 'concat',
    fig: "La concatenación crea un objeto nuevo",
  },
  {
    kicker: '1.15', title: "Métodos de String", sub: "índices, length, substring, indexOf",
    body: `
      <p class="lede">Los caracteres de un String tienen <b>índices</b> de 0 a uno menos que su longitud. Usar un índice fuera de ese rango lanza una <b>StringIndexOutOfBoundsException</b>.</p>
      <p>La Java Quick Reference enumera estos métodos de String (y el constructor; <code>split</code> viene con los archivos de texto, en el tema 4.6):</p>
      ${tbl(['method', 'returns'], [["<code>int length()</code>", "el número de caracteres"], ["<code>String substring(int from, int to)</code>", "los caracteres desde el índice <code>from</code> hasta el índice <code>to - 1</code>"], ["<code>String substring(int from)</code>", "<code>substring(from, length())</code>"], ["<code>int indexOf(String str)</code>", "el índice de la primera aparición de <code>str</code>; −1 si no se encuentra"], ["<code>boolean equals(Object other)</code>", "página siguiente"], ["<code>int compareTo(String other)</code>", "página siguiente"]])}
      ${pre([`String s = "${M.WORD}";`, ...M.SOPS.map(o => o.code + ';')], ['', ...M.SOPS.map(o => o.res)])}
      <p><code>to</code> es el primer índice que se deja <b>fuera</b>, así que <code>substring(from, to)</code> tiene <code>to - from</code> caracteres. <code>indexOf</code> encuentra solo la primera aparición: "NA" también empieza en el índice ${M.WORD.indexOf('NA', M.SOPS[3].at + 1)}.</p>
      <p>Una cadena con el único carácter en <code>index</code> es <code>substring(index, index + 1)</code>.</p>`,
    cam: cam('tiles', -0.2, 0.5), lit: 'chars', look: {}, scene: 'tiles',
    fig: "Fichas sobre los índices",
  },
  {
    kicker: '1.15', title: "Comparar cadenas", sub: "equals, compareTo y no ==",
    body: `
      <p class="lede"><code>equals</code> pregunta si dos Strings tienen la misma secuencia de caracteres. <code>compareTo</code> pregunta cuál va primero.</p>
      ${pre(CMP.lines, CMP.out)}
      <p><code>a</code> y <code>b</code> se refieren a dos objetos distintos que tienen los mismos caracteres. <code>a.equals(b)</code> compara los caracteres, par por par: ${CMP.out[3]}. <code>a == b</code> compara las referencias, es decir, si apuntan al mismo objeto: ${CMP.out[2]}. Compara Strings con <code>equals</code>. (La comparación de referencias con <code>==</code> vuelve en el tema 2.6.)</p>
      <p><code>a.compareTo(other)</code> devuelve un valor menor que 0 si <code>a</code> va antes que <code>other</code>, 0 si son iguales, y mayor que 0 si <code>a</code> va después. Los Strings se ordenan según el alfabeto: deciden los primeros caracteres que difieren. "${CMP.a}" y "${CMP.c}" coinciden hasta el índice ${CMP.diff}, donde '${CMP.a[CMP.diff]}' va después de '${CMP.c[CMP.diff]}', así que el resultado es positivo. Confía solo en su signo: es lo único que promete la Quick Reference.</p>
      <p>El curso usa <code>equals</code> solo para comparar un String con otro String.</p>`,
    cam: cam('compare', -0.2, 0.5), lit: 'cmpobjs', look: {}, scene: 'compare',
    fig: "Los mismos caracteres, objetos distintos",
  },
];

const step = (s, key, n) => M.stepAt(M.U(s, key), n);
export const PLATES = {
  cells: { text: "Cada variable es una caja en la memoria con un nombre y un tipo. Las cajas int guardan sus valores; las cajas String guardan referencias.", facts: s => { const m = M.refsAfter(step(s, 'refs', 5).k); return [['score', m.score ?? '—'], ['copy', m.copy ?? '—']]; } },
  object: { text: "El objeto String: sus caracteres viven aquí, no en ninguna variable.", facts: () => [['characters', `"${R.name}"`], ["referencias a él", "name y other"]] },
  refs: { text: "Una referencia se dibuja como una flecha. other = name copia la flecha, así que ambas variables se refieren al mismo objeto.", facts: () => [['objects', '1'], ['references', '2']] },
  value: { text: "Un valor primitivo que pasa de una caja a otra: la asignación lo copia, y la caja de la que salió conserva el suyo.", facts: () => [['copied', R.score], ["luego copy se fija en", R.later]] },
  pipeline: { text: "El código fuente se compila a bytecode, que ejecuta la máquina virtual de Java. Un error detiene el programa donde se encuentra.", facts: () => M.STATIONS.map((n, i) => [`${i + 1}`, n]) },
  compiler: { text: "El compilador revisa el código contra las reglas del lenguaje. Aquí se detecta un error de sintaxis, y debe corregirse antes de que se ejecute algo.", facts: () => [['catches', "errores de sintaxis"], ['message', syn.msg]] },
  jvm: { text: "La JVM ejecuta el programa. Un error en tiempo de ejecución, como una excepción, lo detiene aquí, de forma anormal.", facts: () => [['catches', "errores en tiempo de ejecución"], ['message', exc.msg]] },
  program: { text: "Tres programas, cada uno con un tipo de error: de sintaxis, en tiempo de ejecución y lógico.", facts: s => { const a = M.compileAt(M.U(s, 'compile')); return [['program', `${a.pass + 1} de 3`], ['error', M.COMPILE[a.pass].kind]]; } },
  typed: { text: "Cinco variables de tres tipos primitivos. Un tipo es un conjunto de valores: una caja int admite enteros, una caja double números reales, una caja boolean true o false.", facts: () => M.TYPES.map(t => [t.line, t.error ? "error de compilación" : t.stored]) },
  literal: { text: "Un literal: el valor tal como se escribe en el código. Un literal int se amplía a una variable double; un literal double no cabe en una int.", facts: () => [["7 en un double", M.TYPES[3].stored], ["2.5 en un int", "error de compilación"]] },
  console: { text: "La consola. print deja el cursor después de lo que imprimió; println lo mueve a una línea nueva. Secuencias de escape: \\\" \\\\ \\n.", facts: () => M.consoleAt(M.PRINT.length).split('\n').map((l, i) => [`line ${i + 1}`, esc(l)]) },
  blocks: { text: `${A.a} bloques repartidos en grupos de ${A.b}: los grupos completos son ${A.a} / ${A.b}, los bloques que sobran son ${A.a} % ${A.b}.`, facts: () => A.lines.map((l, i) => [esc(l.slice(19, -2)), A.out[i]]) },
  fraction: { text: `Con un double en la división, los bloques sobrantes cuentan como una fracción de grupo: ${A.r} de ${A.b}.`, facts: () => [[`${A.a}.0 / ${A.b}`, A.out[2]]] },
  vars: { text: "Tres variables int. Cada asignación reemplaza el valor de una caja; el valor anterior se pierde.", facts: s => { const m = M.swapAfter(step(s, 'assign', 5).k); return ['a', 'b', 'temp'].map(v => [v, m[v] ?? '—']); } },
  copy: { text: "El valor del lado derecho, copiado en la variable de la izquierda.", facts: () => [['before', `a ${M.SWAP.a}, b ${M.SWAP.b}`], ['after', `a ${M.swapAfter(4).a}, b ${M.swapAfter(4).b}`]] },
  numline: { text: "La recta numérica, con los int en las marcas.", facts: () => M.CASTS.map(x => [`x = ${x}`, `(int) ${M.trunc(x)}, redondeado ${M.round(x)}`]) },
  double: { text: "El double antes de la conversión.", facts: s => [['x', M.castAt(M.U(s, 'cast')).x]] },
  trunc: { text: "(int) corta los dígitos después del punto decimal: los valores positivos bajan, los negativos suben. Siempre hacia cero.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], ["(int) x", M.trunc(x)]]; } },
  round: { text: "Suma 0.5 (réstalo, si x es negativo) y luego trunca: el entero más cercano.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], [`(int) (x ${x >= 0 ? '+' : '-'} 0.5)`, M.round(x)]]; } },
  ring: { text: `Todos los int, en orden, como un anillo (sin escala): ${M.INT.bytes} bytes guardan los valores de MIN_VALUE a MAX_VALUE. Sumar 1 a MAX_VALUE cruza la unión.`, facts: () => [['MAX_VALUE', M.INT.max], ['MIN_VALUE', M.INT.min]] },
  n: { text: "n, sumando uno a la vez. Al pasar MAX_VALUE regresa a MIN_VALUE: un desbordamiento de enteros, sin ningún error.", facts: s => { const st = step(s, 'overflow', M.OVF.lines.length); return [['n', M.ovfAfter(Math.max(st.k, 0))]]; } },
  score: { text: "Una variable int, modificada por cada asignación compuesta.", facts: s => { const st = step(s, 'compound', C.lines.length); return [['line', st.k >= 0 ? esc(C.lines[st.k]) : '—'], ['score', st.k >= 0 ? C.vals[st.k] : '—']]; } },
  tape: { text: "El valor de score después de cada línea, en orden.", facts: () => C.lines.map((l, i) => [esc(l), C.vals[i]]) },
  op: { text: "x op= y significa x = x op y: la operación sobre el valor anterior y luego la asignación.", facts: () => [["score += 5", "score = score + 5"], ['score++', "score = score + 1"]] },
  library: { text: "Clases agrupadas en paquetes. Las clases de java.lang, como String y Math, están disponibles de manera predeterminada.", facts: () => M.PKGS.map(p => [p.name, p.classes.join(', ')]) },
  doc: { text: "Documentación de un comentario Javadoc: qué hace substring, su precondición y su firma. Suficiente para usarlo sin ver su código.", facts: () => [['signature', 'substring(int, int)'], ['returns', "un String nuevo"]] },
  pow: { text: "Math.pow: dos parámetros double y un double devuelto. Sus argumentos int se amplían a los parámetros double.", facts: () => [['signature', 'pow(double, double)'], ['returns', P.r]] },
  println: { text: "println es void: imprime y no devuelve nada que guardar.", facts: () => [['prints', P.r], ['returns', 'nothing']] },
  result: { text: "r guarda el valor que devolvió la llamada.", facts: () => [['r', P.r]] },
  args: { text: "Los argumentos. Cada parámetro empieza como una copia de su argumento: llamada por valor.", facts: () => [['base', P.args[0]], ['exponent', P.args[1]]] },
  ret: { text: "El valor de retorno, del tipo de retorno del método, double.", facts: () => [['Math.pow(' + P.base + ', ' + P.exp + ')', P.r]] },
  range: { text: "El rango de Math.random(), estirado por la multiplicación, cortado por (int) en números enteros y desplazado por la suma.", facts: () => [['Math.random()', "0.0 ≤ x < 1.0"], [`* ${RD.n}`, `0.0 ≤ x < ${RD.n}.0`], ['(int)', `0 … ${RD.n - 1}`], [`+ ${RD.lo}`, `${RD.lo} … ${RD.lo + RD.n - 1}`]] },
  bars: { text: `${RD.k} tiradas. Cada valor recibe una parte igual del rango, así que todos son igualmente probables.`, facts: s => M.rollCounts(M.randAt(M.U(s, 'random')).drop).map((n, i) => [`${i + RD.lo}`, n]) },
  roll: { text: "Una tirada: un double aleatorio, llevado por la expresión hasta su int.", facts: () => [["probabilidad de cada valor", `1 entre ${RD.n}`]] },
  class: { text: "La clase: un plano que nombra los atributos que tiene todo Book y los comportamientos que todo Book puede hacer. Hipotética.", facts: () => [['attributes', "title, pages"], ['behaviors', 'getTitle(), getPages()']] },
  objclass: { text: "Object, la superclase de toda clase en Java.", facts: () => [["Book es una", "subclase de Object"]] },
  instances: { text: "Objetos: instancias de Book, cada una con sus propios valores de atributos.", facts: () => M.BOOKS.map((b, i) => [`object ${i + 1}`, `"${b.title}", ${b.pages}`]) },
  nvars: { text: "Variables de referencia de tipo Book: b guardará una referencia; c guarda null.", facts: () => [['b', "una referencia"], ['c', 'null']] },
  nobj: { text: "El objeto que creó new. El constructor fijó sus atributos a partir de sus parámetros.", facts: () => [['title', `"${B0.title}"`], ['pages', B0.pages]] },
  nref: { text: "La referencia al nuevo objeto, guardada en b al final de todo.", facts: () => [['b', "→ el objeto Book"]] },
  nargs: { text: "Los argumentos del constructor, copiados en sus parámetros en orden: un String y luego un int.", facts: () => [['signature', 'Book(String, int)']] },
  cvars: { text: "b se refiere a un Book; c es null.", facts: () => [['b', "→ un Book"], ['c', 'null']] },
  cobj: { text: "El objeto al que se refiere b. Su getPages() responde con sus propias páginas.", facts: () => [['pages', B0.pages]] },
  cref: { text: "La llamada sigue esta flecha hasta el objeto.", facts: () => [['b.getPages()', B0.pages]] },
  p: { text: "p guarda el int que devolvió getPages().", facts: () => [['p', B0.pages]] },
  callpt: { text: "La llamada al método viaja por la referencia. Desde c no hay nada por donde viajar: NullPointerException.", facts: s => { const c = M.callAt(M.U(s, 'call')); return [['call', c.line >= 0 ? M.CALL[c.line] : '—'], ['result', c.npe ? 'NullPointerException' : c.back > 0.98 ? B0.pages : '—']]; } },
  cret: { text: "El int devuelto, copiado en p.", facts: () => [['value', B0.pages]] },
  svars: { text: "Las variables String guardan referencias, no caracteres.", facts: () => M.CONCAT_RUN.filter((r, i, a) => a.findLastIndex(x => x.v === r.v) === i).map(r => [r.v, `"${r.s}"`]) },
  sobjs: { text: "Objetos String. Cada concatenación creó uno nuevo; ninguno se modificó nunca.", facts: () => M.CONCAT_RUN.map((r, i) => [`object ${i + 1}`, `"${r.s}"`]) },
  srefs: { text: "s se apuntó al nuevo objeto; el anterior no cambia, y ninguna variable de aquí se refiere ya a él.", facts: () => [["s antes", `"${M.CONCAT_RUN[0].s}"`], ["s después", `"${M.CONCAT_RUN[1].s}"`]] },
  chars: { text: `"${M.WORD}": ${M.WORD.length} caracteres en los índices de 0 a ${M.WORD.length - 1}.`, facts: s => { const op = M.SOPS[M.sopAt(M.U(s, 'tiles')).i]; return [['call', op.code], ['returns', op.res]]; } },
  window: { text: "indexOf desliza el texto a lo largo de la cadena y se detiene en el primer lugar donde coincide; si nunca coincide, −1.", facts: () => M.SOPS.filter(o => o.find).map(o => [o.code, o.res]) },
  bounds: { text: "from es el primer índice que se toma; to es el primer índice que se deja fuera.", facts: () => M.SOPS.filter(o => o.from !== undefined).map(o => [o.code, o.res]) },
  cmpvars: { text: "Dos variables String que guardan referencias a dos objetos distintos.", facts: () => [["a == b", CMP.out[2]]] },
  cmpobjs: { text: "Dos objetos con los mismos caracteres. equals compara los caracteres; == compara qué objeto es.", facts: () => [['a.equals(b)', CMP.out[3]], ["a == b", CMP.out[2]]] },
  cmppeach: { text: `compareTo compara carácter por carácter; la primera diferencia decide el orden.`, facts: () => [["primera diferencia", `index ${CMP.diff}`], [`"${CMP.a}".compareTo("${CMP.c}")`, 'positive']] },
  cmprefs: { text: "Las referencias. a == b es true solo cuando ambas flechas apuntan al mismo objeto.", facts: () => [["mismo objeto", 'no']] },
};
