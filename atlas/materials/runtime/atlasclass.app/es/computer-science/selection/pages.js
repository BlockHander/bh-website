// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program is model.js’s own lines and every output its trace, so nothing is typed twice.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const c = s => `<code>${esc(String(s))}</code>`;
const tf = b => b ? 'true' : 'false';
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (x, y, dist = 31, az = -8, el = 6) => ({ target: [x, y, 0], az, el, dist });

const R = M.REL, L = M.LADDER, W = M.WHILE, D = M.DIG_END, G = M.GRID;
const relTable = tbl(['', ...R.bs.map(b => `b = ${b}`)], M.REL_OPS.map(([op, f]) => [c(`a ${op} b`), ...R.bs.map(b => tf(f(R.a, b)))]));
const truthTable = tbl(['a', 'b', ...M.LOGIC.slice(2).map(([n]) => c(n))], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.LOGIC.slice(2).map(([, f]) => tf(f(a, b)))]));
const demTable = tbl(['a', 'b', ...M.DEM.flatMap(d => [c(d.l), c(d.r)])], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.DEM.flatMap(d => [tf(d.fl(a, b)), tf(d.fr(a, b))])]));
const whileTable = tbl(['k', 'sum', c(`k <= ${W.last}`)], M.WHILE_T.at(-1).rows.map(r => [r.k, r.sum, tf(r.c)]));
const forCount = st => M.FOR_COUNT(st);
const digRows = M.DIG_T.filter(t => t.ln === 16).map(t => t.it);
const nBefore = it => Math.trunc(M.DIG.n0 / 10 ** it);
const digTable = tbl(['n', c("n % 10"), c("n / 10")], digRows.map(it => [nBefore(it), nBefore(it) % 10, Math.trunc(nBefore(it) / 10)]));
const nRT = M.RT.show;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Selección e iteración", sub: "if, while y for",
    body: `
      <p class="lede">Un programa ejecuta sus instrucciones una tras otra, en orden. Dos cosas cambian ese orden: la <b>selección</b> elige qué instrucciones se ejecutan, y la <b>iteración</b> vuelve a ejecutar instrucciones.</p>
      <p>El programa de la figura empieza con ${c(`n = ${M.FLOW.n0}`)}. Mientras ${c('n')} no sea 1, divide ${c('n')} a la mitad si es par, o lo triplica y le suma 1 si es impar, y cuenta un paso. El rombo de arriba es la pregunta del ciclo; el de abajo es la del if. La ficha roja es el punto de ejecución, y el código a su lado ilumina la línea que se ejecuta.</p>
      ${pre(M.FLOW_CODE)}
      <p>${c('n')} va ${M.FLOW_SEQ.join(', ')}. La condición del ciclo se revisa ${M.FLOW_TESTS} veces: verdadera ${M.FLOW_STEPS} veces y luego falsa una vez, y el programa imprime ${c(M.FLOW_STEPS)}.</p>
      <p>Este capítulo es la Unidad 2 de AP Computer Science A, el 25–35% de la calificación de opción múltiple: expresiones booleanas e instrucciones if (2.1–2.6), ciclos while y for (2.7–2.8), los algoritmos estándar construidos con ellos (2.9–2.10), ciclos dentro de ciclos (2.11) y el conteo de cuántas veces se ejecuta una instrucción (2.12).</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32), lit: 'token', look: {}, scene: 'flow',
    fig: "Un diagrama de flujo y su código",
  },
  {
    kicker: '2.1', title: "Algoritmos con selección y repetición", sub: "los tres bloques fundamentales",
    body: `
      <p class="lede">Todo algoritmo se construye con tres cosas: <b>secuenciación</b> (pasos en orden), <b>selección</b> (una decisión) y <b>repetición</b> (un ciclo).</p>
      <p>La <b>selección</b> ocurre cuando el camino que sigue un algoritmo depende de una decisión verdadera o falsa. La <b>repetición</b> es un proceso que se repite hasta alcanzar el resultado deseado. Ambas aparecen en las instrucciones de todos los días: “si está lloviendo, lleva un paraguas” es selección; “revuelve hasta que el azúcar se disuelva” es repetición.</p>
      <p>Los algoritmos se pueden escribir con palabras o dibujar como diagrama de flujo: una caja por cada paso, un rombo por cada decisión de verdadero o falso y una flecha que regresa hacia arriba para la repetición. La figura ahora escribe el mismo algoritmo con palabras: “¿n es par?”, “dividirlo a la mitad”, “contar un paso”. El código dice exactamente lo mismo en Java.</p>
      <p>El <b>orden</b> de los pasos cambia el resultado. Estos dos segmentos tienen las mismas instrucciones:</p>
      ${pre(M.ORDER_A)}${pre(M.ORDER_B)}
      <p>El primero deja ${c('x')} en ${M.ORDER.a}; el segundo, en ${M.ORDER.b}. En la figura, contar un paso después del ciclo en lugar de dentro de él imprimiría 1, sin importar cuánto durara el ciclo.</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32, -4), lit: 'chart', look: { words: 1 }, scene: 'flow',
    fig: "El mismo algoritmo, con palabras",
  },
  {
    kicker: '2.2', title: "Expresiones booleanas", sub: "operadores relacionales",
    body: `
      <p class="lede">Una <b>expresión booleana</b> se evalúa a uno de dos valores, ${c('true')} o ${c('false')}. Las más sencillas comparan dos valores con un <b>operador relacional</b>.</p>
      <p>${c('==')} y ${c('!=')} comprueban si dos valores son iguales o distintos. ${c('<')}, ${c('>')}, ${c('<=')} y ${c('>=')} comparan números. Con tipos primitivos como ${c('int')}, ${c('double')} y ${c('boolean')}, ${c('==')} compara los valores reales. Con tipos de referencia compara las referencias: si dos variables se refieren al mismo objeto (2.6).</p>
      <p>En la figura ${c(`a`)} guarda ${R.a} y ${c('b')} toma los valores ${R.bs.join(', ')}. Cada comparación produce un bloque, rojo si es verdadera:</p>
      ${relTable}
      <p>${c('=')} asigna; ${c('==')} compara. Un resultado booleano se puede guardar como cualquier otro valor: ${c("boolean same = a == b;")}</p>`,
    cam: cam(ST.rel - 0.2, 0, 30), lit: 'relres', look: {}, scene: 'rel',
    fig: "Seis comparaciones de a y b",
  },
  {
    kicker: '2.3', title: "Instrucciones if", sub: "selección de una vía y de dos vías",
    body: `
      <p class="lede">Las <b>instrucciones de selección</b> cambian la ejecución secuencial de las instrucciones. Una <b>instrucción if</b> ejecuta distintos segmentos de código según el valor de una expresión booleana.</p>
      <p>Una <b>selección de una vía</b> (un if) tiene un segmento, que se ejecuta solo cuando la condición es verdadera:</p>
      ${pre(M.ONEWAY_CODE)}
      <p>Con ${c(`temp`)} en ${M.IFE.temps[0]} imprime ${M.oneway(M.IFE.temps[0]).map(c).join(' then ')}; en ${M.IFE.temps[1]}, solo ${M.oneway(M.IFE.temps[1]).map(c).join(' ')}. La última línea está después del if, así que siempre se ejecuta.</p>
      <p>Una <b>selección de dos vías</b> (un if-else) tiene dos segmentos: el cuerpo del if cuando la condición es verdadera y el cuerpo del else cuando es falsa. Se ejecuta exactamente uno de ellos.</p>
      ${pre(M.IFE_CODE)}
      <p>La figura envía dos temperaturas por él. En ${M.IFE.temps[0]} la ficha toma el carril verdadero e imprime ${M.IFE_T[0][1].out.map(c).join(' ')}; en ${M.IFE.temps[1]}, el carril falso, ${M.IFE_T[1][1].out.map(c).join(' ')}. Después ambas imprimen ${c('done')}.</p>`,
    cam: cam(ST.ife - 0.2, 0.3, 31), lit: 'ifefork', look: {}, scene: 'ife',
    fig: "Un if-else: un carril o el otro",
  },
  {
    kicker: '2.4', title: "Selección múltiple", sub: "if, else if, else",
    body: `
      <p class="lede">Una <b>selección múltiple</b> (if-else-if) prueba una serie de condiciones en orden. La primera que es verdadera ejecuta su segmento, y <b>no se ejecuta más de uno</b>.</p>
      ${pre(M.LADDER_CODE)}
      <p>La figura deja caer tres calificaciones por la cadena. ${L.scores[0]} no cumple ${c(`score >= ${L.cuts[0]}`)}, cumple ${c(`score >= ${L.cuts[1]}`)} y queda atrapada: calificación ${c(`"${M.grade(L.scores[0])}"`)}. Las condiciones de abajo nunca se revisan. ${L.scores[1]} queda atrapada en la primera compuerta, ${c(`"${M.grade(L.scores[1])}"`)}. ${L.scores[2]} no cumple ninguna de las tres, así que se ejecuta el <b>else</b> final: ${c(`"${M.grade(L.scores[2])}"`)}. Sin un else final, un valor que no cumple ninguna condición no ejecuta ningún segmento.</p>
      <p>Como gana la primera condición verdadera, <b>el orden importa</b>. Si pruebas ${c(`score >= ${L.cuts[2]}`)} primero, ${L.scores[1]} obtiene ${c(`"${M.gradeWrongOrder(L.scores[1])}"`)}: toda calificación de ${L.cuts[2]} o más se detiene en la primera compuerta. Pon primero la prueba más exigente.</p>`,
    cam: cam(ST.ladder - 0.6, -0.1, 32), lit: 'gates', look: {}, scene: 'ladder',
    fig: "Una escalera de condiciones",
  },
  {
    kicker: '2.4', title: "Instrucciones if anidadas", sub: "un if dentro de un if",
    body: `
      <p class="lede">Las <b>instrucciones if anidadas</b> son instrucciones if, if-else o if-else-if dentro de otra instrucción if, if-else o if-else-if.</p>
      ${pre(M.NEST_CODE)}
      <p>La condición interna se evalúa <b>solo si la externa es verdadera</b>. La figura hace pasar a tres personas. La edad ${M.NEST.cases[0][0]} con permiso pasa ambas e imprime ${c(M.NEST_T[0].at(-2).out[0])}. La edad ${M.NEST.cases[1][0]} sin permiso pasa la prueba externa y no cumple la interna: ${c(M.NEST_T[1].at(-2).out[0])}. La edad ${M.NEST.cases[2][0]} no cumple la prueba externa, así que la ficha rodea toda la caja: ${c('hasPermit')} ni siquiera se mira, y solo se imprime ${c('done')}.</p>
      <p>Las llaves deciden a qué if pertenece un else. Aquí el else está dentro de las llaves externas, así que se empareja con ${c("if (hasPermit)")}: alguien menor de ${M.NEST.age} no recibe ningún mensaje sobre un permiso.</p>`,
    cam: cam(ST.nest - 0.3, 0.1, 32), lit: 'inner', look: {}, scene: 'nest',
    fig: "Un if dentro de un if",
  },
  {
    kicker: '2.5', title: "Expresiones booleanas compuestas", sub: "!, && y ||",
    body: `
      <p class="lede">Los <b>operadores lógicos</b> ${c('!')} (no), ${c('&&')} (y) y ${c('||')} (o) combinan expresiones booleanas en una que a su vez es verdadera o falsa.</p>
      <p>${c('!a')} es verdadera cuando ${c('a')} es falsa, y falsa en caso contrario. ${c("a && b")} es verdadera solo cuando ambas son verdaderas. ${c("a || b")} es verdadera cuando ${c('a')} es verdadera, ${c('b')} es verdadera, o ambas. La figura recorre todas las combinaciones, una fila a la vez:</p>
      ${truthTable}
      <p>El orden de precedencia es ${c('!')} primero, luego ${c('&&')} y luego ${c('||')}. Así, con ${c(`a = ${M.PREC.a}`)}, ${c(`b = ${M.PREC.b}`)}, ${c(`c = ${M.PREC.c}`)}, la expresión ${c("!a || b && c")} significa ${c("(!a) || (b && c)")}: ${c(M.PREC.val)}. Agruparla como ${c("(!a || b) && c")} da en cambio ${c(M.PREC.wrong)}. Los paréntesis aclaran el orden.</p>
      <p>Los operadores relacionales van antes que los lógicos, así que ${c("x > 0 && x < 10")} compara primero y combina después: es verdadera para todo ${c('x')} estrictamente entre 0 y 10.</p>`,
    cam: cam(ST.logic, -0.3, 31), lit: 'ops', look: {}, scene: 'logic',
    fig: "La tabla de verdad",
  },
  {
    kicker: '2.5', title: "Evaluación de cortocircuito", sub: "puede que el lado derecho nunca se ejecute",
    body: `
      <p class="lede">Cuando el operando izquierdo de ${c('&&')} o ${c('||')} ya decide el resultado, Java no evalúa el derecho. Esto es la <b>evaluación de cortocircuito</b>.</p>
      <p>${c("false && anything")} es falsa, y ${c("true || anything")} es verdadera, diga lo que diga el lado derecho. Así que el lado derecho se omite. La figura evalúa dos expresiones, primero con ${c(`x = ${M.SHORT.xs[0]}`)} y luego con ${c(`x = ${M.SHORT.xs[1]}`)}:</p>
      ${pre(M.SHORT_EXPR)}
      <p>Con ${c(`x = ${M.SHORT.xs[0]}`)} se ejecutan ambos lados de ambas. ${c(`${M.SHORT.k} / ${M.SHORT.xs[0]}`)} es ${Math.trunc(M.SHORT.k / M.SHORT.xs[0])} (división entera), no más que ${M.SHORT.cut}, así que la primera es ${c(M.SHORT_T[0][0].val)} y la segunda también.</p>
      <p>Con ${c(`x = ${M.SHORT.xs[1]}`)}, ${c("x != 0")} es falsa, así que la primera es ${c(M.SHORT_T[1][0].val)} de inmediato; y ${c("x == 0")} es verdadera, así que la segunda es ${c(M.SHORT_T[1][1].val)} de inmediato. En ninguna se ejecuta ${c(`${M.SHORT.k} / x`)}, lo cual es una suerte: dividir un ${c('int')} entre cero lanza una ${c('ArithmeticException')}.</p>
      <p>Eso convierte al operando izquierdo en una guarda. Escrita al revés, ${c(`${M.SHORT.k} / x > ${M.SHORT.cut} && x != 0`)} divide primero y se cae cuando ${c('x')} es 0.</p>`,
    cam: cam(ST.short + 0.2, 0.1, 31), lit: 'shortR', look: {}, scene: 'short',
    fig: "El lado derecho, omitido",
  },
  {
    kicker: '2.6', title: "Expresiones booleanas equivalentes", sub: "tablas de verdad y leyes de De Morgan",
    body: `
      <p class="lede">Dos expresiones booleanas son <b>equivalentes</b> si se evalúan al mismo valor en todos los casos. Una tabla de verdad, con una fila por cada combinación de entradas, lo puede demostrar.</p>
      <p>Las <b>leyes de De Morgan</b> dan dos equivalencias:</p>
      ${pre(M.DEM.map(d => `${d.l}  es equivalente a  ${d.r}`))}
      <p>Para meter un ${c('!')} dentro de paréntesis, niega cada parte e intercambia ${c('&&')} por ${c('||')}, o ${c('||')} por ${c('&&')}. En la figura cada columna de la segunda expresión se desliza sobre la primera: los colores coinciden en todas las filas.</p>
      ${demTable}
      <p>Olvidar intercambiar el operador lo rompe: ${c("!(a && b)")} y ${c("!a && !b")} difieren en ${M.DEM_WRONG} de las 4 filas. Una comparación negada invierte el operador: ${c("!(x > 5)")} es ${c("x <= 5")}. Así que ${c("!(x >= 1 && x <= 10)")} es equivalente a ${c("x < 1 || x > 10")}.</p>`,
    cam: cam(ST.dem - 0.6, -0.2, 31), lit: 'dem1', look: {}, scene: 'dem',
    fig: "Leyes de De Morgan, apiladas",
  },
  {
    kicker: '2.6', title: "Comparar objetos", sub: "== frente a equals",
    body: `
      <p class="lede">Dos variables distintas pueden guardar referencias al mismo objeto. ${c('==')} y ${c('!=')} sobre referencias preguntan si se refieren al <b>mismo objeto</b>, no si dos objetos tienen el mismo contenido.</p>
      ${pre(M.REFS_CODE)}
      <p>${c("s2 = s1")} copia la referencia, así que ${c('s1')} y ${c('s2')} apuntan a un objeto: ${c("s1 == s2")} es ${c(tf(M.REFS_CMP[0].v))}. ${c('s3')} se refiere a un segundo objeto con las mismas letras: ${c("s1 == s3")} es ${c(tf(M.REFS_CMP[1].v))}.</p>
      <p>Las clases suelen definir un método ${c('equals')} que dice cuándo dos objetos se consideran iguales, normalmente comparando sus atributos. El de ${c("Cuerda")} compara los caracteres, así que ${c('s1.equals(s3)')} es ${c(tf(M.REFS_CMP[2].v))}. Compara cadenas con ${c('equals')}, nunca con ${c('==')}.</p>
      <p>Una referencia se puede comparar con ${c('null')} usando ${c('==')} o ${c('!=')}, para saber si se refiere a algún objeto: ${c("s4 == null")} es ${c(tf(M.REFS_CMP[3].v))}. (Sobrescribir el método ${c('equals')} queda fuera del alcance del curso.)</p>`,
    cam: cam(ST.refs - 0.4, 0.2, 31), lit: 'cmp', look: {}, scene: 'refs',
    fig: "Dos referencias a un objeto",
  },
  {
    kicker: '2.7', title: "Ciclos while", sub: "revisar, ejecutar, revisar de nuevo",
    body: `
      <p class="lede">La <b>iteración</b> es una forma de repetición: una instrucción de iteración repite un segmento de código cero o más veces, mientras su expresión booleana sea verdadera.</p>
      <p>En un <b>ciclo while</b> la expresión booleana se evalúa antes de cada pasada por el cuerpo, incluida la primera. Mientras es verdadera se ejecuta el cuerpo; cuando es falsa el ciclo termina y el programa continúa después de él.</p>
      ${pre(M.WHILE_CODE)}
      <p>Una <b>tabla de rastreo</b> registra las variables cada vez que se revisa la condición. La figura la llena fila por fila:</p>
      ${whileTable}
      <p>La condición se revisa ${M.WHILE_TESTS} veces y el cuerpo se ejecuta ${M.WHILE_BODY} veces: la última revisión es la que da falso. El ciclo termina con ${c(`k = ${M.WHILE_T.at(-1).k}`)}, y se imprime ${c(M.WHILE_SUM)}.</p>`,
    cam: cam(ST.while - 0.4, 0.2, 31), lit: 'trace', look: {}, scene: 'while',
    fig: "Un ciclo while, rastreado",
  },
  {
    kicker: '2.7', title: "Ciclos que fallan", sub: "nunca, para siempre, uno de menos",
    body: `
      <p class="lede">La mayoría de los errores de ciclos son de tres tipos: el ciclo nunca se ejecuta, nunca se detiene, o se ejecuta una vez de más o una de menos.</p>
      <p>Si la expresión booleana es falsa la primera vez, <b>el cuerpo nunca se ejecuta</b>. ${c(M.ERR[0].code[1])} con ${c('k')} en ${M.ERR[0].k0} revisa una vez y sigue adelante (fila de arriba).</p>
      <p>Un <b>ciclo infinito</b> ocurre cuando la expresión booleana siempre se evalúa a verdadera. En la fila de en medio ${c('k')} va ${M.ERR_R[1].ks.slice(0, 5).join(', ')}, … y nunca es 6, así que ${c(M.ERR[1].code[1])} nunca se vuelve falsa. Un ciclo cuyo cuerpo nunca cambia las variables de su condición hace lo mismo.</p>
      <p>Un <b>error por uno (off-by-one)</b> es un ciclo que se ejecuta una vez de más o una de menos. Pensado para imprimir de 1 a ${M.ERR[2].want}, el ciclo de abajo imprime ${c(M.ERR_PRINT)}: ${c(M.ERR[2].code[1])} se detiene antes de ${M.ERR[2].want}. ${c(`k <= ${M.ERR[2].want}`)} lo corrige.</p>
      ${pre(M.ERR[2].code)}
      <p>Revisa un ciclo en sus extremos: la primera pasada, la última pasada y la revisión que lo termina.</p>`,
    cam: cam(ST.err - 0.4, -0.1, 32), lit: 'forever', look: {}, scene: 'err',
    fig: "Nunca, para siempre, uno de menos",
  },
  {
    kicker: '2.8', title: "Ciclos for", sub: "inicialización, expresión booleana, actualización",
    body: `
      <p class="lede">Un <b>ciclo for</b> pone en su encabezado las tres partes de un ciclo de conteo: la <b>inicialización</b>, la <b>expresión booleana</b> y la <b>actualización</b>.</p>
      ${pre(M.FOR_CODE)}
      <p>La inicialización se ejecuta <b>una vez</b>, antes de la primera revisión. La variable que fija es la <b>variable de control del ciclo</b>. La expresión booleana se evalúa justo después de la inicialización, y de nuevo después de cada actualización, hasta que es falsa. En cada pasada la actualización se ejecuta después de todo el cuerpo y antes de la siguiente revisión.</p>
      <p>La ficha de la figura sigue inicialización → revisión → cuerpo → actualización → revisión …. Los conteos bajo cada estación: inicialización ${forCount('init')}, revisión ${forCount('test')}, cuerpo ${forCount('body')}, actualización ${forCount('update')}. Imprime ${M.FOR_T.at(-1).out.map(c).join(', ')}, cada uno en su propia línea.</p>
      <p>Un ciclo for se puede reescribir como un ciclo while equivalente, y al revés:</p>
      ${pre(M.FOR_WHILE)}
      <p>Una diferencia: ${c('i')} declarada en el encabezado del for existe solo dentro del ciclo; declarada antes de un ciclo while, sigue existiendo después.</p>`,
    cam: cam(ST.for - 0.4, 0.2, 31), lit: 'forring', look: {}, scene: 'for',
    fig: "Inicializar, revisar, cuerpo, actualizar",
  },
  {
    kicker: '2.9', title: "Dígitos y divisibilidad", sub: "% 10, / 10 y % k",
    body: `
      <p class="lede">Dos algoritmos estándar usan el operador de residuo: <b>descomponer un entero dígito por dígito</b> y comprobar si un entero es <b>divisible exactamente</b> entre otro.</p>
      <p>Para un ${c("int n")} positivo, ${c("n % 10")} es su último dígito y ${c("n / 10")} (división entera) es ${c('n')} sin ese dígito. Repite hasta que ${c('n')} sea 0:</p>
      ${digTable}
      ${pre(M.DIG_CODE)}
      <p>La figura separa los dígitos de ${M.DIG.n0} de derecha a izquierda, ${M.DIG_DIGITS.slice().reverse().join(', ')}, y cada uno pasa por ${c('d')}.</p>
      <p>${c("a % b == 0")} es verdadera exactamente cuando ${c('a')} es divisible entre ${c('b')}. ${c(`${M.DIV.n} % ${M.DIV.ks[1]}`)} es ${M.DIV.rem[1]}, así que ${M.DIV.n} es divisible entre ${M.DIV.ks[1]}; ${c(`${M.DIV.n} % ${M.DIV.ks[0]}`)} es ${M.DIV.rem[0]}, así que no es divisible entre ${M.DIV.ks[0]}. La misma prueba con 2 separa pares de impares, como hace ${c("d % 2 == 1")} en el ciclo.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32), lit: 'digits', look: {}, scene: 'dig',
    fig: "Separar los dígitos",
  },
  {
    kicker: '2.9', title: "Sumas, promedios, extremos y conteos", sub: "acumular mientras corre el ciclo",
    body: `
      <p class="lede">Tres algoritmos estándar más guardan un valor acumulado en una variable declarada <b>antes</b> del ciclo y actualizada <b>dentro</b> de él: una suma, un mínimo o máximo y un conteo.</p>
      <p>Una <b>suma</b> empieza en 0 y agrega cada valor: ${c("sum += d")}. Para ${M.DIG.n0}, ${c('sum')} termina en ${D.sum}.</p>
      <p>Un <b>promedio</b> es la suma dividida entre cuántos valores hubo. Ojo con la división entera:</p>
      ${pre(M.AVG_CODE)}
      <p>${c('avg')} es ${M.DIG_AVG}; ${c('avgInt')} es ${M.DIG_AVG_INT}, con la fracción descartada. Haz la conversión de tipo antes de dividir, no después.</p>
      <p>Un <b>máximo</b> guarda el valor más grande hasta el momento y lo reemplaza cada vez que llega uno mayor: ${c("if (d > max)")}. Aquí ${c('max')} termina en ${D.max}. Empieza con el primer valor, o con un valor por debajo del cual ningún valor real pueda estar: 0 funciona solo porque los dígitos nunca son negativos; en general usa ${c('Integer.MIN_VALUE')}. Un <b>mínimo</b> es la imagen especular: empieza en ${c('Integer.MAX_VALUE')} y prueba ${c('<')}; el dígito más pequeño es ${M.DIG_MIN}.</p>
      <p>Un <b>conteo</b> de cuántas veces se cumple un criterio empieza en 0 y suma 1 dentro de un if: ${c("if (d % 2 == 1)")} cuenta los dígitos impares, ${D.odd} de ellos.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32, -12), lit: 'acc', look: {}, scene: 'dig',
    fig: "Suma, máximo y conteo",
  },
  {
    kicker: '2.10', title: "Algoritmos con cadenas", sub: "invertir y contar subcadenas",
    body: `
      <p class="lede">Los algoritmos con cadenas recorren un índice a lo largo de una cadena y toman una subcadena en cada posición: para <b>construir una cadena nueva</b>, o para <b>probar o contar subcadenas</b> que tengan cierta propiedad.</p>
      <p>Para <b>invertir</b> una cadena, pon cada carácter delante de lo que ya se ha construido. ${c('substring(i, i + 1)')} es el único carácter en el índice ${c('i')}:</p>
      ${pre(M.REV_CODE)}
      <p>${c('rev')} crece ${M.REV_T.map(t => c(`"${t.rev}"`)).join(', ')}. (${c("rev = rev + word.substring(i, i + 1)")} copiaría la palabra sin cambios.)</p>
      <p>Para <b>contar</b> subcadenas que cumplen un criterio, desliza una ventana a lo largo y prueba cada una:</p>
      ${pre(M.CNT_CODE)}
      <p>La ventana ${c(`substring(i, i + ${M.STR.find.length})`)} mira ${M.CNT_T.map(t => c(`"${t.w}"`)).join(', ')}: ${M.CNT} coinciden, así que ${c('count')} es ${M.CNT}. La última ventana empieza en el índice ${M.CNT_T.at(-1).i}, así que ${c('i')} debe detenerse antes de ${c(`s.length() - ${M.STR.find.length - 1}`)}; un paso más, y ${c(`substring(${M.STR.s.length - M.STR.find.length + 1}, ${M.STR.s.length + 1})`)} se pasa del final y lanza una ${c('StringIndexOutOfBoundsException')}.</p>
      <p>Compara subcadenas con ${c('equals')}. Para <b>saber si</b> alguna subcadena tiene la propiedad, el mismo ciclo puede detenerse en la primera que encuentre, o ${c('indexOf')} devuelve dónde aparece por primera vez una subcadena dada, −1 si no aparece en ningún lado.</p>`,
    cam: cam(ST.str - 0.6, 0.2, 33), lit: 'cnt', look: {}, scene: 'str',
    fig: "Invertir y contar",
  },
  {
    kicker: '2.11', title: "Iteración anidada", sub: "un ciclo dentro de otro ciclo",
    body: `
      <p class="lede">La <b>iteración anidada</b> es un ciclo en el cuerpo de otro ciclo. El ciclo interno ejecuta todas sus iteraciones antes de que el ciclo externo pase a la siguiente.</p>
      ${pre(M.GRID_CODE)}
      <p>Para ${c("r = 0")}, el ciclo interno recorre ${c('c')} de 0 a ${G.cols - 1}; luego ${c('println')} termina la línea, y solo entonces ${c('r')} pasa a valer 1. La figura ilumina la cuadrícula celda por celda, fila tras fila: el cuerpo interno se ejecuta ${G.rows} × ${G.cols} = ${M.GRID_INNER} veces e imprime</p>
      <pre class="code">${M.GRID_OUT.map(l => esc(l.trimEnd())).join('\n')}</pre>
      <p>Los límites del ciclo interno pueden depender de la variable externa. Aquí el ciclo interno se ejecuta ${c("r + 1")} veces, así que las pasadas son ${Array.from({ length: M.TRI.rows }, (_, r) => r + 1).join(', ')}:</p>
      ${pre(M.TRI.code)}
      <p>${c('count')} termina en ${M.TRI.count}, un triángulo en lugar de un rectángulo.</p>`,
    cam: cam(ST.grid - 0.4, 0.4, 31), lit: 'grid', look: {}, scene: 'grid',
    fig: "Una cuadrícula, fila por fila",
  },
  {
    kicker: '2.12', title: "Análisis informal del tiempo de ejecución", sub: "contar cuántas veces se ejecuta una instrucción",
    body: `
      <p class="lede">Un <b>conteo de ejecuciones de una instrucción</b> es el número de veces que esta se ejecuta. Por lo general se obtiene de manera informal, siguiendo unas cuantas pasadas y razonando sobre los ciclos.</p>
      ${pre(M.RT_ONE)}
      <p>Con ${c('i')} de 0 a ${c("n − 1")}, ${c('count++')} se ejecuta ${c('n')} veces. La comprobación ${c("i < n")} se ejecuta ${c("n + 1")} veces: una más, para terminar el ciclo.</p>
      ${pre(M.RT_TWO)}
      <p>Anidado, cada una de las ${c('n')} pasadas externas ejecuta el ciclo interno ${c('n')} veces: ${c('count++')} se ejecuta ${c("n × n")} veces. Para ${c(`n = ${nRT}`)} eso es ${M.countOne(nRT)} contra ${M.countTwo(nRT)}; para ${c(`n = ${M.RT.nMax}`)}, ${M.countOne(M.RT.nMax)} contra ${M.countTwo(M.RT.nMax)}. La figura crece en ambos casos al subir ${c('n')}: al duplicar ${c('n')}, uno se duplica y el otro se cuadruplica.</p>
      <p>Cuenta a partir de los límites del ciclo. ${c("for (int i = 1; i <= n; i++)")} también se ejecuta ${c('n')} veces; ${c("i < n")} empezando en 1 se ejecuta ${c("n − 1")}; un triángulo como el de la última página se ejecuta 1 + 2 + … + ${c('n')} veces. Comparar estos conteos es la manera de decir que un ciclo es más rápido que otro sin cronómetro.</p>`,
    cam: cam(ST.rt - 0.4, 0, 31), lit: 'rttwo', look: {}, scene: 'rt',
    fig: "n contra n × n",
  },
];

