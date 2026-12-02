// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { PYTHON } from './traces.js';
import { esc, code, pre, outPre, tbl, outLines, memPlates, errText, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T, F = M.FLOOR, L = M.FL;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const [a17, m17] = F.rows;
const arPrec = outLines(T.arith)[4], [ar6, ar1] = outLines(T.arith2)[0].split(' '), [neg, tower] = outLines(T.arith2)[1].split(' '), flApprox = outLines(T.arith2)[2];
const [flSum, flEq, flClose, flRound, flBig] = outLines(T.floats);
const [stLen, , , stCat] = outLines(T.strings);
const [, inCat, inAdd] = outLines(T.input), typed = val(T.input, 'age').slice(1, -1);
const fmt = outLines(T.format);
const [cv16, cv169, cvNeg] = outLines(T.convert)[0].split(' '), [cvF, cvS] = outLines(T.convert)[1].split(' ');
const specs = T.fspecs.code.map((l, i) => [l.slice(7, -2), outLines(T.fspecs)[i]]);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Valores, nombres y tipos", sub: "con lo que trabaja un programa",
    body: `
      <p class="lede">Un programa trabaja con <b>valores</b>: números, texto, verdadero y falso. En Python todo valor es un <b>objeto</b> con un tipo, y un <b>nombre</b> (una variable) se refiere a un objeto.</p>
${pre(T.names.code, ['', "best se refiere al mismo 42", "un objeto nuevo, 43; best no cambia", '', "dos nombres, una cadena"])}
<p>La figura ejecuta estas líneas. ${code("score = 42")} crea un objeto entero 42 y enlaza el nombre ${code('score')} a él. ${code("best = score")} enlaza un segundo nombre al <i>mismo</i> objeto: no se copia nada. ${code("score = score + 1")} calcula un objeto nuevo, ${val(T.names, 'score')}, y apunta ${code('score')} a él; ${code('best')} sigue refiriéndose a ${val(T.names, 'best')}.</p>
<p>Eso significa <code>=</code> en Python: <b>la asignación enlaza un nombre a un objeto</b>. Nunca cambia el objeto. Los enteros y las cadenas no pueden cambiar en absoluto (son <b>inmutables</b>), así que con ellos la diferencia casi no se nota. Importa con las listas (capítulo 4), donde dos nombres para una lista ven los cambios del otro.</p>
<p>Un nombre son letras, dígitos y guiones bajos, sin empezar con un dígito, y las mayúsculas importan (${code('score')} y ${code("Puntuación")} son nombres distintos). Las palabras clave de Python (${code('if')}, ${code('for')}, ${code('def')}, ${code("Verdadero")} …) no pueden ser nombres. Por convención, los nombres van en minúsculas con guiones bajos: ${code('next_year')}.</p>
<p>Este es el primero de siete capítulos de un primer curso universitario de programación (a menudo llamado CS1), en Python 3: valores y tipos, decisiones y ciclos, funciones, listas, diccionarios y archivos, clases y excepciones, y búsqueda y ordenamiento. Todos los programas de estas páginas se ejecutaron en Python ${PYTHON}, y las figuras reproducen lo que hicieron.</p>`,
    cam: cam('names', 0.4, 1.6, 22), lit: 'namesR', look: {}, scene: 'names',
    fig: "Nombres y objetos",
  },
  {
    kicker: '1.1', title: "Programas y errores", sub: "el intérprete ejecuta una línea a la vez",
    body: `
      <p class="lede">Un programa de Python es un archivo de texto de <b>instrucciones</b>. El <b>intérprete</b> (CPython, el estándar) lee todo el archivo, lo traduce a bytecode y ejecuta las instrucciones en orden, de arriba abajo.</p>
<p>El código se puede escribir en el intérprete una línea a la vez (la <b>consola interactiva</b>, con su indicador <code>&gt;&gt;&gt;</code>), o guardarse como un archivo <code>.py</code> y ejecutarse completo. Todo lo que sigue a un <code>#</code> en una línea es un <b>comentario</b>, para las personas; Python lo ignora.</p>
<p>Los programas fallan de tres maneras.</p>
${pre(T.syntax.code, ['', "falta :"])}
<p>Un <b>error de sintaxis</b> rompe las reglas del lenguaje. Python lo encuentra al leer el archivo, antes de que se ejecute nada: este programa se detiene con un ${code(T.syntax.err.type)} en la línea ${T.syntax.err.line + 1}, y ni siquiera su primera línea se imprime.</p>
${pre(T.crash.code)}
${outPre(T.crash)}
<p>Un <b>error en tiempo de ejecución</b> (una <b>excepción</b>) ocurre mientras el programa se ejecuta. La figura ejecuta este: las líneas anteriores a la línea ${T.crash.err.line + 1} se ejecutan e imprimen, luego dividir entre cero lanza ${code(T.crash.err.type)}, y el programa se detiene con un <b>traceback</b> que nombra la línea y el error. La línea ${T.crash.code.length} nunca se ejecuta. (El capítulo 6 muestra cómo capturar una excepción en su lugar.)</p>
${pre(T.logic.code)}
${outPre(T.logic)}
<p>Un <b>error lógico</b> se ejecuta sin quejas y da la respuesta equivocada: el promedio de 7 y 8 es 7.5, no ${outLines(T.logic)[0]}. La división va antes que la suma (página 1.3), así que esto calculó 7 + 4.0. Solo las <b>pruebas</b>, ejecutar el programa con entradas cuyas respuestas se conocen, encuentran un error lógico.</p>`,
    cam: cam('crash', 0, 0.6), lit: 'crashC', look: {}, scene: 'crash',
    fig: "Una excepción detiene la ejecución",
  },
  {
    kicker: '1.2', title: "Tipos", sub: "int, float, str, bool y None",
    body: `
      <p class="lede">Todo objeto tiene un <b>tipo</b>, que decide qué valores puede contener y qué se puede hacer con él. <code>type(x)</code> lo nombra.</p>
${tbl(['type', 'values', 'examples'], [["<code>int</code>", "números enteros, de cualquier tamaño", '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>float</code>", "números con parte fraccionaria", "<code>7.0</code>, <code>2.5</code>, <code>1e-9</code>"], ["<code>str</code>", "texto: una secuencia de caracteres", "<code>\"7\"</code>, <code>'Ada'</code>, <code>\"\"</code>"], ["<code>bool</code>", "valores de verdad", "<code>True</code>, <code>False</code>"], ["<code>NoneType</code>", "un valor que significa “nada”", "<code>None</code>"]])}
${pre(T.types.code)}
${outPre(T.types)}
<p>Un nombre no tiene un tipo propio; lo tiene el objeto al que se refiere. Python tiene <b>tipado dinámico</b>: un mismo nombre puede referirse ahora a un entero y después a una cadena, y un error de tipo aparece solo cuando se ejecuta una línea que no puede trabajar con el tipo que recibe.</p>
<p><code>n == x</code> compara valores: el entero 7 es igual al flotante 7.0, así que <code>ok</code> es ${val(T.types, 'ok')}. Pero una cadena nunca es igual a un número, así que <code>s == n</code> es ${outLines(T.types)[2]}: <code>"7"</code> es texto que casualmente parece un número.</p>
<p>De aquí en adelante, la figura escribe los valores pequeños (números, cadenas, <code>True</code>, <code>None</code>) directamente en la casilla del nombre que se refiere a ellos, como hacen la mayoría de los diagramas; las listas y otros objetos que pueden cambiar tienen sus propias casillas y flechas.</p>`,
    cam: cam('types', 0, 0.6), lit: 'typesF', look: {}, scene: 'types',
    fig: "Cinco valores, cuatro tipos",
  },
  {
    kicker: '1.3', title: "Aritmética", sub: '/, //, % and **',
    body: `
      <p class="lede">Python tiene siete operadores aritméticos: <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (división), <code>//</code> (división entera), <code>%</code> (residuo) y <code>**</code> (potencia).</p>
${pre(T.arith.code)}
${outPre(T.arith)}
<p><code>/</code> siempre da un flotante, incluso con <code>6 / 3</code> (${ar6}). <code>//</code> cuenta saltos completos: ${code(`17 // 5`)} es ${a17.q}, y <code>%</code> da lo que sobra, ${a17.r}. Juntos siempre cumplen <code>(a // b) * b + a % b == a</code>.</p>
<p>La figura salta por la recta numérica. La división entera redondea <b>hacia abajo</b>, hacia el infinito negativo, no hacia cero: ${code('-17 // 5')} es ${m17.q} (cuatro saltos de 5 a la izquierda llegan a −20, más allá de −17), y el residuo es ${m17.r}, el camino de regreso hasta −17. Java y C darían ${F.trunc} aquí; Python mantiene el signo del residuo igual al del divisor.</p>
<p><b>Precedencia</b>: primero <code>**</code>, luego <code>*</code> <code>/</code> <code>//</code> <code>%</code>, después <code>+</code> <code>-</code>; los de igual nivel van de izquierda a derecha, excepto <code>**</code>, que va de derecha a izquierda (<code>2 ** 3 ** 2</code> es 2<sup>9</sup> = ${tower}). Así, ${code('2 + 3 * 4 ** 2')} es 2 + 3 × 16 = ${arPrec}. Los paréntesis anulan todo eso. Un signo <code>-</code> se aplica después de <code>**</code>: <code>-2 ** 2</code> es ${neg.replace('-', '−')}.</p>
<p>Un entero y un flotante juntos dan un flotante (<code>1 + 2.0</code> es ${ar1}). <code>x += 1</code> es una forma corta de <code>x = x + 1</code>, y lo mismo vale para <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code> y <code>**=</code>.</p>`,
    cam: cam('floor', 0, 0.4), lit: 'rem', look: {}, scene: 'floor',
    fig: "División entera",
  },
  {
    kicker: '1.4', title: "Flotantes y enteros", sub: "cercano, y exacto",
    body: `
      <p class="lede">Un <b>flotante</b> se almacena en 64 bits como una fracción binaria (un double IEEE 754): unos 15 a 17 dígitos significativos. La mayoría de las fracciones decimales, como 0.1, no tienen una forma binaria exacta, así que un flotante es la más cercana que existe.</p>
${pre(T.floats.code)}
${outPre(T.floats)}
<p>La figura suma 0.1 y 0.2 en la recta numérica y luego amplía el lugar donde cae la suma. Cerca de 0.3, los doubles están separados por 2<sup>${L.gapExp}</sup> ≈ ${L.gap.toPrecision(3)}. El número real 0.3 cae entre dos de ellos y se almacena como el menor, ${M.exact(L.near, 20)}…; los errores de redondeo de 0.1 y 0.2 llevan la suma al ${L.isNext ? "el siguiente" : 'other'}, ${M.exact(L.sum, 20)}…, que se imprime como ${flSum}.</p>
<p>Así, ${code('0.1 + 0.2 == 0.3')} es ${flEq}. Nunca pruebes flotantes con <code>==</code>: prueba si están cerca (${code("abs(total - 0.3) < 1e-9")} es ${flClose}, igual que <code>math.isclose(total, 0.3)</code>), y redondea solo para mostrar: ${code('round(total, 2)')} da ${flRound}. (<code>round</code> manda una mitad exacta al vecino par: <code>round(2.5)</code>, <code>round(3.5)</code> y <code>round(-2.5)</code> son ${outLines(T.rounding)[0].split(' ').map(v => v.replace('-', '−')).join(', ')}.)</p>
<p>Los enteros no tienen tal límite: Python conserva todos los dígitos, sean cuantos sean. ${code('2 ** 100')} es ${flBig}, exactamente. (Un flotante solo puede acercarse: <code>2.0 ** 100</code> se imprime como ${code(flApprox)}, ${flApprox.split('e')[0].replace('.', '').length} de esos ${flBig.length} dígitos.)</p>`,
    cam: cam('floats', 0, 0.2), lit: 'grid', look: {}, scene: 'floats',
    fig: "0.1 + 0.2, ampliado",
  },
  {
    kicker: '1.5', title: "Cuerdas", sub: "caracteres en orden, indexados desde ambos extremos",
    body: `
      <p class="lede">Una <b>cadena</b> (<code>str</code>) es una secuencia de caracteres, escrita entre comillas simples o dobles: <code>'Ada'</code> y <code>"Ada"</code> son la misma cadena.</p>
${pre(T.strings.code)}
${outPre(T.strings)}
<p><code>len(word)</code> es el número de caracteres, ${stLen}. Cada carácter tiene un <b>índice</b>, contado desde 0 al frente, así que el último está en <code>len(word) - 1</code>. Un índice negativo cuenta desde atrás: <code>word[-1]</code> es el último carácter. <code>word[i]</code> da una cadena nueva de un carácter (Python no tiene un tipo carácter aparte).</p>
<p><code>+</code> une dos cadenas (<b>concatenación</b>) y <code>*</code> repite una: ${code("word + \"!\" * 3")} es ${stCat} (primero <code>*</code>, como en aritmética). Mezclar una cadena y un número con <code>+</code> es un error: <code>"Age: " + 16</code> lanza un <code>TypeError</code>; convierte primero, con <code>str(16)</code>.</p>
<p>Las cadenas son <b>inmutables</b>: ninguna operación cambia un objeto cadena. La última línea lo intenta, y Python se niega: <i>${esc(errText(T.strings))}</i>. Toda operación con cadenas (el capítulo 4 tiene muchas más) crea una cadena nueva. Un índice más allá del final, como <code>word[6]</code>, lanza un <code>IndexError</code>.</p>`,
    cam: cam('tiles', 0, 0.4), lit: 'chars', look: {}, scene: 'tiles',
    fig: "Índices desde ambos extremos",
  },
  {
    kicker: '1.6', title: "Entrada y conversión", sub: "input() siempre da una cadena",
    body: `
      <p class="lede"><code>input(prompt)</code> imprime el mensaje, espera a que el usuario escriba una línea y pulse Enter, y devuelve lo que se escribió, como una <b>cadena</b>, sin el salto de línea.</p>
${pre(T.input.code)}
<p>El usuario escribió ${code(typed)}:</p>
${outPre(T.input)}
<p><code>age</code> se refiere a la cadena ${val(T.input, 'age')}, no al número, así que <code>age + "1"</code> une dos cadenas: ${inCat}. Para hacer aritmética, convierte primero: <code>int(age)</code> es el entero ${typed}, y ${code("int(age) + 1")} es ${inAdd}.</p>
${tbl(['call', 'gives', 'example'], [["<code>int(x)</code>", "un int", `<code>int("16")</code> es ${cv16}; <code>int(16.9)</code> es ${cv169} e <code>int(-16.9)</code> es ${cvNeg.replace('-', '−')} (descarta la fracción)`], ["<code>float(x)</code>", "un flotante", `<code>float("2.5")</code> es ${cvF}`], ["<code>str(x)</code>", "una cadena", `<code>str(16)</code> es <code>${esc(cvS)}</code>`]])}
<p>Una cadena que no parece el número pedido no se puede convertir: <code>int("16.5")</code> e <code>int("sixteen")</code> lanzan un <code>ValueError</code>. Un programa real revisa lo que escribió el usuario, o captura el error (capítulo 6).</p>`,
    cam: cam('input', 0, 0.6), lit: 'inputC', look: {}, scene: 'input',
    fig: "Lo que devuelve input()",
  },
  {
    kicker: '1.7', title: "Impresión y f-strings", sub: "sep, end y especificaciones de formato",
    body: `
      <p class="lede"><code>print</code> escribe sus argumentos en la consola, separados por un espacio y seguidos de un salto de línea. <code>sep=</code> y <code>end=</code> cambian esas dos cosas.</p>
${pre(T.format.code)}
${outPre(T.format)}
<p>${code('print(name, score)')} pone un espacio entre ellos. Con ${code("sep=\" | \"")}, esa cadena va entre ellos en su lugar. ${code("end=\" \"")} termina la línea con un espacio en vez de un salto de línea, así que el siguiente <code>print</code> continúa en la misma línea: ${fmt[2]}.</p>
<p>Una <b>f-string</b>, una cadena con una <code>f</code> antes de la comilla de apertura, pone en el texto el valor de cada expresión entre llaves. Después de dos puntos viene una <b>especificación de formato</b>: <code>.1f</code> muestra un flotante con un dígito después del punto, redondeado, así que ${val(T.format, 'score')} se muestra como ${fmt[3].split(' ').at(-1)}.</p>
${tbl(['f-string', 'gives'], specs.map(([f, o]) => [code(f), `<code>${esc(o).replace(/ /g, '&nbsp;')}</code>`]))}
<p><code>.3f</code>: tres dígitos después del punto. <code>,</code>: comas entre los millares. <code>.0%</code>: multiplicado por 100, como porcentaje. <code>5d</code>: un entero, de 5 caracteres de ancho, alineado a la derecha.</p>`,
    cam: cam('format', 0, 0.6), lit: 'formatC', look: {}, scene: 'format',
    fig: "La consola",
  },
];

const fl = s => M.floorAt(M.U(s, 'floor')), ft = s => M.floatsAt(M.U(s, 'floats')), ti = s => M.tilesAt(M.U(s, 'tiles'));
export const PLATES = {
  ...memPlates('names', T.names, M.U), ...memPlates('crash', T.crash, M.U), ...memPlates('types', T.types, M.U),
  ...memPlates('input', T.input, M.U), ...memPlates('format', T.format, M.U),
  line: { text: "Los enteros en una recta numérica, numerado uno de cada cinco.", facts: () => [['b', F.b]] },
  hops: { text: `a // b cuenta saltos completos de b desde 0 hacia a, y se detiene en el último que no pasa de a. Si a es negativo, eso es un salto más allá de la parte entera: la división entera redondea hacia abajo.`, facts: s => [[`${fl(s).R.a} // ${F.b}`, fl(s).R.q]] },
  hopper: { text: "El salto que se cuenta.", facts: s => [["saltos hasta ahora", Math.floor(fl(s).hops)]] },
  rem: { text: "a % b: la distancia desde el último salto completo hasta a. Nunca es negativo cuando b es positivo.", facts: () => F.rows.map(R => [`${R.a} % ${F.b}`, R.r]) },
  target: { text: "a, el número que se divide.", facts: s => [['a', fl(s).R.a]] },
  ruler: { text: "La recta numérica de 0 a 0.5.", facts: () => [['0.1 + 0.2', L.sum]] },
  operands: { text: "0.1 y 0.2, cada uno almacenado como el double más cercano a él, ninguno de forma exacta.", facts: () => [["0.1 se almacena como", M.exact(L.a, 22) + '…'], ["0.2 se almacena como", M.exact(L.b, 22) + '…']] },
  grid: { text: `Doubles cercanos a 0.3, ampliados. Cada uno es un número entero sobre una potencia de 2; aquí están separados por 2^${L.gapExp}, y no hay nada entre ellos.`, facts: () => L.grid.map((v, i) => [['below', "0.3 se almacena como", '0.1 + 0.2', 'above'][i], M.exact(v, 20) + '…']) },
  truth: { text: `El número real 0.3, a cerca de ${Math.round(L.truthAt * 100)}% del camino desde el double inferior hasta el superior, así que se redondea al inferior.`, facts: s => [['shown', ft(s).zoom > 0.5 ? 'yes' : "aún no"]] },
  chars: { text: `La cadena "${M.WORD}": ${M.WORD.length} caracteres, índices del 0 al ${M.WORD.length - 1} desde el frente y de −1 a −${M.WORD.length} desde atrás.`, facts: () => [...M.WORD].map((c, i) => [`[${i}] o [${i - M.WORD.length}]`, c]) },
  pointer: { text: "Indexar lee un carácter y lo devuelve como una cadena nueva de longitud 1.", facts: s => [['expression', esc(ti(s).L.code)], ['value', esc(ti(s).L.res)]] },
  assign: { text: "Las cadenas son inmutables: asignar a un índice es un TypeError. Crea una cadena nueva en su lugar, como \"J\" + word[1:].", facts: () => [['error', esc(errText(T.strings))]] },
};
