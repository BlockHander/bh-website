// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, output and count comes from model.js, which runs the programs' own text.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a program as the exam sets it; hl: line indices to set in red
const pre = (lines, hl = []) => `<pre class="code">${lines.map((l, i) => hl.includes(i) ? `<span class="r">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const c = s => `<code>${esc(s)}</code>`;
const out = S => c(S.text);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, dx, dy, dist, az = -6, el = 6) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const at = (S, key) => s => M.play(S, M.T(s, key));
const lineNo = st => st.line >= 0 ? `line ${st.line + 1}` : 'finished';
const val = v => v === undefined ? '—' : typeof v === 'string' ? `"${v}"` : M.show(v);
const R = M.ROBOT, R2 = M.ROBOT2, CL = M.CLOCK;
const goalSq = `columna ${R.goal[0] + 1}, fila ${R.goal[1] + 1}`;
const EVEN_IF = ['IF(n MOD 2 = 0)', '{', "  even ← true", '}', 'ELSE', '{', "  even ← false", '}'], EVEN_B = ["even ← (n MOD 2 = 0)"];
const evens = [7, 10].map(n => [n, M.run(["n ← " + n, ...EVEN_IF]).vars.even, M.run(["n ← " + n, ...EVEN_B]).vars.even]);
const SEARCH = ["found ← false", "FOR EACH item IN aList", '{', '  IF(item = target)', '  {', "    found ← true", '  }', '}'];
const CONTRARY = ["PROCEDURE contrary(prog)", '{', '  IF(halts(prog, prog))', '  {', "    REPEAT UNTIL(false)", '    {', '    }', '  }', '}'];
const truth = [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => [p, q, ...["p AND q", "p OR q", "NOT p"].map(e => M.run([`p ← ${p}`, `q ← ${q}`, `r ← ${e}`]).vars.r)]);
const B0 = M.BOOLS, CN = M.CONDS;
const lastBin = M.BIN[M.BIN.length - 1];

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Algoritmos y programación", sub: "el pseudocódigo del examen, ejecutado línea por línea",
    body: `
      <p class="lede">Un <b>algoritmo</b> es un conjunto finito de instrucciones que realizan una tarea específica. Un programa es un algoritmo escrito en un lenguaje de programación, para que una computadora pueda ejecutarlo.</p>
      <p>La figura ejecuta un programa en el pseudocódigo propio del examen. El robot (el triángulo rojo) empieza en el cuadro de la esquina inferior izquierda mirando a la derecha, y debe llegar al cuadro azul de la meta en ${goalSq}. <code>GoalReached()</code> es un procedimiento que devuelve <code>true</code> cuando el robot está en la meta, tal como los problemas del examen definen estos procedimientos.</p>
      ${pre(M.MAZE.lines)}
      <p>En cada vuelta del ciclo, el robot avanza si el cuadro de enfrente está libre, y si no, gira a la izquierda. Comprueba la meta ${M.MAZE_CHECKS} veces, avanza ${M.MAZE_MOVES} cuadros y gira ${M.MAZE_TURNS} veces. La línea roja de la tarjeta es la instrucción que se está ejecutando.</p>
      <p>Tres cosas forman todo algoritmo: la <b>secuencia</b> (pasos en orden), la <b>selección</b> (el <code>IF</code>: qué pasos se ejecutan depende de una condición) y la <b>iteración</b> (el <code>REPEAT</code>: los pasos se ejecutan otra vez). El mismo algoritmo puede escribirse en lenguaje natural, como diagrama, en pseudocódigo o en un lenguaje de programación.</p>
      <p>Los comandos del robot están en la hoja de referencia del examen: <code>MOVE_FORWARD()</code>, <code>ROTATE_LEFT()</code> y <code>ROTATE_RIGHT()</code> (90° sobre su lugar), y <code>CAN_MOVE(direction)</code>, true si el cuadro en esa dirección (izquierda, derecha, adelante o atrás, según hacia dónde mira el robot) está libre. Si se le ordena a un robot moverse a un cuadro bloqueado o fuera de la cuadrícula, se queda donde está y el programa se detiene.</p>
      <p>Este capítulo es la Gran Idea 3 de AP Computer Science Principles, la más grande del examen: <b>30–35%</b> de las preguntas de opción múltiple. La hoja de referencia, con todas las instrucciones usadas aquí, se proporciona en el examen.</p>`,
    cam: cam('maze', -0.65, 0, 23), lit: 'robot', look: {}, scene: 'maze',
    fig: "El robot, controlado por un ciclo",
  },
  {
    kicker: '3.1', title: "Variables y asignación", sub: "un nombre para un valor",
    body: `
      <p class="lede">Una <b>variable</b> es una abstracción dentro de un programa que guarda un valor. Tiene espacio para un solo valor a la vez, aunque ese valor puede ser una lista que contiene muchos.</p>
      <p>El <b>operador de asignación</b> ${c('←')} cambia el valor que representa una variable. ${c("a ← expression")} evalúa la expresión y luego pone una copia del resultado en <code>a</code>. Una variable guarda el valor que se le asignó más recientemente:</p>
      ${pre(M.VARS.lines.slice(0, 4), [1])}
      <p>muestra ${c(M.VARS.out[0])}: la línea 2 copió el valor 1 en <code>b</code>, y cambiar <code>a</code> después no afecta a <code>b</code>.</p>
      <p>El resto del programa intercambia <code>a</code> y <code>b</code>. Necesita una tercera variable: ${c("a ← b")} por sí sola sobrescribiría <code>a</code> antes de guardar su valor. Por eso <code>temp</code> guarda primero una copia. El programa completo muestra ${out(M.VARS)}.</p>
      <p>Los lenguajes de programación ofrecen <b>tipos</b> de datos: números, booleanos, cadenas y listas. Algunos valores se ajustan mejor a un tipo que a otro: un conteo como número, una opción de sí o no como booleano, un código postal como cadena (nunca se suma, y puede empezar con 0).</p>
      <p>Los <b>nombres significativos</b>, como <code>score</code> o <code>canVote</code> en lugar de <code>x</code>, hacen el código más fácil de leer y dicen qué representa cada valor.</p>`,
    cam: cam('vars', 0, 0.2, 21), lit: 'cells', look: {}, scene: 'vars',
    fig: "La asignación copia un valor",
  },
  {
    kicker: '3.2', title: "Listas y abstracción de datos", sub: "muchos valores bajo un solo nombre",
    body: `
      <p class="lede">Una <b>lista</b> es una secuencia ordenada de <b>elementos</b>. Cada elemento tiene un <b>índice</b> único: en el examen, el primer elemento está en el índice 1.</p>
      ${pre(M.LIST.lines)}
      <p>${c(M.LIST.lines[0])} crea una lista de cuatro elementos; ${c("aList ← []")} crearía una vacía. ${c(M.LIST.lines[1])} asigna una <b>copia</b> de la lista, así que cambiar <code>scores[1]</code> después no afecta a <code>copy</code>: el programa muestra ${out(M.LIST)}.</p>
      <p>Los índices van de 1 a la longitud de la lista. Usar cualquier otro índice, como <code>scores[5]</code> aquí, es un error: el programa muestra un mensaje de error y se detiene.</p>
      <p>La <b>abstracción de datos</b> le da un nombre a una colección de datos y separa lo que es (una lista de calificaciones) de los detalles concretos de cómo se almacena. Un programa escrito con la lista <code>scores</code> funciona igual con cuatro calificaciones que con cuatrocientas: es más fácil de desarrollar y mantener que uno con una variable distinta para cada calificación.</p>
      <p>Una lista permite tratar muchos elementos relacionados como un solo valor, y sus elementos pueden ser de tipos distintos. Los lenguajes llaman a las listas de formas distintas, como <b>arreglo</b>.</p>
      <p>Una <b>cadena</b> es una secuencia ordenada de caracteres, con los índices de la misma manera: en <code>"data"</code>, el carácter en el índice 1 es <code>d</code>.</p>`,
    cam: cam('list', -0.2, 0, 22), lit: 'copy', look: {}, scene: 'list',
    fig: "Una lista y su copia",
  },
  {
    kicker: '3.3', title: "Expresiones matemáticas", sub: "secuencia, aritmética y MOD",
    body: `
      <p class="lede">La <b>secuencia</b> es ejecutar cada paso de un algoritmo en el orden en que se dan las instrucciones. Una <b>instrucción de código</b> es una parte del código de un programa que expresa una acción por realizar.</p>
      <p>Una <b>expresión</b> es un valor, una variable, un operador aplicado a valores, o una llamada a un procedimiento que devuelve un valor. Cada expresión se evalúa a un solo valor, siguiendo un orden de operaciones que define el lenguaje.</p>
      <p>Los operadores aritméticos del examen son <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> y <code>MOD</code>. La división da el resultado exacto: ${c(M.EXPR.lines[0].slice(8, -1))} es ${c(M.EXPR.out[0])}. <code>a MOD b</code> es el <b>residuo</b> cuando <code>a</code> se divide entre <code>b</code> (para enteros <code>a</code> ≥ 0 y <code>b</code> &gt; 0).</p>
      <p>La figura cuenta ${CL.a} pasos alrededor de un reloj de ${CL.b} posiciones. Da ${Math.floor(CL.a / CL.b)} vueltas completas y ${CL.a % CL.b} pasos más: ${CL.a} ÷ ${CL.b} = ${M.EXPR.out[0]} vueltas, y la manecilla se detiene en ${M.EXPR.out[1]} = ${CL.a} MOD ${CL.b}.</p>
      ${pre(M.EXPR.lines)}
      <p>El orden de las operaciones es el de las matemáticas, con <code>MOD</code> al mismo nivel que <code>*</code> y <code>/</code>, resueltos de izquierda a derecha. Así que la línea 3 es 3 * 4 = 12, luego 12 MOD 5 = 2, luego 2 + 2: muestra ${c(M.EXPR.out[2])}. Los paréntesis de la línea 4 lo cambian a 20 MOD 5, que es ${c(M.EXPR.out[3])}. El programa muestra ${out(M.EXPR)}.</p>
      <p>El código lo leen personas además de computadoras: los nombres claros, la disposición y los paréntesis hacen más fáciles de seguir los pasos de un algoritmo.</p>`,
    cam: cam('expr', 0, 0.1, 22), lit: 'clock', look: {}, scene: 'expr',
    fig: `${CL.a} pasos alrededor de ${CL.b} posiciones`,
  },
  {
    kicker: '3.4', title: "Cuerdas", sub: "concatenación y subcadenas",
    body: `
      <p class="lede">La <b>concatenación de cadenas</b> une dos o más cadenas de extremo a extremo para formar una cadena nueva. Una <b>subcadena</b> es una parte de una cadena existente.</p>
      <p>La hoja de referencia del examen no tiene procedimientos propios para cadenas, así que una pregunta que usa cadenas describe los que utiliza. Esta página usa dos, definidos como los definiría una pregunta así:</p>
      <ul><li><code>concat(str1, str2)</code> devuelve una sola cadena: <code>str1</code> seguida de <code>str2</code>.</li>
      <li><code>substring(str, start, length)</code> devuelve los <code>length</code> caracteres de <code>str</code> que empiezan en el índice <code>start</code> (el primer carácter está en el índice 1).</li></ul>
      ${pre(M.STR.lines)}
      <p><code>word</code> se convierte en ${c(val(M.STR.vars.word))}. Sus caracteres ${M.SUB.start} a ${M.SUB.start + M.SUB.len - 1} son la subcadena: el programa muestra ${out(M.STR)}.</p>
      <p>La concatenación conserva el orden de sus entradas: <code>concat(second, first)</code> sería ${c(val(M.run(["x ← concat(\"" + M.STR.vars.second + '", "' + M.STR.vars.first + '")']).vars.x))}. Y ninguno de los dos procedimientos cambia <code>first</code>, <code>second</code> ni <code>word</code>: cada uno devuelve una cadena nueva.</p>`,
    cam: cam('str', -0.2, 0, 22), lit: 'tiles', look: {}, scene: 'str',
    fig: "Unidas, y luego separadas",
  },
  {
    kicker: '3.5', title: "Expresiones booleanas", sub: "verdadero o falso",
    body: `
      <p class="lede">Un valor <b>booleano</b> es <code>true</code> o <code>false</code>.</p>
      <p>Los <b>operadores relacionales</b> <code>=</code>, <code>≠</code>, <code>&gt;</code>, <code>&lt;</code>, <code>≥</code> y <code>≤</code> comparan dos variables, expresiones o valores, y se evalúan a un booleano: <code>a = b</code> es <code>true</code> si <code>a</code> y <code>b</code> son iguales, y <code>false</code> en caso contrario.</p>
      <p>Los <b>operadores lógicos</b> combinan booleanos. <code>NOT condition</code> es verdadera si la condición es falsa. <code>condition1 AND condition2</code> es verdadera solo si ambas lo son. <code>condition1 OR condition2</code> es verdadera si alguna lo es, o ambas. Cada operando es una expresión booleana o un solo valor booleano.</p>
      ${tbl(["<code>p</code>", "<code>q</code>", "<code>p AND q</code>", "<code>p OR q</code>", "<code>NOT p</code>"], truth.map(r => r.map(v => `<code>${v}</code>`)))}
      <p>En un país hipotético hay que tener al menos 16 años para manejar y al menos 18 para votar. La figura prueba las edades ${M.AGES.join(', ')}:</p>
      ${pre(M.BOOL_LINES)}
      <p>El programa muestra ${B0.map(b => c(b.out)).join(', ')} para ellas: solo ${B0.filter(b => b.out === 'true').map(b => b.age).join(' and ')} puede manejar pero todavía no votar. <code>INPUT()</code> toma un valor del usuario.</p>`,
    cam: cam('bool', 0.2, 0.2, 23), lit: 'gates', look: {}, scene: 'bool',
    fig: "Comparaciones en una expresión lógica",
  },
  {
    kicker: '3.6–3.7', title: "Condicionales", sub: "IF, ELSE, y uno dentro de otro",
    body: `
      <p class="lede">La <b>selección</b> decide qué partes de un algoritmo se ejecutan, según si una condición es verdadera o falsa.</p>
      <p>Una <b>instrucción condicional</b> (una instrucción if) cambia el flujo secuencial de control. ${c('IF(condition)')} ejecuta su bloque cuando la condición es <code>true</code>, y no hace nada cuando es <code>false</code>. Con un <code>ELSE</code>, el primer bloque se ejecuta cuando la condición es verdadera y el segundo en caso contrario: exactamente uno de los dos.</p>
      <p>Los <b>condicionales anidados</b> son instrucciones condicionales dentro de instrucciones condicionales. Aquí el segundo <code>IF</code> se alcanza solo cuando la primera condición es falsa:</p>
      ${pre(M.COND_LINES)}
      <p>La figura introduce ${CN.map(x => x.temp).join(', ')}. ${CN[0].temp} es mayor que 30: ${c('"' + CN[0].out + '"')}, y el <code>ELSE</code> nunca se ejecuta. ${CN[1].temp} no pasa la primera prueba y sí la segunda: ${c('"' + CN[1].out + '"')}. ${CN[2].temp} no pasa ninguna: ${c('"' + CN[2].out + '"')}.</p>
      <p>El orden de las pruebas importa. Cada entrada sigue un camino y muestra una palabra; leer las condiciones de arriba abajo, como lo hace la computadora, da el resultado.</p>`,
    cam: cam('cond', -0.4, 0.3, 23), lit: 'temp', look: {}, scene: 'cond',
    fig: "Un valor, un camino",
  },
  {
    kicker: '3.8', title: "Iteración", sub: "REPEAT n TIMES y REPEAT UNTIL",
    body: `
      <p class="lede">La <b>iteración</b> es una parte repetida de un algoritmo. Se repite un número fijo de veces, o hasta que se cumple una condición.</p>
      <p>Las instrucciones de iteración cambian el flujo secuencial de control al repetir un bloque de instrucciones cero o más veces. ${c("REPEAT n TIMES")} ejecuta su bloque <code>n</code> veces. ${c("REPEAT UNTIL(condition)")} ejecuta su bloque una y otra vez hasta que la condición es <code>true</code>:</p>
      ${pre(M.ITER.lines)}
      <p>El primer ciclo duplica <code>n</code> tres veces y el programa muestra ${c(M.ITER.out[0])}. El segundo sigue duplicando hasta que <code>n</code> &gt; ${M.ITER_LIMIT}: comprueba la condición antes de cada pasada, ejecuta ${M.ITER.steps.filter(s => s.line === 8).length} pasadas más y muestra ${c(M.ITER.out[1])}.</p>
      <p>En <code>REPEAT UNTIL</code>, la condición se comprueba <b>antes</b> de cada pasada. Si es verdadera desde el principio, el bloque no se ejecuta ni una vez. Si nunca puede llegar a ser verdadera (aquí, si el ciclo multiplicara <code>n</code> por 1), el ciclo nunca termina: es un <b>ciclo infinito</b>.</p>`,
    cam: cam('iter', -0.4, 0, 22), lit: 'nbar', look: {}, scene: 'iter',
    fig: "n duplicándose, contra la línea de parada",
  },
  {
    kicker: '3.9', title: "Desarrollo de algoritmos", sub: "distintas maneras, la misma tarea",
    body: `
      <p class="lede">Los algoritmos pueden escribirse de maneras distintas y aun así realizar la misma tarea. Y algoritmos que se parecen pueden dar resultados distintos.</p>
      <p>La figura ejecuta dos algoritmos lado a lado. Tienen las mismas instrucciones, con dos líneas intercambiadas. A suma antes de mostrar, B muestra antes de sumar: A muestra ${out(M.DEV_A)}, B muestra ${out(M.DEV_B)}.</p>
      <p>Algunas instrucciones condicionales pueden escribirse como expresiones booleanas equivalentes, y al revés. Ambas asignan a <code>even</code> si <code>n</code> es par:</p>
      ${pre(EVEN_IF)}
      ${pre(EVEN_B)}
      <p>(Para <code>n</code> = ${evens.map(([n, a, b]) => `${n}, ambos dan <code>${a}</code>${a === b ? '' : " y <code>" + b + '</code>'}`).join('; for ')}.)</p>
      <p>Pueden desarrollarse distintos algoritmos para resolver el mismo problema. Un algoritmo nuevo puede surgir de una idea, de combinar algoritmos existentes o de modificar uno. Algunos algoritmos existentes que vale la pena conocer: encontrar el máximo o el mínimo de dos o más números; calcular una suma o un promedio; decidir si un entero es divisible entre otro (<code>a MOD b = 0</code>); y encontrar la ruta de un robot por un laberinto.</p>
      <p>Construir a partir de algoritmos correctos ya existentes ahorra tiempo de desarrollo y de pruebas, y hace más fácil encontrar errores: las partes ya se sabe que funcionan.</p>`,
    cam: cam('dev', -0.3, 0.6, 22), lit: 'deva', look: {}, scene: 'dev',
    fig: "Dos líneas intercambiadas, salida distinta",
  },
  {
    kicker: '3.10', title: "Operaciones con listas", sub: "INSERT, APPEND, REMOVE, LENGTH",
    body: `
      <p class="lede">La hoja de referencia del examen da un pequeño conjunto de operaciones con listas. INSERT y REMOVE desplazan los elementos que les siguen, así que los índices siempre van 1, 2, 3 … sin huecos.</p>
      ${tbl(['operation', "qué hace"], [
        [c('aList[i]'), "el elemento en el índice <code>i</code>"],
        [c("x ← aList[i]"), "asigna el elemento en el índice <code>i</code> a <code>x</code>"],
        [c("aList[i] ← x"), "asigna <code>x</code> al elemento en el índice <code>i</code>"],
        [c('INSERT(aList, i, value)'), "desplaza a la derecha los elementos en los índices ≥ <code>i</code>, pone <code>value</code> en <code>i</code>; longitud + 1"],
        [c('APPEND(aList, value)'), "pone <code>value</code> al final; longitud + 1"],
        [c('REMOVE(aList, i)'), "quita el elemento en <code>i</code>, desplaza a la izquierda los elementos siguientes; longitud − 1"],
        [c('LENGTH(aList)'), "el número de elementos que hay ahora en la lista"],
      ])}
      ${pre(M.OPS.lines)}
      <p>Después de la línea 2 la lista es ${c(val(M.OPS.steps[2].vars.pets))}, después de la línea 3 ${c(val(M.OPS.steps[3].vars.pets))}, después de la línea 4 ${c(val(M.OPS.steps[4].vars.pets))}. El programa muestra ${out(M.OPS)}: <code>"bird"</code> pasó del índice 2 al índice 1 cuando se quitó <code>"cat"</code>.</p>
      <p>Cada lenguaje implementa los procedimientos de listas con sus propias reglas de sintaxis; en el examen, son estos.</p>`,
    cam: cam('ops', -0.2, 0.1, 22), lit: 'pets', look: {}, scene: 'ops',
    fig: "Elementos que se desplazan por la lista",
  },
  {
    kicker: '3.10', title: "Recorrer una lista", sub: "FOR EACH y búsqueda lineal",
    body: `
      <p class="lede">Un <b>recorrido</b> accede a los elementos de una lista uno por uno. Un <b>recorrido completo</b> accede a todos los elementos; un <b>recorrido parcial</b>, solo a algunos.</p>
      <p>${c("FOR EACH item IN aList")} asigna cada elemento de la lista a <code>item</code> en orden, del primero al último, y ejecuta su bloque una vez por cada uno. Este encuentra el valor más grande:</p>
      ${pre(M.MAX.lines)}
      <p>El apuntador de la figura es <code>n</code>; <code>max</code> (azul) guarda el más grande hasta el momento, y solo se reemplaza cuando <code>n</code> es mayor. El programa muestra ${out(M.MAX)}. El mismo patrón encuentra un mínimo (con <code>&lt;</code>), o una suma (sumando cada <code>n</code> a un total), y un promedio (la suma dividida entre <code>LENGTH</code>).</p>
      <p>La <b>búsqueda lineal</b> (búsqueda secuencial) revisa cada elemento en orden hasta encontrar el valor que quiere o haberlos revisado todos. Esta está escrita como un recorrido completo, así que los revisa todos de cualquier manera:</p>
      ${pre(SEARCH)}
      <p>Cualquier instrucción de iteración puede recorrer una lista: <code>REPEAT</code> con un índice que cuenta de 1 a <code>LENGTH(aList)</code> también sirve, y puede detenerse a la mitad.</p>`,
    cam: cam('max', -0.6, 0.1, 22), lit: 'pointer', look: {}, scene: 'max',
    fig: "Cada elemento visitado, el más grande guardado",
  },
  {
    kicker: '3.11', title: "Búsqueda binaria", sub: "partir a la mitad, y otra vez a la mitad",
    body: `
      <p class="lede">La <b>búsqueda binaria</b> empieza en la mitad de un conjunto de datos <b>ordenado</b> y descarta la mitad, luego repite con la mitad que queda, hasta encontrar el valor o haber descartado todo.</p>
      <p>La figura busca ${M.TARGET} entre ${M.SORTED.length} números ordenados. ${M.BIN.map((b, i) => `Comprobación ${i + 1}: la mitad de lo que queda es ${b.v}${b.v === M.TARGET ? ", encontrado" : b.v < M.TARGET ? `, demasiado pequeño, así que todo hasta él se descarta` : `, demasiado grande, así que él y todo lo que sigue se descartan`}`).join('. ')}. ${M.BIN.length} comprobaciones; una búsqueda lineal, desde el principio, habría necesitado ${M.LINEAR}.</p>
      <p>Solo funciona porque los datos están <b>ordenados</b>: saber que el valor del medio es demasiado pequeño te dice que toda la mitad izquierda es demasiado pequeña. Con datos sin ordenar, no se puede usar la búsqueda binaria.</p>
      <p>Cada comprobación divide a la mitad lo que queda, así que duplicar los datos agrega solo una comprobación. El máximo de comprobaciones que puede necesitar una búsqueda:</p>
      ${tbl(["elementos ordenados", "máximo de comprobaciones, búsqueda binaria", "máximo de comprobaciones, búsqueda lineal"], M.BIN_TABLE.map(r => [r.n.toLocaleString('en-US'), r.checks, r.n.toLocaleString('en-US')]))}
      <p>Así que la búsqueda binaria suele ser mucho más eficiente que la búsqueda lineal con datos ordenados. (Cómo la implementa un programa en particular queda fuera del curso; la idea, el requisito y el conteo de comprobaciones sí entran.)</p>`,
    cam: cam('bin', 0, 0.4, 22), lit: 'middle', look: {}, scene: 'bin',
    fig: `Se busca ${M.TARGET}`,
  },
  {
    kicker: '3.12', title: "Llamar a procedimientos", sub: "argumentos de entrada, un valor de regreso",
    body: `
      <p class="lede">Un <b>procedimiento</b> es un grupo con nombre de instrucciones de programación que puede tener parámetros y valores de retorno. Los lenguajes también los llaman métodos o funciones.</p>
      <p>Los <b>parámetros</b> son las variables de entrada de un procedimiento. Los <b>argumentos</b> son los valores que se les dan cuando se llama: en ${c('rectArea(3, 4)')}, 3 se asigna a <code>w</code> y 4 a <code>h</code>.</p>
      ${pre(M.CALL.lines)}
      <p>Una llamada <b>interrumpe</b> la secuencia: el programa ejecuta las instrucciones del procedimiento y luego el control regresa al punto justo después de la llamada. ${c('RETURN(expression)')} devuelve el control de inmediato, con el valor de la expresión; ${c("result ← procName(arg1, arg2)")} asigna ese valor. Aquí <code>a</code> pasa a valer ${val(M.CALL.vars.a)}, <code>b</code> pasa a valer ${val(M.CALL.vars.b)}, y el programa muestra ${out(M.CALL)}.</p>
      <p>Un procedimiento puede recibir cero o más argumentos. La hoja de referencia también ofrece dos: ${c('DISPLAY(expression)')} muestra el valor seguido de un espacio, y ${c('INPUT()')} acepta un valor del usuario y lo devuelve.</p>`,
    cam: cam('call', -0.5, 0.1, 22), lit: 'procbox', look: {}, scene: 'call',
    fig: "Entrar al procedimiento y regresar",
  },
  {
    kicker: '3.13', title: "Desarrollo de procedimientos", sub: "abstracción procedimental",
    body: `
      <p class="lede">La <b>abstracción procedimental</b> le da un nombre a un proceso, para poder usarlo sabiendo solo qué hace, no cómo lo hace.</p>
      ${pre(M.MOVEN.lines)}
      <p>${c('moveN(n)')} mueve el robot <code>n</code> cuadros hacia adelante. Con un <b>parámetro</b>, un procedimiento sirve para cualquier distancia: el mismo código mueve el robot 3 cuadros, luego 2. Sin él, el programa repetiría el ciclo cada vez, cambiando solo la cantidad. Una abstracción procedimental extrae las características comunes de ese código para generalizarlo, y reutilizar en lugar de duplicar ayuda a manejar la complejidad. El robot termina en la columna ${M.MOVEN.robot.x + 1}, fila ${M.MOVEN.robot.y + 1}, orientado hacia ${M.DIRNAME[M.MOVEN.robot.dir]}.</p>
      <p>Un problema grande puede resolverse resolviendo subproblemas más pequeños, cada uno con su propio procedimiento. Dividir un programa en subprogramas separados se llama <b>modularidad</b>, y los procedimientos con buenos nombres hacen el código más fácil de leer.</p>
      <p>Como quienes llaman dependen solo de lo que hace un procedimiento, su interior puede cambiarse (para hacerlo más rápido, más eficiente o que use menos almacenamiento) sin avisar a quien lo use, siempre que lo que hace siga igual.</p>
      <p>Un procedimiento se define con ${c("PROCEDURE procName(parameter1, parameter2, …)")} y un bloque; con ${c('RETURN(expression)')} dentro, devuelve un valor. <code>RETURN</code> puede aparecer en cualquier parte del procedimiento, y devuelve el control de inmediato.</p>`,
    cam: cam('proc', -0.5, 0, 23), lit: 'robot2', look: {}, scene: 'proc',
    fig: "Un procedimiento, dos distancias",
  },
  {
    kicker: '3.14', title: "Bibliotecas y API", sub: "código que ya está escrito",
    body: `
      <p class="lede">Una <b>biblioteca de software</b> contiene procedimientos que pueden usarse para crear programas nuevos. Las bibliotecas hacen más sencillo escribir programas complejos.</p>
      <p>El código existente puede venir de dentro de un proyecto (código escrito antes) o de fuera (una biblioteca que escribió alguien más). Una <b>interfaz de programación de aplicaciones (API)</b> es la especificación de cómo se comportan y se pueden usar los procedimientos de una biblioteca: sus nombres, qué reciben y qué devuelven. Su <b>documentación</b> es como un programador aprende ese comportamiento.</p>
      <p>En la figura, una biblioteca hipotética documenta tres procedimientos:</p>
      ${tbl(['procedure', 'documentation'], M.API.map(a => [c(a.name), a.doc]))}
      ${pre(M.LIB_PROG)}
      <p>El programa nunca ve su código, solo la documentación, y muestra ${out(M.LIB)}. Cuando llama a uno, el control se ejecuta dentro de la biblioteca (el libro se levanta) y regresa con un valor.</p>
      <p>Elegir el procedimiento de biblioteca adecuado (uno cuyo comportamiento documentado se ajuste a la tarea) te ahorra escribir, y probar, el código tú mismo.</p>`,
    cam: cam('lib', 0, 0.1, 22), lit: 'shelf', look: {}, scene: 'lib',
    fig: "Un programa y su biblioteca",
  },
  {
    kicker: '3.15–3.16', title: "Valores aleatorios y simulaciones", sub: "RANDOM, y modelos del mundo",
    body: `
      <p class="lede">${c('RANDOM(a, b)')} devuelve un entero aleatorio de <code>a</code> a <code>b</code>, incluyendo ambos, cada uno con la misma probabilidad: <code>RANDOM(1, 3)</code> podría devolver 1, 2 o 3. Así que cada ejecución de un programa que lo usa puede dar un resultado distinto.</p>
      ${pre(M.DICE.lines)}
      <p>La figura lanza un dado ${M.ROLLS} veces y cuenta cada resultado. Una ejecución dio ${M.DICE_COUNTS.map((n, i) => `${n} ${i + 1}s`).join(', ')}: cerca de ${M.ROLLS / 6} cada uno, pero no exactamente, y una segunda ejecución sería distinta.</p>
      <p>Una <b>simulación</b> es una abstracción de un objeto o fenómeno más complejo, hecha con un propósito específico. Representa el estado cambiante del fenómeno con distintos conjuntos de valores, y los generadores de números aleatorios pueden modelar la variabilidad del mundo real.</p>
      <p>Construir una implica quitar detalles y simplificar: un dado simulado nunca se astilla, cae de canto ni rueda fuera de la mesa. Esas decisiones de qué incluir y qué dejar fuera pueden darle a una simulación un <b>sesgo</b>.</p>
      <p>Las simulaciones imitan sucesos reales para sacar conclusiones, sin las restricciones del mundo real. Son más útiles cuando un experimento real es poco práctico: demasiado grande, demasiado pequeño, demasiado rápido, demasiado lento, demasiado caro o demasiado peligroso. Ayudan a formular y afinar hipótesis sobre lo que modelan.</p>`,
    cam: cam('dice', -0.3, 0.1, 22), lit: 'counts', look: {}, scene: 'dice',
    fig: `${M.ROLLS} tiradas de RANDOM(1, 6)`,
  },
  {
    kicker: '3.17', title: "Eficiencia algorítmica", sub: "tiempo razonable y no razonable",
    body: `
      <p class="lede">Un <b>problema</b> es una descripción general de una tarea; una <b>instancia</b> le agrega una entrada específica. Ordenar es un problema; ordenar la lista (2, 3, 1, 7) es una instancia.</p>
      <p>Un <b>problema de decisión</b> tiene una respuesta de sí o no (¿hay una ruta de A a B?). Un <b>problema de optimización</b> pide la mejor de muchas soluciones (¿cuál es la ruta más corta de A a B?).</p>
      <p>La <b>eficiencia</b> estima los recursos de cómputo que usa un algoritmo, en función del tamaño de su entrada. De manera informal, se cuenta cuántas veces se ejecuta una instrucción o un grupo de instrucciones. Distintos algoritmos correctos para el mismo problema pueden tener eficiencias distintas, como la búsqueda lineal y la binaria.</p>
      ${tbl(["tamaño de la entrada <i>n</i>", ...M.GROW.map(g => `${g.name}: ${g.tex} pasos`)], M.GROW_TABLE.map(r => [r.n, ...r.v.map(v => v.toLocaleString('en-US'))]))}
      <p>Los algoritmos cuyo número de pasos crece como un polinomio (constante, <i>n</i>, <i>n</i><sup>2</sup>, <i>n</i><sup>3</sup> …) se ejecutan en un tiempo <b>razonable</b>. El crecimiento exponencial (2<sup><i>n</i></sup>) o factorial es <b>no razonable</b>: cada elemento que se agrega duplica el trabajo, o peor.</p>
      <p>Algunos problemas no pueden resolverse en un tiempo razonable, porque no se conoce un algoritmo eficiente para ellos. Encontrar la ruta más corta por muchas ciudades, visitando cada una una vez, es uno: revisar todas las rutas toma un tiempo no razonable. Entonces se busca una solución aproximada, usando una <b>heurística</b>: un enfoque que da una solución que no está garantizado que sea óptima, y que se usa cuando encontrar la óptima no es práctico.</p>`,
    cam: cam('eff', 0, -0.4, 23), lit: 'grow2', look: {}, scene: 'eff',
    fig: "Pasos contra tamaño de la entrada",
  },
  {
    kicker: '3.18', title: "Problemas indecidibles", sub: "lo que ningún algoritmo puede responder",
    body: `
      <p class="lede">Un <b>problema decidible</b> es un problema de decisión para el cual un algoritmo puede dar una respuesta correcta para toda entrada: “¿el número es par?” es uno (<code>n MOD 2 = 0</code>).</p>
      <p>Un <b>problema indecidible</b> es uno para el cual no se puede construir un algoritmo que siempre dé una respuesta correcta de sí o no. Algunas de sus instancias pueden ser resolubles por un algoritmo, pero ningún algoritmo las resuelve todas.</p>
      <p>El más conocido es el <b>problema de la parada</b>: dado cualquier programa y su entrada, ¿el programa terminará o se ejecutará para siempre? En muchas instancias la respuesta es fácil: ${c(M.HALT[0].name)} termina, y ${c("REPEAT UNTIL(false)")} sin nada que pueda cambiarlo nunca termina.</p>
      <p>Pero supón que algún procedimiento <code>halts(prog, input)</code> siempre respondiera correctamente. Entonces se podría escribir este procedimiento:</p>
      ${pre(CONTRARY)}
      <p>Dale <code>contrary</code> a sí mismo. Si <code>halts</code> dice que termina, se queda en un ciclo para siempre; si <code>halts</code> dice que se ejecuta para siempre, se detiene de inmediato. Cualquier respuesta es incorrecta, así que no puede existir tal <code>halts</code>. El decisor de la figura resuelve los primeros tres programas y no puede responder el cuarto.</p>
      <p>(Saber si un problema dado es indecidible queda fuera del curso; saber que existen esos problemas sí entra.)</p>`,
    cam: cam('halt', 0, 0.3, 21), lit: 'decider', look: {}, scene: 'halt',
    fig: "Un decisor que no puede existir",
  },
];