// ---------- breakdowns ----------
const step = (T, key, s) => T[M.stepAt(T.length, M.U(s, key)).k];
const caseOf = (Ts, key, s) => M.casesAt(Ts, M.U(s, key), 0.25).j;
export const PLATES = {
  chart: { text: "El algoritmo como diagrama de flujo: los rectángulos son pasos, los rombos son decisiones de verdadero o falso, y la flecha que sube por la izquierda es la repetición.", facts: () => [['decisions', "2 (ciclo, if)"], ["comprobaciones de la condición", M.FLOW_TESTS], ["pasos contados", M.FLOW_STEPS]] },
  token: { text: "El punto de ejecución: una instrucción a la vez, en orden, salvo donde una decisión lo manda por un carril o de regreso arriba por el ciclo.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['at', t.node], ['line', t.ln + 1]]; } },
  flowmem: { text: "Las variables, como cajas que guardan valores. Un valor cambia solo cuando una instrucción le asigna algo.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['n', t.n ?? '—'], ['steps', t.steps ?? '—'], ["n pasa por", M.FLOW_SEQ.join(' → ')]]; } },
  relcells: { text: "Dos variables int. Compararlas lee sus valores y no cambia ninguno.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  relres: { text: "Cada expresión relacional se evalúa a un booleano: rojo para true, sin color para false.", facts: s => { const b = M.relAt(M.U(s, 'rel')).b; return M.REL_OPS.map(([op, f]) => [`a ${esc(op)} b`, tf(f(R.a, b))]); } },
  numline: { text: "Dónde están a (rojo) y b (azul) en la recta numérica: < y > preguntan cuál está más a la izquierda.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  ifefork: { text: "Un if-else: la condición se comprueba una vez, luego se ejecuta exactamente uno de los dos cuerpos, y los dos carriles se reúnen después.", facts: s => { const t = M.IFE.temps[caseOf(M.IFE_T, 'ife', s)]; return [['temp', t], [esc(`temp >= ${M.IFE.cut}`), tf(t >= M.IFE.cut)], ['prints', M.ifeTrace(t).at(-1).out.join(', ')]]; } },
  ifemem: { text: "La variable que lee la condición, y lo que se ha impreso hasta ahora.", facts: () => M.IFE.temps.map(t => [`temp ${t}`, M.ifeTrace(t).at(-1).out.join(', ')]) },
  gates: { text: "Las condiciones, comprobadas de arriba abajo. La primera verdadera atrapa el valor; las de abajo se saltan, nunca se comprueban.", facts: s => { const sc = L.scores[caseOf(M.LADDER_T, 'ladder', s)]; return [['score', sc], ['checked', M.ladderTrace(sc).filter(t => t.cond !== undefined && t.gate < 3).length], ['grade', `"${M.grade(sc)}"`]]; } },
  bins: { text: "Los cuatro segmentos. Se ejecuta a lo más uno; el else se ejecuta solo si ninguna condición fue verdadera.", facts: () => L.scores.map(sc => [`score ${sc}`, `"${M.grade(sc)}"`]) },
  ladmem: { text: "La calificación que se evalúa, y la nota que le asigna la cadena.", facts: () => [['scores', L.scores.join(', ')], [`en el orden equivocado, ${L.scores[1]} recibe`, `"${M.gradeWrongOrder(L.scores[1])}"`]] },
  outer: { text: "El if externo. Cuando su condición es falsa, la ficha rodea todo lo que hay dentro.", facts: s => { const [a] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['age', a], [esc(`age >= ${M.NEST.age}`), tf(a >= M.NEST.age)]]; } },
  inner: { text: "El if-else interno, dentro del cuerpo del externo. Su condición se evalúa solo cuando la condición externa es verdadera.", facts: s => { const [a, p] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['hasPermit', String(p)], ['evaluated', a >= M.NEST.age ? 'yes' : 'no']]; } },
  nestmem: { text: "Las dos variables, y la salida.", facts: () => M.NEST.cases.map((cs, i) => [`age ${cs[0]}, ${cs[1] ? 'permit' : "sin permiso"}`, M.NEST_T[i].at(-1).out.join(', ')]) },
  inputs: { text: "Dos booleanos tienen cuatro combinaciones, así que la tabla tiene cuatro filas.", facts: () => [['rows', M.ROWS.length]] },
  ops: { text: "&amp;&amp; es true solo cuando ambos lo son; || cuando alguno lo es; ! invierte. El rojo es true.", facts: s => { const [a, b] = M.ROWS[Math.min(3, Math.floor(M.U(s, 'logic') * 4))]; return [["a, b", `${a}, ${b}`], ["a &amp;&amp; b", tf(a && b)], ["a || b", tf(a || b)], ['!a', tf(!a)]]; } },
  shortL: { text: "El operando izquierdo siempre se evalúa primero.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["x != 0", tf(M.SHORT_T[j][0].left)], ["x == 0", tf(M.SHORT_T[j][1].left)]]; } },
  shortR: { text: "El operando derecho se ejecuta solo cuando el izquierdo no basta para decidir la respuesta. Saltárselo aquí evita dividir entre cero.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["evaluado en &amp;&amp;", M.SHORT_T[j][0].ran ? 'yes' : 'no'], ["evaluado en ||", M.SHORT_T[j][1].ran ? 'yes' : 'no']]; } },
  shortRes: { text: "El valor de la expresión completa.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return M.SHORT_EXPR.map((e, i) => [esc(e), tf(M.SHORT_T[j][i].val)]); } },
  shortmem: { text: "La variable que prueban ambas expresiones.", facts: () => [['values', M.SHORT.xs.join(', ')]] },
  demab: { text: "Todas las combinaciones de a y b: una tabla de verdad necesita las cuatro.", facts: () => [['rows', 4]] },
  dem1: { text: `${esc(M.DEM[0].l)} y ${esc(M.DEM[0].r)}: iguales en todas las filas, por lo tanto son equivalentes.`, facts: () => [["filas que coinciden", `${M.ROWS.filter(([a, b]) => M.DEM[0].fl(a, b) === M.DEM[0].fr(a, b)).length} de 4`]] },
  dem2: { text: `${esc(M.DEM[1].l)} y ${esc(M.DEM[1].r)}: iguales en todas las filas, por lo tanto son equivalentes.`, facts: () => [["filas que coinciden", `${M.ROWS.filter(([a, b]) => M.DEM[1].fl(a, b) === M.DEM[1].fr(a, b)).length} de 4`]] },
  vars: { text: "Cada variable guarda una referencia (la flecha), o null. s1 y s2 guardan la misma referencia.", facts: () => [["s1, s2", "objeto 1"], ['s3', "objeto 2"], ['s4', 'null']] },
  objs: { text: `Dos objetos String distintos, ambos "${M.REFS.word}". == los distingue; equals no.`, facts: () => [["s1 == s3", tf(M.REFS_CMP[1].v)], ['s1.equals(s3)', tf(M.REFS_CMP[2].v)]] },
  cmp: { text: "== con referencias: ¿el mismo objeto? equals: ¿el mismo contenido?", facts: s => { const C = M.REFS_CMP[M.refsAt(M.U(s, 'refs')).j]; return [[esc(C.e), tf(C.v)]]; } },
  whilemem: { text: "Las variables del ciclo: sum acumula, k cuenta y controla el ciclo.", facts: s => { const t = step(M.WHILE_T, 'while', s); return [['sum', t.sum], ['k', t.k ?? '—']]; } },
  whileout: { text: "El println después del ciclo se ejecuta una vez, cuando la condición por fin es falsa.", facts: () => [['prints', M.WHILE_SUM]] },
  trace: { text: "Una fila cada vez que se comprueba la condición. La última fila es false: el ciclo termina ahí.", facts: () => [['checks', M.WHILE_TESTS], ["el cuerpo se ejecuta", M.WHILE_BODY]] },
  never: { text: "La condición es falsa en la primera comprobación, así que el cuerpo se ejecuta cero veces.", facts: () => [["k al inicio", M.ERR[0].k0], ["el cuerpo se ejecuta", 0]] },
  forever: { text: "k sube de 2 en 2 desde 1, así que nunca vale 6: k != 6 siempre es true y el ciclo nunca termina.", facts: () => [['k', `${M.ERR_R[1].ks.slice(0, 6).join(', ')}, …`]] },
  offby: { text: "k &lt; 5 es false cuando k vale 5, así que 5 nunca se imprime: una pasada de menos.", facts: () => [['prints', M.ERR_PRINT], ['fix', esc(`k <= ${M.ERR[2].want}`)]] },
  forinit: { text: "La inicialización se ejecuta una vez, antes que todo lo demás, y declara la variable de control del ciclo.", facts: () => [['runs', forCount('init')]] },
  forring: { text: "El ciclo: comprobar, cuerpo, actualizar, comprobar otra vez. La actualización viene después de todo el cuerpo.", facts: () => [['checks', forCount('test')], ['body', forCount('body')], ['updates', forCount('update')]] },
  formem: { text: "La variable de control del ciclo, y la salida.", facts: s => { const t = step(M.FOR_T, 'for', s); return [['i', t.i], ['printed', t.out.join(', ') || '—']]; } },
  digits: { text: "n % 10 es el último dígito; n / 10 lo elimina. Repite hasta que n sea 0.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['n', t.n], ['d', t.d ?? '—']]; } },
  acc: { text: "Declaradas antes del ciclo y actualizadas dentro de él: una suma, un máximo y un conteo de dígitos impares.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['sum', t.sum], ['max', t.max], ['odd', t.odd], ['average', `${D.sum} / ${M.DIG_COUNT} = ${M.DIG_AVG}`]]; } },
  rev: { text: "Cada carácter se coloca delante de lo ya construido: el último termina primero.", facts: () => [['word', `"${M.STR.word}"`], ['rev', `"${M.REV}"`]] },
  cnt: { text: "Una ventana de dos letras se desliza; cada vez que su subcadena es igual al objetivo, count aumenta.", facts: () => [['windows', M.CNT_T.length], ['matches', M.CNT]] },
  grid: { text: "Cada fila es una pasada del ciclo externo; cada celda, una pasada del interno. El ciclo interno termina antes de que el externo avance.", facts: s => { const t = step(M.GRID_T, 'grid', s); return [['r', t.r], ['c', Math.min(t.c, G.cols - 1)], ["el cuerpo interno se ejecuta", `${t.inner} of ${M.GRID_INNER}`]]; } },
  gridout: { text: "print se queda en la línea; println la termina después de cada fila.", facts: () => M.GRID_OUT.map((l, r) => [`row ${r}`, l.trimEnd()]) },
  rtone: { text: "Un ciclo: el cuerpo se ejecuta n veces.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ se ejecuta", M.countOne(n)], ["i < n comprobado", M.testsOne(n)]]; } },
  rttwo: { text: "Ciclos anidados: n pasadas de un ciclo de n pasadas, n × n en total.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ se ejecuta", M.countTwo(n)]]; } },
};
