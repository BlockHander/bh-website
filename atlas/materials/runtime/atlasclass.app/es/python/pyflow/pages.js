// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// how many passes a loop made: the times its first body line ran
const passes = (t, line) => t.steps.filter(s => s.line === line && !s.ret).length;
const [dbN, dbSteps] = outLines(T.doubling)[0].split(' ');
const [acTotal, acCount] = outLines(T.accum)[0].split(' ');
const bl = outLines(T.bools);
// a tracing table of the digits loop: n and total after each pass
const digitRows = T.digits.steps.filter(s => s.line === 4).map((s, i) => [String(i + 1), valueOf(s, 'n'), valueOf(s, 'total')]);
const n0 = valueOf(T.digits.steps[0], 'n');
const dbSeq = T.doubling.steps.filter(s => s.line === 3).map(s => valueOf(s, 'n'));
const acSeq = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'total')), acKs = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'k'));
const rows = T.nested.steps.filter(s => s.line === 4).map(s => valueOf(s, 'row'));
const j0 = Number(valueOf(T.jump.steps[0], 'n'));

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Decisiones y ciclos", sub: "if, while y for",
    body: `
      <p class="lede">Las líneas de un programa se ejecutan en orden, una tras otra, hasta que algo cambia el flujo: una <b>condición</b> que decide si se ejecuta un bloque, o un <b>ciclo</b> que ejecuta un bloque una y otra vez.</p>
${pre(T.digits.code)}
${outPre(T.digits)}
<p>La figura lo ejecuta. Mientras <code>n</code> sea mayor que 0, se ejecuta el cuerpo del ciclo: <code>n % 10</code> es el último dígito, que se suma a <code>total</code>, y <code>n //= 10</code> elimina ese dígito. Tras ${passes(T.digits, 3)} pasadas, <code>n</code> es 0, la condición es False, y el programa sigue después del ciclo para imprimir ${outLines(T.digits)[0]}, la suma de los dígitos de ${n0}.</p>
${tbl(['pass', "n después", "total después"], digitRows)}
<p>Una tabla como esta, con una fila por pasada y el valor de cada nombre, es una <b>traza</b>: la forma más segura de ver qué hace un ciclo y de encontrar dónde falla.</p>
<p>Las líneas dentro del ciclo son su <b>cuerpo</b>, marcado por la <b>sangría</b>: Python no tiene llaves, así que la propia sangría indica qué líneas pertenecen al <code>while</code>. La convención es cuatro espacios por nivel. La línea que abre un bloque termina con dos puntos.</p>`,
    cam: cam('digits', -0.4, 0.5), lit: 'digitsF', look: {}, scene: 'digits',
    fig: "Un ciclo, pasada por pasada",
  },
  {
    kicker: '2.1', title: "Condiciones", sub: "comparaciones, and, or, not",
    body: `
      <p class="lede">Una <b>condición</b> es una expresión cuyo valor es <code>True</code> o <code>False</code>. Las comparaciones <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> y <code>&gt;=</code> dan cada una uno de esos valores.</p>
${pre(T.bools.code)}
${outPre(T.bools)}
<p><code>=</code> asigna y <code>==</code> compara: <code>age == 16</code> hace una pregunta, <code>age = 16</code> enlaza un nombre. <code>and</code> es True cuando ambos lados lo son, <code>or</code> cuando al menos uno lo es, y <code>not</code> invierte un valor. <code>not</code> es el que se aplica primero, luego <code>and</code> y después <code>or</code>. Python también permite comparaciones <b>encadenadas</b>: <code>13 &lt;= age &lt;= 19</code> significa <code>13 &lt;= age and age &lt;= 19</code>.</p>
<p><code>and</code> y <code>or</code> hacen <b>cortocircuito</b>: se detienen en cuanto se conoce la respuesta. En la línea 5, <code>age == 16</code> ya es True, así que <code>or</code> nunca evalúa <code>age / 0</code> y no hay ZeroDivisionError: imprime ${bl[3]}. Poner primero la prueba segura (<code>x != 0 and 10 / x &gt; 1</code>) es una protección común. También devuelven el operando que decidió, no siempre True o False: <code>"" or "guest"</code> y <code>0 and 5</code> son ${outLines(T.operands)[0].split(' ').map(code).join(' and ')}.</p>
<p>Cualquier valor puede usarse como condición. Los valores <b>falsy</b> cuentan como False: <code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, la cadena vacía y los contenedores vacíos. Todo lo demás es <b>truthy</b>, incluso la cadena <code>"0"</code>: la última línea imprime ${bl[4]}.</p>`,
    cam: cam('bools', -0.4, 0.5), lit: 'boolsC', look: {}, scene: 'bools',
    fig: "Condiciones",
  },
  {
    kicker: '2.2', title: "if, elif y else", sub: "gana la primera condición verdadera",
    body: `
      <p class="lede"><code>if</code> ejecuta su bloque solo cuando su condición es verdadera. <code>elif</code> (“else if”, o “si no, si”) añade otra prueba, que se intenta solo si todas las de arriba fueron falsas, y <code>else</code> recoge todo lo que quede.</p>
${pre(T.grade.code)}
${outPre(T.grade)}
<p>Las pruebas se ejecutan de arriba abajo, y gana la <b>primera</b> verdadera: se ejecuta su bloque y se omite el resto de la cadena. Una calificación de ${val(T.grade, 'score')} no cumple <code>score &gt;= 90</code>, cumple <code>score &gt;= 80</code> y obtiene ${val(T.grade, 'grade')}; también es al menos 70, pero esa prueba nunca se hace. La figura deja caer cuatro calificaciones por la escalera.</p>
${tbl(['score', "primera prueba verdadera", 'grade'], M.SCORES.map(s => [String(s), M.rungOf(s) < M.CUTS.length ? `<code>score &gt;= ${M.CUTS[M.rungOf(s)][0]}</code>` : "<code>else</code>", `"${M.gradeOf(s)}"`]))}
<p>Por eso importa el orden de las pruebas: con <code>score &gt;= 70</code> primero, toda calificación aprobatoria obtendría una C. Un <code>if</code> no necesita <code>elif</code> ni <code>else</code>; sin <code>else</code>, no se ejecuta nada cuando todas las pruebas son falsas. Las instrucciones <code>if</code> separadas, a diferencia de una cadena <code>elif</code>, se evalúan cada una por su cuenta.</p>`,
    cam: cam('ladder', 0, 0.6), lit: 'rungs', look: {}, scene: 'ladder',
    fig: "Una cadena if / elif / else",
  },
  {
    kicker: '2.3', title: "Ciclos while", sub: "repite hasta que la condición sea falsa",
    body: `
      <p class="lede">Un ciclo <code>while</code> evalúa su condición, ejecuta su cuerpo si la condición es verdadera y vuelve a evaluar. Cuando la prueba es falsa, el programa continúa después del ciclo.</p>
${pre(T.doubling.code)}
${outPre(T.doubling)}
<p><code>n</code> se duplica en cada pasada: ${dbSeq.join(', ')}. Tras ${dbSteps} pasadas es ${dbN}, la prueba <code>n &lt;= 20</code> es falsa y el ciclo termina. El cuerpo nunca se ejecuta con <code>n</code> mayor que 20, pero <code>n</code> puede terminar por encima de ese valor: la prueba se hace solo al inicio de cada pasada.</p>
<p>Cada pasada debe acercarse a hacer falsa la condición. Si nada en el cuerpo cambia <code>n</code>, el ciclo nunca termina: es un <b>ciclo infinito</b> (detén un programa en ejecución con Ctrl-C). Si la condición es falsa desde el principio, el cuerpo se ejecuta cero veces.</p>
<p>Usa <code>while</code> cuando el número de pasadas no se conoce de antemano: hasta que el usuario escriba “quit”, hasta que un valor esté lo bastante cerca, hasta que se acaben los dígitos.</p>`,
    cam: cam('doubling', -0.4, 0.5), lit: 'doublingF', look: {}, scene: 'doubling',
    fig: "Duplicar hasta pasar de 20",
  },
  {
    kicker: '2.4', title: "Ciclos for y range", sub: "una pasada por elemento",
    body: `
      <p class="lede">Un ciclo <code>for</code> ejecuta su cuerpo una vez por cada elemento de una secuencia, enlazando la variable del ciclo a cada uno en turno. <code>range</code> crea una secuencia de enteros para recorrer.</p>
${pre(T.ranges.code)}
${outPre(T.ranges)}
${tbl(['call', 'counts'], [["<code>range(stop)</code>", "0, 1, 2, … hasta stop, sin incluirlo"], ["<code>range(start, stop)</code>", "start, start + 1, … sin incluir stop"], ["<code>range(start, stop, step)</code>", "start, start + step, …, deteniéndose antes de stop; un paso negativo cuenta hacia atrás"]])}
<p>La figura salta por los enteros. <code>stop</code> nunca se incluye, así que <code>range(5)</code> tiene exactamente 5 valores, del 0 al 4, y <code>range(a, b)</code> tiene <code>b - a</code>. ${code('range(2, 11, 3)')} se detiene en 8, porque el siguiente paso, 11, no es menor que 11. Con un paso negativo, <code>range(10, 0, -3)</code> cuenta hacia atrás mientras sea mayor que 0.</p>
${pre(T.chars.code)}
${outPre(T.chars)}
<p>Una cadena también es una secuencia: <code>for ch in "abc"</code> toma sus caracteres en orden. Usa <code>for</code> cuando se conocen las pasadas (cada elemento, o <i>n</i> veces), y <code>while</code> cuando no.</p>`,
    cam: cam('ranges', 0, 0.8), lit: 'ints', look: {}, scene: 'ranges',
    fig: 'range(start, stop, step)',
  },
  {
    kicker: '2.5', title: "Acumular", sub: "un total y una cuenta, construidos pasada por pasada",
    body: `
      <p class="lede">Muchos ciclos construyen una respuesta: un nombre definido antes del ciclo (el <b>acumulador</b>), actualizado en cada pasada y usado después de él.</p>
${pre(T.accum.code)}
${outPre(T.accum)}
<p><code>total</code> y <code>count</code> empiezan en 0. El ciclo recorre <code>k</code> = 1 a 5; el <code>if</code> deja pasar solo los impares, así que <code>total</code> se vuelve ${acSeq.slice(0, -1).join(', ')}, luego ${acTotal} (${acKs.join(' + ')}) y <code>count</code> ${acCount}. La figura muestra cada cambio de nombre conforme ocurre.</p>
<p>El patrón tiene tres partes, y cada error tiene un síntoma clásico. Si olvidas definir el acumulador antes del ciclo, el primer <code>+=</code> lanza un NameError. Si lo defines <i>dentro</i> del ciclo, se reinicia en cada pasada. Si lo imprimes dentro del ciclo, obtienes todos los totales parciales en lugar de la respuesta.</p>
<p>El valor inicial se ajusta a la operación: 0 para una suma o una cuenta, 1 para un producto, <code>""</code> para construir una cadena y el primer elemento (o <code>None</code>) para un máximo.</p>`,
    cam: cam('accum', -0.4, 0.5), lit: 'accumF', look: {}, scene: 'accum',
    fig: "Una suma y una cuenta de números impares",
  },
  {
    kicker: '2.6', title: "Ciclos anidados", sub: "un ciclo dentro de otro ciclo",
    body: `
      <p class="lede">El cuerpo de un ciclo puede contener otro ciclo. El ciclo interno ejecuta todas sus pasadas por cada pasada del externo.</p>
${pre(T.nested.code)}
${outPre(T.nested)}
<p>El ciclo externo asigna a <code>row</code> los valores 1, 2 y 3. Para cada uno, <code>line</code> empieza vacía y el ciclo interno añade una estrella por pasada, <code>row</code> pasadas en total, antes de imprimir la línea. El rango interno depende de la variable externa, lo que forma el triángulo; el cuerpo interno se ejecuta ${rows.join(' + ')} = ${passes(T.nested, 3)} veces en total.</p>
<p>Con rangos fijos, la cuenta se multiplica: un ciclo externo de 10 pasadas alrededor de uno interno de 10 ejecuta el cuerpo interno 100 veces. Ese producto es lo que vuelve lentos los ciclos anidados con muchos datos (capítulo 7).</p>
<p>La sangría muestra a qué ciclo pertenece una línea: <code>print(line)</code> está en el cuerpo del ciclo externo pero no en el del interno, así que se ejecuta una vez por fila.</p>`,
    cam: cam('nested', -0.4, 0.5), lit: 'nestedC', look: {}, scene: 'nested',
    fig: "Un ciclo interno por cada fila",
  },
  {
    kicker: '2.7', title: "break y continue", sub: "salir de un ciclo antes de tiempo",
    body: `
      <p class="lede"><code>continue</code> omite el resto de la pasada actual y sigue con la siguiente. <code>break</code> sale del ciclo de inmediato.</p>
${pre(T.jump.code)}
${outPre(T.jump)}
<p><code>while True</code> nunca se detiene por sí solo: el <code>break</code> es la única salida. ${j0 + 1} es impar pero no múltiplo de 7; ${j0 + 2} es par, así que <code>continue</code> omite la prueba que sigue; ${outLines(T.jump)[0]} es impar y múltiplo de 7, así que <code>break</code> termina el ciclo. Python pasa a la primera línea después del ciclo.</p>
${pre(T.forelse.code)}
${outPre(T.forelse)}
<p>Un ciclo puede tener un bloque <code>else</code>, que se ejecuta solo si el ciclo terminó sin un <code>break</code>. Aquí ningún divisor de 2 a 6 divide a 7, el ciclo se agota y el <code>else</code> informa que 7 es primo. <code>break</code> y <code>continue</code> afectan solo al ciclo más interno en el que están.</p>`,
    cam: cam('jump', -0.4, 0.5), lit: 'jumpF', look: {}, scene: 'jump',
    fig: "Omitir y luego detenerse",
  },
];

