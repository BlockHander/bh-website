// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// counts after each pass of the word loop
const countRows = T.count.steps.filter(s => s.line === 3).map(s => [code(valueOf(s, 'w')), code(valueOf(s, 'counts'))]);
const [h12, h20, hm3] = outLines(T.hashes)[0].split(' '), mods = outLines(T.hashes)[1].split(' ');
const opsAfter = i => valueOf(T.ops.steps[i], 'ages');
const [fileTotal] = outLines(T.files);
const totals = [...new Set(T.files.steps.map(s => valueOf(s, 'total')))];
const so = outLines(T.setops);
const [, recAvg] = outLines(T.records)[0].split(' ');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Diccionarios, conjuntos y archivos", sub: "buscar cosas por clave",
    body: `
      <p class="lede">Un <b>diccionario</b> (<code>dict</code>) guarda <b>pares clave–valor</b>: le das una clave y te devuelve el valor. Mientras una lista se indexa por posición, un diccionario se indexa por cualquier cosa que pueda ser clave, como una palabra.</p>
${pre(T.count.code)}
${outPre(T.count)}
<p>Contar palabras es el uso clásico. <code>counts.get(w, 0)</code> busca <code>w</code> y da 0 si todavía no está, y <code>counts[w] = … + 1</code> guarda la nueva cuenta bajo esa clave. La figura hace crecer el diccionario pasada tras pasada:</p>
${tbl(['w', "counts al final"], countRows)}
<p>El segundo <code>"the"</code> encuentra su clave ya presente, así que su cuenta sube a 2 en lugar de crear un par nuevo. Las claves de un diccionario son únicas.</p>
<p>Un diccionario encuentra una clave en casi el mismo tiempo sin importar cuántos pares tenga, mientras que buscar en una lista se vuelve más lento al crecer. La siguiente página muestra cómo.</p>`,
    cam: cam('count'), lit: 'countH', look: {}, scene: 'count',
    fig: "Contar palabras",
  },
  {
    kicker: '5.1', title: "Hashing", sub: "cómo encuentra un diccionario una clave",
    body: `
      <p class="lede">Un diccionario guarda sus pares en una <b>tabla hash</b>, una fila de casillas. Para guardar o encontrar una clave, Python calcula el <b>hash</b> de la clave, un número, y lo usa para elegir una casilla, de modo que puede ir directo a ella en vez de buscar.</p>
${pre(T.hashtab.code)}
${outPre(T.hashtab)}
<p>La figura usa una tabla de ${M.SLOTS} casillas y la regla más simple: casilla = hash % ${M.SLOTS}. Para un entero pequeño, el hash es el propio entero (<code>hash(12)</code> es ${h12}, <code>hash(-3)</code> es ${hm3}), así que 12 va a la casilla ${mods[0]}. Pero 20 % ${M.SLOTS} también es ${mods[1]}: una <b>colisión</b>. La figura pasa el 20 a la siguiente casilla libre, ${M.PLACED[1].slot}, y luego el 5 encuentra ocupada su casilla ${mods[2]} y pasa a la ${M.PLACED[2].slot}.</p>
<p>Buscar <code>colors[${M.LOOK}]</code> repite el mismo camino: hash, ir a la casilla ${M.PLACED[2].home}, encontrar ahí una clave distinta, avanzar y encontrar ${M.LOOK}. Con pocas colisiones, son uno o dos pasos sin importar el tamaño de la tabla.</p>
<p>Esta es una imagen simplificada. La tabla real de Python salta a una secuencia revuelta de casillas en lugar de la siguiente, y crece (volviendo a calcular el hash de cada clave) cuando está llena en dos tercios, de modo que las colisiones siguen siendo raras. Las cadenas también tienen hash, calculado a partir de sus caracteres.</p>`,
    cam: cam('hash', -0.4, 0.8), lit: 'table', look: {}, scene: 'hash',
    fig: "Claves que encuentran su casilla",
  },
  {
    kicker: '5.2', title: "Usar un diccionario", sub: "consultar, añadir, cambiar, eliminar",
    body: `
      <p class="lede"><code>d[key]</code> obtiene un valor; <code>d[key] = value</code> añade un par, o reemplaza el valor si la clave ya está; <code>del d[key]</code> elimina uno.</p>
${pre(T.ops.code)}
${outPre(T.ops)}
${tbl(['line', "ages al final"], T.ops.code.slice(1, 4).map((l, i) => [code(l), code(opsAfter(i + 1))]))}
<p><code>ages["Bo"] = 17</code> cambia el valor de Bo; no añade un segundo <code>"Bo"</code>. Pedir con corchetes una clave que no está lanza un <code>KeyError</code>, como hace la última línea.</p>
${pre(T.keyerr.code)}
${outPre(T.keyerr)}
<p><code>get(key, default)</code> da el valor predeterminado en lugar de un error, y <code>get(key)</code> a secas da None. <code>setdefault</code> añade el par solo si falta la clave. <code>key in d</code> comprueba una clave, no un valor.</p>`,
    cam: cam('ops'), lit: 'opsH', look: {}, scene: 'ops',
    fig: "Pares añadidos, cambiados y eliminados",
  },
  {
    kicker: '5.3', title: "Recorrer un diccionario", sub: "claves, valores y pares",
    body: `
      <p class="lede">Un ciclo <code>for</code> sobre un diccionario da sus claves. <code>d.values()</code> da los valores y <code>d.items()</code> da cada par como una tupla, que el ciclo puede desempaquetar.</p>
${pre(T.items.code)}
${outPre(T.items)}
<p>El ciclo desempaqueta cada par en <code>item</code> y <code>n</code>, y reúne los elementos de los que no quedan existencias. <code>sum(stock.values())</code> suma los valores: ${outLines(T.items)[0].split(' ').at(-1)}.</p>
${pre(T.order.code)}
${outPre(T.order)}
<p>Desde Python 3.7, un diccionario conserva sus claves en el orden en que se añadieron, así que “b” va antes que “a”. <code>sorted(d)</code> da las claves ordenadas. No añadas ni elimines claves mientras recorres un diccionario: Python lanza un <code>RuntimeError</code>. Recorre <code>list(d)</code> en su lugar.</p>`,
    cam: cam('items'), lit: 'itemsF', look: {}, scene: 'items',
    fig: "Cada par, desempaquetado",
  },
  {
    kicker: '5.4', title: "Sets", sub: "elementos únicos, sin orden",
    body: `
      <p class="lede">Un <b>conjunto</b> guarda elementos sin repetir y sin orden: es un diccionario de claves sin valores. Comprobar <code>x in s</code> es rápido, mediante hashing, igual que con las claves de un diccionario.</p>
${pre(T.sets.code)}
${outPre(T.sets)}
${tbl(['operation', 'gives'], [["<code>a &amp; b</code>", "los elementos que están en ambos (intersección)"], ["<code>a | b</code>", "los elementos que están en alguno (unión)"], ["<code>a - b</code>", "los elementos que están en a pero no en b (diferencia)"], ["<code>a &lt;= b</code>", "True si todo elemento de a está en b (subconjunto)"]])}
<p><code>set([3, 1, 3, 2])</code> descarta el 3 repetido. La figura dibuja cada conjunto como una fila de elementos sin números de índice, pues un conjunto no tiene posiciones: <code>a[0]</code> es un <code>TypeError</code>.</p>
${pre(T.setops.code)}
${outPre(T.setops)}
<p>Un conjunto es la forma rápida de hallar los elementos distintos: “banana” tiene ${so[0].split(' ')[0]} letras diferentes. Un conjunto vacío es <code>set()</code>, porque <code>{}</code> es un diccionario vacío.</p>`,
    cam: cam('sets'), lit: 'setsH', look: {}, scene: 'sets',
    fig: "Ambos, alguno, solo uno",
  },
  {
    kicker: '5.5', title: "Qué puede ser una clave", sub: "valores hashables",
    body: `
      <p class="lede">Una clave debe ser <b>hashable</b>: su hash nunca debe cambiar, o el diccionario buscaría en la casilla equivocada. Los valores que no pueden cambiar, como enteros, cadenas y tuplas de ellos, son hashables. Las listas, los diccionarios y los conjuntos no lo son.</p>
${pre(T.keys.code)}
${outPre(T.keys)}
<p>Una tupla de coordenadas es una buena clave para una casilla de una cuadrícula. Una lista en su lugar lanza un <code>TypeError</code>: la lista podría cambiar después de guardarse, y su hash con ella.</p>
${pre(T.unhash.code)}
${outPre(T.unhash)}
<p>Los valores iguales tienen hashes iguales, así que una clave puede buscarse con cualquier valor igual a ella, no solo con el mismo objeto. Los valores no tienen esa regla: los valores de un diccionario pueden ser cualquier cosa, incluidas listas.</p>`,
    cam: cam('keys'), lit: 'keysH', look: {}, scene: 'keys',
    fig: "Tuplas como claves",
  },
  {
    kicker: '5.6', title: "Datos anidados", sub: "listas de diccionarios",
    body: `
      <p class="lede">Los datos reales se anidan: una lista de registros, cada uno un diccionario de campos. Indexa paso a paso, de afuera hacia adentro.</p>
${pre(T.records.code)}
${outPre(T.records)}
<p><code>ada</code> y <code>people[0]</code> se refieren al mismo diccionario, el primer registro, y <code>people[0]["name"]</code> es su nombre. El ciclo toma cada registro en turno y suma su campo <code>"born"</code>, y <code>//</code> da el promedio como número entero, ${recAvg}.</p>
<p>La figura dibuja la lista, que se refiere a ${val(T.records, 'people').split('{').length - 1} diccionarios, cada uno de los cuales se refiere a sus valores: la misma imagen de marcos y flechas de siempre, un nivel más profunda. JSON, el formato en que llegan la mayoría de los datos web, se corresponde directamente con listas y diccionarios como estos (el módulo <code>json</code> de Python lo lee y lo escribe).</p>`,
    cam: cam('records', 0, 0.6, 30), lit: 'recordsH', look: {}, scene: 'records',
    fig: "Una lista de registros",
  },
  {
    kicker: '5.7', title: "Leer y escribir archivos", sub: "with open",
    body: `
      <p class="lede"><code>open(name)</code> abre un archivo de texto, y un ciclo <code>for</code> sobre el archivo da sus líneas una por una, cada una terminada en un salto de línea. <code>with</code> cierra el archivo cuando termina su bloque, incluso después de un error.</p>
${pre(T.files.code)}
${outPre(T.files)}
<p>El archivo <code>scores.txt</code> contiene ${M.FILE.length} líneas con un nombre y una calificación. A cada línea se le quita el salto de línea, se divide en la coma y se desempaqueta; <code>int</code> convierte el texto de la calificación en un número. El total va ${totals.join(', ')}.</p>
${pre(T.write.code)}
${outPre(T.write)}
<p>El modo <code>"w"</code> abre un archivo para escribir, reemplazando lo que tenía (<code>"a"</code> añade al final). <code>write</code> no añade un salto de línea, así que escribe <code>\\n</code> tú mismo. <code>read()</code> da todo el archivo como una sola cadena.</p>
${pre(T.missing.code)}
${outPre(T.missing)}
<p>Abrir un archivo que no existe lanza un <code>FileNotFoundError</code> (el capítulo 6 muestra cómo capturarlo). Un nombre relativo como <code>"scores.txt"</code> se busca en la carpeta desde la que se ejecuta el programa.</p>`,
    cam: cam('files', 0.4, 0.4, 30), lit: 'file', look: {}, scene: 'files',
    fig: "Un archivo, línea por línea",
  },
];

const ha = s => M.hashAt(M.U(s, 'hash'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  table: { text: `Una tabla hash de ${M.SLOTS} casillas. Una clave va a la casilla hash(key) % ${M.SLOTS}; si esa casilla tiene otra clave, pasa a la siguiente (aquí, a la casilla que sigue). Encontrar una clave repite el mismo camino.`,
    facts: s => M.PLACED.filter((_, j) => j < ha(s).done).map(P => [`key ${P.key}`, `slot ${P.slot}${P.tried.length ? ` (la casilla ${P.home} estaba ocupada)` : ''}`]).concat([['slots', M.SLOTS]]).slice(0, 6) },
  key: { text: "La clave que se guarda o se busca. Su hash, un número calculado a partir de su valor, elige dónde mirar primero.", facts: s => [['key', ha(s).P.key], ["hash % 8", ha(s).P.home], ["cae en", `slot ${ha(s).P.slot}`]] },
  file: { text: `El archivo que lee el programa, ${M.FILE.length} líneas de texto. Un ciclo for sobre un archivo abierto toma una línea por pasada.`, facts: () => M.FILE.map((l, i) => [`line ${i + 1}`, l]) },
};