// the breakdowns: one per assembly; facts read the moment shown
const lineFacts = (S, key) => s => { const st = at(S, key)(s); return [['running', lineNo(st)], ["salida hasta ahora", st.b.out.join(' ') || '—']]; };
export const PLATES = {
  mazecode: { text: "El programa: un ciclo REPEAT UNTIL alrededor de un IF/ELSE. Secuencia, selección e iteración en once líneas.", facts: s => { const st = at(M.MAZE, 'maze')(s); return [['running', lineNo(st)], ["comprobaciones de la meta", M.MAZE_CHECKS], ['moves', M.MAZE_MOVES], ["giros a la izquierda", M.MAZE_TURNS]]; } },
  grid: { text: `Una cuadrícula de ${R.w} × ${R.h}: cuadros libres, cuadros bloqueados (grises) a los que el robot no puede entrar, y la meta (azul).`, facts: () => [['size', `${R.w} × ${R.h}`], ['blocked', R.blocked.length], ['goal', goalSq]] },
  robot: { text: "El robot: mira hacia donde apunta su punta, avanza un cuadro o gira 90° sobre su lugar.", facts: s => { const r = at(M.MAZE, 'maze')(s).a.robot; return [['square', `columna ${r.x + 1}, fila ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  varscode: { text: "Nueve instrucciones, ejecutadas en orden: el ejemplo del propio CED, y luego un intercambio mediante temp.", facts: lineFacts(M.VARS, 'vars') },
  cells: { text: "Cada variable guarda un valor a la vez: el que se le asignó más recientemente. La asignación copia un valor.", facts: s => { const v = at(M.VARS, 'vars')(s).b.vars; return M.VAR_NAMES.map(n => [n, val(v[n])]); } },
  varsout: { text: "DISPLAY muestra un valor seguido de un espacio.", facts: () => [["salida final", M.VARS.text]] },
  listcode: { text: "Una lista, una copia de ella, un elemento cambiado, y luego tres valores mostrados.", facts: lineFacts(M.LIST, 'list') },
  scores: { text: "La lista scores: cuatro elementos en los índices 1 a 4.", facts: s => [['scores', val(at(M.LIST, 'list')(s).b.vars.scores)], ['LENGTH', M.LIST.vars.scores.length]] },
  copy: { text: "A copy ← scores se le asignó una copia, así que cambiar scores[1] no la modificó.", facts: () => [['copy', val(M.LIST.vars.copy)], ['scores', val(M.LIST.vars.scores)]] },
  listout: { text: "Lo que mostraron las tres instrucciones DISPLAY.", facts: () => [['output', M.LIST.text]] },
  exprcode: { text: "Cuatro expresiones, cada una mostrada. MOD tiene la misma precedencia que * y /.", facts: () => M.EXPR.lines.map((l, i) => [l.slice(8, -1), M.EXPR.out[i]]) },
  clock: { text: `Un reloj de ${CL.b} posiciones, de 0 a ${CL.b - 1}. Contar ${CL.a} pasos desde 0 deja la manecilla en ${CL.a} MOD ${CL.b}.`, facts: s => { const k = Math.floor(M.clockAt(M.U(s, 'expr')).ticks); return [['steps', k], ["vueltas completas", Math.floor(k / CL.b)], ['position', k % CL.b]]; } },
  hand: { text: "La manecilla: una posición por paso, de regreso a 0 después de cada vuelta.", facts: () => [[`${CL.a} / ${CL.b}`, M.EXPR.out[0]], [`${CL.a} MOD ${CL.b}`, M.EXPR.out[1]]] },
  strcode: { text: "Dos cadenas unidas con concat, y cuatro caracteres extraídos con substring.", facts: lineFacts(M.STR, 'str') },
  tiles: { text: "Una cadena es una secuencia ordenada de caracteres, con índices desde 1.", facts: () => [['first', val(M.STR.vars.first)], ['second', val(M.STR.vars.second)], ['word', val(M.STR.vars.word)], ['part', val(M.STR.vars.part)]] },
  strout: { text: "Lo que mostró DISPLAY.", facts: () => [['output', M.STR.text]] },
  boolcode: { text: "Dos expresiones relacionales, cada una un booleano, combinadas con NOT y AND.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [['age', b.age], ['canDrive', `${b.drive}`], ['canVote', `${b.vote}`]]; } },
  gates: { text: "La expresión como compuertas: cada comparación da true o false; NOT invierte una; AND necesita ambas.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [["age ≥ 16", `${b.drive}`], ["age ≥ 18", `${b.vote}`], ["NOT canVote", `${!b.vote}`], ['result', b.out]]; } },
  lamp: { text: "Se enciende cuando toda la expresión es verdadera.", facts: () => B0.map(b => [`age ${b.age}`, b.out]) },
  condcode: { text: "Un IF/ELSE con un segundo IF/ELSE anidado en su ELSE.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['input', k.temp], ['running', k.line >= 0 ? `line ${k.line + 1}` : 'finished'], ['displays', `"${k.out}"`]]; } },
  flow: { text: "El mismo programa como diagrama de flujo: cada rombo una condición, cada rectángulo un resultado.", facts: () => CN.map(x => [`temp ${x.temp}`, `"${x.out}"`]) },
  temp: { text: "El valor de entrada, siguiendo el único camino que eligen sus condiciones.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['temp', k.temp], ["temp > 30", `${k.temp > 30}`], ["temp > 15", `${k.temp > 15}`]]; } },
  condout: { text: "Se ejecuta exactamente una de las tres instrucciones DISPLAY.", facts: s => [['output', `"${M.condAt(M.U(s, 'cond')).out}"`]] },
  itercode: { text: "Un ciclo que se ejecuta tres veces, y luego uno que se ejecuta hasta que su condición es verdadera.", facts: lineFacts(M.ITER, 'iter') },
  nbar: { text: "La variable n, como una columna: se duplica en cada pasada.", facts: s => [['n', val(at(M.ITER, 'iter')(s).b.vars.n)]] },
  limit: { text: `La condición de parada: el segundo ciclo termina cuando n > ${M.ITER_LIMIT}, comprobado antes de cada pasada.`, facts: () => [["pasadas del segundo ciclo", M.ITER.steps.filter(s => s.line === 8).length]] },
  iterout: { text: "n después de cada ciclo.", facts: () => [['output', M.ITER.text]] },
  deva: { text: "El algoritmo A suma 2 a x y luego lo muestra.", facts: () => [['output', M.DEV_A.text]] },
  devb: { text: "El algoritmo B muestra x y luego suma 2. Las mismas instrucciones, en distinto orden.", facts: () => [['output', M.DEV_B.text]] },
  xa: { text: "x en el algoritmo A.", facts: s => [['x', val(at(M.DEV_A, 'dev')(s).b.vars.x)]] },
  xb: { text: "x en el algoritmo B.", facts: s => [['x', val(at(M.DEV_B, 'dev')(s).b.vars.x)]] },
  outa: { text: "Salida de A.", facts: () => [['output', M.DEV_A.text]] },
  outb: { text: "Salida de B.", facts: () => [['output', M.DEV_B.text]] },
  opscode: { text: "Una lista construida, modificada con INSERT, APPEND y REMOVE, y luego leída.", facts: lineFacts(M.OPS, 'ops') },
  pets: { text: "Los elementos se desplazan para que los índices siempre vayan de 1 a LENGTH(pets).", facts: s => { const p = at(M.OPS, 'ops')(s).b.vars.pets; return [['pets', val(p)], ['LENGTH', p ? p.length : '—']]; } },
  opsout: { text: "Lo que mostró DISPLAY.", facts: () => [['output', M.OPS.text]] },
  maxcode: { text: "Un recorrido completo: cada elemento comparado con el más grande hasta el momento.", facts: lineFacts(M.MAX, 'max') },
  nums: { text: "La lista que se recorre, del primer elemento al último.", facts: () => [['nums', val(M.MAX.vars.nums)]] },
  maxcells: { text: "n toma cada elemento por turno; max guarda el más grande visto.", facts: s => { const v = at(M.MAX, 'max')(s).b.vars; return [['n', val(v.n)], ['max', val(v.max)]]; } },
  pointer: { text: "FOR EACH n IN nums: el elemento que n tiene ahora.", facts: s => [['n', val(at(M.MAX, 'max')(s).b.vars.n)]] },
  maxout: { text: "El valor más grande.", facts: () => [['output', M.MAX.text]] },
  sorted: { text: "La búsqueda binaria necesita los datos ordenados: así una comparación descarta la mitad.", facts: () => [['elements', M.SORTED.length], ['target', M.TARGET], ["encontrado en el índice", lastBin.mid]] },
  middle: { text: "La mitad de lo que queda, comparada con el objetivo.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['check', b.k + 1], ["índice del medio", b.mid], ['value', b.v]]; } },
  inplay: { text: "La parte de la lista que todavía podría contener el objetivo.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['indices', `${b.lo} to ${b.hi}`], ["elementos restantes", b.hi - b.lo + 1]]; } },
  callcode: { text: "Un procedimiento definido una vez y llamado dos veces; el valor de cada llamada asignado a una variable.", facts: lineFacts(M.CALL, 'call') },
  procbox: { text: "Dentro del procedimiento: los parámetros w y h guardan los argumentos; RETURN devuelve result.", facts: s => { const v = at(M.CALL, 'call')(s).a; return v.depth ? [['w', val(v.vars.w)], ['h', val(v.vars.h)], ['result', val(v.vars.result)]] : [['called', "ahora no"]]; } },
  callout: { text: "a + b.", facts: () => [['a', val(M.CALL.vars.a)], ['b', val(M.CALL.vars.b)], ['output', M.CALL.text]] },
  proccode: { text: "moveN(n): REPEAT n TIMES MOVE_FORWARD(). Llamado con 3, y luego con 2.", facts: s => { const st = at(M.MOVEN, 'proc')(s); return [['running', lineNo(st)], ['n', st.a.depth ? val(st.a.vars.n) : '—']]; } },
  grid2: { text: `Una cuadrícula de ${R2.w} × ${R2.h}; cuadros bloqueados en gris.`, facts: () => [['start', `columna ${R2.x + 1}, fila ${R2.y + 1}, orientado hacia ${M.DIRNAME[R2.dir]}`]] },
  robot2: { text: "El robot, movido por dos llamadas al mismo procedimiento.", facts: s => { const r = at(M.MOVEN, 'proc')(s).a.robot; return [['square', `columna ${r.x + 1}, fila ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  libcode: { text: "El programa: una lista, dos llamadas a la biblioteca.", facts: () => [['output', M.LIB.text]] },
  temps: { text: "La lista pasada a cada procedimiento de la biblioteca como argumento.", facts: () => [['temps', val(M.LIB.vars.temps)]] },
  shelf: { text: "La biblioteca: procedimientos conocidos por su API (nombres, entradas, qué devuelven), con su código fuera de la vista.", facts: () => M.API.map(a => [a.name, a.doc]) },
  libout: { text: "Los valores que devolvió la biblioteca, mostrados.", facts: () => [['output', M.LIB.text]] },
  dicecode: { text: `Una lista de seis conteos y ${M.ROLLS} tiradas, cada una sumando 1 a su conteo.`, facts: s => [["tiradas hasta ahora", at(M.DICE, 'dice')(s).b.out.length || M.DICE.steps.slice(0, at(M.DICE, 'dice')(s).k + 1).filter(x => x.line === 3).length]] },
  die: { text: "RANDOM(1, 6): un entero de 1 a 6, cada uno con la misma probabilidad.", facts: s => [["esta tirada", val(at(M.DICE, 'dice')(s).b.vars.roll)]] },
  counts: { text: "counts[k] es cuántas veces salió k.", facts: s => { const v = at(M.DICE, 'dice')(s).b.vars.counts || []; return v.map((n, i) => [`${i + 1}`, n]); } },
  expect: { text: `A la larga cada número sale unas ${M.ROLLS} ÷ 6 veces en ${M.ROLLS} tiradas; cada ejecución en particular varía.`, facts: () => [["esperado cada uno", M.ROLLS / 6]] },
  grow0: { text: "Revisar cada elemento una vez: los pasos crecen en proporción a n. Polinomial: razonable.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[0]]) },
  grow1: { text: "Comparar cada elemento con cada elemento: n² pasos. Polinomial: razonable.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[1].toLocaleString('en-US')]) },
  grow2: { text: "Probar cada subconjunto: 2ⁿ pasos, que se duplican con cada elemento agregado. Exponencial: no razonable.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[2].toLocaleString('en-US')]) },
  decider: { text: "Un procedimiento que respondería “¿este programa termina con esta entrada?” para todo programa. No puede existir ninguno.", facts: s => { const h = M.haltAt(M.U(s, 'halt')); return [['program', h.name], ['answer', h.halts === null ? "ninguna es correcta" : h.halts ? 'halts' : "se ejecuta para siempre"]]; } },
  belt: { text: "Instancias del problema de la parada: algunas decidibles por sí solas, pero ningún algoritmo las decide todas.", facts: () => M.HALT.map(h => [h.name, h.halts === null ? "ninguna respuesta correcta" : h.halts ? 'halts' : "se ejecuta para siempre"]) },
};