const la = s => M.ladderAt(M.U(s, 'ladder')), ra = s => M.rangeAt(M.U(s, 'ranges'));
export const PLATES = {
  ...['digits', 'bools', 'doubling', 'accum', 'nested', 'jump'].reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  rungs: { text: "Las condiciones, evaluadas en orden. La primera que es verdadera decide; las demás nunca se evalúan.", facts: s => [['score', la(s).s], ["primera verdadera", la(s).r < M.CUTS.length ? `score >= ${M.CUTS[la(s).r][0]}` : "ninguna: else"]] },
  links: { text: "Si una prueba es falsa, pasa a la siguiente; si es verdadera, se ejecuta su bloque y la cadena termina.", facts: () => [['tests', M.CUTS.length], ['blocks', M.CUTS.length + 1]] },
  grades: { text: "Los cuatro bloques. Para cualquier calificación se ejecuta exactamente uno.", facts: () => M.SCORES.map(s => [`score ${s}`, `"${M.gradeOf(s)}"`]) },
  score: { text: "La calificación que se evalúa, cayendo hasta la primera condición verdadera.", facts: s => [['score', la(s).s], ['grade', `"${la(s).g}"`]] },
  ints: { text: "Los enteros del 0 al 12, por los que avanza range.", facts: s => [['call', ra(s).R.call], ['values', ra(s).R.vals.join(', ')]] },
  steps: { text: "Cada paso suma step al último valor: hacia adelante si el paso es positivo, hacia atrás si es negativo.", facts: s => [['start', ra(s).R.start], ['step', ra(s).R.step]] },
  stop: { text: "stop: range termina antes de llegar a él, así que nunca es uno de los valores.", facts: s => [['stop', ra(s).R.stop], ['count', ra(s).R.vals.length]] },
};
