// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// xs after each line of the methods program, read off the trace (a step holds the values after its line ran)
const mSteps = T.methods.steps;
const methodRows = T.methods.code.slice(1, -1).map((l, i) => [code(l), code(valueOf(mSteps[i + 1], 'xs'))]);
// best after each pass of the max loop: the values best took
const bests = [...new Set(T.maxloop.steps.map(s => valueOf(s, 'best')).filter(v => v !== undefined))];
const lo = outLines(T.listops), so = outLines(T.sortnone), sg = outLines(T.single);
const [fnd, cnt] = outLines(T.strmeth)[2].split(' ');
const sl = i => `${code(M.SLICES[i].text)} is ${code(outLines(T.slices)[i])}`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Listas, tuplas y cadenas", sub: "secuencias, y dos nombres para una lista",
    body: `
      <p class="lede">Una <b>lista</b> guarda una secuencia de valores en orden, escrita entre corchetes. A diferencia de un entero o una cadena, una lista puede <b>cambiar</b>: se pueden añadir, eliminar y reemplazar elementos, y sigue siendo la misma lista.</p>
${pre(T.alias.code)}
${outPre(T.alias)}
<p><code>b = a</code> no copia la lista. Hace que <code>b</code> se refiera al mismo objeto lista que <code>a</code>, así que <code>b.append(4)</code> cambia la única lista que ven ambos nombres: la figura dibuja dos flechas hacia ella. Dos nombres para un mismo objeto son <b>alias</b>.</p>
<p><code>a[:]</code> es una rebanada de la lista completa (página 4.1), que construye una lista nueva con los mismos elementos. <code>c</code> se refiere a esa copia, así que añadirle un 5 no afecta a <code>a</code>. <code>list(a)</code> y <code>a.copy()</code> hacen el mismo tipo de copia.</p>
<p>Una <b>tupla</b> (página 4.4) es una secuencia que no puede cambiar, y una <b>cadena</b> es una secuencia de caracteres que tampoco puede cambiar. Las tres comparten indexación, rebanadas, <code>len</code>, <code>in</code> y <code>for</code>.</p>`,
    cam: cam('alias'), lit: 'aliasR', look: {}, scene: 'alias',
    fig: "Dos nombres, una lista",
  },
  {
    kicker: '4.1', title: "Indexación y rebanadas", sub: "posiciones desde 0, ventanas entre ellas",
    body: `
      <p class="lede">Cada elemento tiene un <b>índice</b>, su posición contada desde 0. <code>nums[0]</code> es el primer elemento y <code>nums[len(nums) - 1]</code> el último; los índices negativos cuentan desde el final, así que <code>nums[-1]</code> también es el último.</p>
${pre(T.slices.code)}
${outPre(T.slices)}
<p>Una <b>rebanada</b> <code>nums[start:stop]</code> es una lista nueva con los elementos desde el índice <code>start</code> hasta <code>stop</code>, sin incluirlo, igual que <code>range</code>. Imagina los índices como postes de una cerca entre los elementos: la figura los dibuja en azul, y la rebanada toma lo que queda entre ellos. Así, ${sl(0)}, ${M.SLICES[0].idx.length} elementos.</p>
${tbl(['slice', 'takes'], [["<code>s[:stop]</code>", "desde el inicio"], ["<code>s[start:]</code>", "hasta el final"], ["<code>s[-k:]</code>", "los últimos k elementos"], ["<code>s[::step]</code>", "cada step-ésimo elemento"], ["<code>s[::-1]</code>", "todos los elementos, al revés"]])}
<p>Un tercer número es el <b>paso</b>: ${sl(4)}. Con un paso negativo, la rebanada va hacia atrás, y ${code('nums[::-1]')} es la lista invertida. La figura numera los elementos en el orden en que la rebanada los toma.</p>
${pre(T.oob.code)}
${outPre(T.oob)}
<p>Una rebanada recorta sus límites a la lista, así que ${code('nums[1:10]')} simplemente se detiene al final. Un índice más allá del final es un error: una lista de 3 tiene los índices 0, 1 y 2.</p>`,
    cam: cam('slices', 0, 0.3), lit: 'list', look: {}, scene: 'slices',
    fig: "Una rebanada entre postes",
  },
  {
    kicker: '4.2', title: "Cambiar una lista", sub: "métodos que la cambian en el lugar",
    body: `
      <p class="lede">Un <b>método</b> es una función que pertenece a un objeto, y se llama con un punto: <code>xs.append(5)</code>. Los métodos de una lista cambian esa lista <b>en el lugar</b>; no se crea una lista nueva.</p>
${pre(T.methods.code)}
${outPre(T.methods)}
${tbl(['line', "xs al final"], methodRows)}
<p><code>append</code> añade al final e <code>insert(i, x)</code> en el índice i, desplazando el resto. Asignar a un índice reemplaza un elemento. <code>pop()</code> elimina el último elemento y lo devuelve, así que <code>last</code> es ${val(T.methods, 'last')}; <code>remove(x)</code> elimina el primer elemento igual a x. <code>sort()</code> pone los elementos en orden.</p>
${pre(T.sortnone.code)}
${outPre(T.sortnone)}
<p>Los métodos que cambian una lista devuelven <code>None</code>, así que <code>print(ys.sort())</code> imprime ${so[0]}, y <code>ys = ys.sort()</code> perdería la lista. La función integrada <code>sorted</code> no toca su argumento y devuelve una lista nueva ordenada.</p>
${pre(T.listops.code)}
${outPre(T.listops)}
<p><code>len</code>, <code>in</code>, <code>sum</code>, <code>min</code> y <code>max</code> funcionan con cualquier lista de números; <code>+</code> y <code>*</code> construyen listas nuevas; <code>index(x)</code> encuentra dónde está x por primera vez.</p>`,
    cam: cam('methods'), lit: 'methodsH', look: {}, scene: 'methods',
    fig: "Una lista, cambiada en el lugar",
  },
  {
    kicker: '4.3', title: "Recorrer una lista", sub: "cada elemento en turno",
    body: `
      <p class="lede"><code>for t in temps</code> enlaza <code>t</code> a cada elemento de la lista en orden. Con un acumulador (página 2.5), un ciclo puede hallar un total, una cuenta o el valor mayor.</p>
${pre(T.maxloop.code)}
${outPre(T.maxloop)}
<p><code>best</code> empieza como el primer elemento, ${bests[0]}. Cada pasada compara la siguiente temperatura con la mejor hasta el momento y se queda con la mayor: <code>best</code> va ${bests.join(', then ')}. La función integrada <code>max(temps)</code> da la misma respuesta; el ciclo es cómo funciona.</p>
<p>Iniciar <code>best</code> en el primer elemento, y no en 0, mantiene correcto el ciclo con una lista de números negativos.</p>
${pre(T.enum.code)}
${outPre(T.enum)}
<p><code>enumerate</code> da cada elemento con su índice, para cuando también importa la posición. Para cambiar los elementos de una lista, recorre sus índices, <code>for i in range(len(xs))</code>, y asigna a <code>xs[i]</code>: asignar a la variable del ciclo solo vuelve a enlazar ese nombre.</p>`,
    cam: cam('maxloop'), lit: 'maxloopF', look: {}, scene: 'maxloop',
    fig: "El mayor hasta ahora",
  },
  {
    kicker: '4.4', title: "Tuplas", sub: "secuencias fijas y desempaquetado",
    body: `
      <p class="lede">Una <b>tupla</b> es una secuencia entre paréntesis que no puede cambiar una vez creada. Sirve para valores que van juntos, como las dos coordenadas de un punto.</p>
${pre(T.tuples.code)}
${outPre(T.tuples)}
<p>El <b>desempaquetado</b> asigna los elementos de una secuencia a varios nombres a la vez: <code>x, y = point</code> da a x ${val(T.tuples, 'x')} y a y ${val(T.tuples, 'y')}. El lado derecho de <code>a, b = b, a</code> es una tupla construida antes de que cambie cualquiera de los nombres, así que los intercambia, sin un nombre temporal. La última línea intenta cambiar la tupla y falla.</p>
${pre(T.single.code)}
${outPre(T.single)}
<p>La coma hace la tupla, no los paréntesis: <code>(5)</code> es solo 5, y una tupla de un elemento es <code>(5,)</code>. Las cadenas también son secuencias, con <code>len</code>, <code>in</code> y rebanadas: <code>"Ada"[::-1]</code> es ${code(sg[1].split(' ')[2])}.</p>
<p>Como una tupla no puede cambiar, puede ser clave de un diccionario (capítulo 5), y una función puede devolver una para dar varios valores: <code>return lo, hi</code>.</p>`,
    cam: cam('tuples'), lit: 'tuplesH', look: {}, scene: 'tuples',
    fig: "Una tupla, desempaquetada",
  },
  {
    kicker: '4.5', title: "Métodos de String", sub: "cada uno crea una cadena nueva",
    body: `
      <p class="lede">Las cadenas no pueden cambiar, así que un método de cadena nunca cambia su cadena: devuelve una nueva. Los métodos se encadenan, y cada uno trabaja con el resultado del anterior.</p>
${pre(T.strmeth.code)}
${outPre(T.strmeth)}
<p><code>strip()</code> elimina los espacios de ambos extremos. <code>split(",")</code> corta una cadena en cada coma y la convierte en una lista de cadenas, y <code>" ".join(...)</code> hace lo contrario, pegando una lista de cadenas con un espacio entre ellas. <code>line</code> nunca cambia; la figura la conserva, y el resultado de cada método es un objeto nuevo.</p>
${tbl(['method', 'returns'], [["<code>s.upper()</code>, <code>s.lower()</code>", "la cadena en mayúsculas o en minúsculas"], ["<code>s.strip()</code>", "sin espacios en los extremos"], ["<code>s.split(sep)</code>", "una lista con las partes entre cada sep"], ["<code>sep.join(parts)</code>", "las partes, pegadas con sep"], ["<code>s.replace(a, b)</code>", "cada a reemplazada por b"], ["<code>s.find(t)</code>", "el índice donde empieza t por primera vez, o −1"], ["<code>s.count(t)</code>", "cuántas veces aparece t"]])}
<p><code>clean.find("Love")</code> es ${fnd}: “Love” empieza en el índice ${fnd}. <code>count("a")</code> es ${cnt}, porque la A mayúscula de “Ada” es un carácter distinto de a.</p>`,
    cam: cam('strmeth'), lit: 'strmethH', look: {}, scene: 'strmeth',
    fig: "Cadenas nuevas, una por una",
  },
  {
    kicker: '4.6', title: "Listas por comprensión", sub: "una lista construida en una sola expresión",
    body: `
      <p class="lede">Una <b>lista por comprensión</b> construye una lista a partir de un ciclo en una línea: <code>[expression for name in sequence if condition]</code>.</p>
${pre(T.comp.code)}
${outPre(T.comp)}
<p><code>evens</code> conserva cada <code>n</code> de <code>nums</code> para la cual <code>n % 2 == 0</code>: ${outLines(T.comp)[0]}. <code>squares</code> no tiene condición y transforma cada valor. La primera comprensión hace lo mismo que este ciclo:</p>
${pre(["evens = []", "for n in nums:", "    if n % 2 == 0:", '        evens.append(n)'])}
<p>Usa una comprensión cuando cada elemento se construye con una sola expresión; cuando el cuerpo necesita varios pasos, un ciclo es más claro.</p>`,
    cam: cam('comp'), lit: 'compH', look: {}, scene: 'comp',
    fig: "Filtrar y luego transformar",
  },
  {
    kicker: '4.7', title: "Listas de listas", sub: "una cuadrícula y una fila compartida",
    body: `
      <p class="lede">Una lista puede contener listas. Una cuadrícula de filas es una lista de listas fila, y <code>grid[r][c]</code> es el elemento de la fila r en la columna c.</p>
${pre(T.grid.code)}
${outPre(T.grid)}
<p>La comprensión ejecuta <code>[0] * 3</code> una vez por fila, así que <code>grid</code> contiene dos listas fila separadas, y <code>grid[0][1] = 5</code> cambia solo la primera.</p>
<p><code>[[0] * 3] * 2</code> es distinto: crea una fila y repite una <i>referencia</i> a ella. Ambas casillas de <code>bad</code> se refieren a la misma lista (las dos flechas de la figura se encuentran), así que asignar <code>bad[0][1]</code> cambia “ambas filas”. Es otra vez el alias, de la primera página del capítulo.</p>
<p>Para recorrer una cuadrícula, anida los ciclos: <code>for row in grid:</code> y dentro <code>for x in row:</code>.</p>`,
    cam: cam('grid', -0.6, 0.8, 30), lit: 'gridR', look: {}, scene: 'grid',
    fig: "Dos filas, o una fila dos veces",
  },
];

const sa = s => M.sliceAt(M.U(s, 'slices'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  list: { text: "La lista nums: seis elementos, cada uno en un índice contado desde 0 (debajo de él), o desde el final con un índice negativo (debajo de ese). Los elementos que toma una rebanada se elevan, numerados en el orden en que los toma.", facts: s => [['slice', sa(s).S.text], ['indices', sa(s).S.idx.join(', ')], ['result', `[${sa(s).S.vals.join(', ')}]`]] },
  posts: { text: "El inicio y el final están entre los elementos, como postes de una cerca: la rebanada toma todo lo que hay entre ellos, así que tiene stop − start elementos.", facts: s => sa(s).S.c === 1 ? [['start', sa(s).S.idx[0]], ['stop', sa(s).S.idx.at(-1) + 1], ['items', sa(s).S.idx.length]] : [['step', sa(s).S.c], ['note', "con un paso, los elementos se numeran en su lugar"]] },
};
