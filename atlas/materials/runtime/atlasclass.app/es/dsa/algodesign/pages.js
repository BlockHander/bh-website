// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const BIG = 1000000, PB = M.power(1, BIG);
const iv = ([s, e]) => `${s}–${e}`;
const lead = (x, d = 1) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(d)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Diseño de algoritmos", sub: "divide y vencerás, voraces, programación dinámica",
    body: `
      <p class="lede">Los capítulos anteriores presentaron los algoritmos de problema en problema. La mayoría surge de un puñado de <b>estrategias de diseño</b>, y conocer esas estrategias es lo que te permite inventar un algoritmo para un problema que nadie te ha resuelto.</p>
      <p><b>Divide y vencerás</b> parte un problema en copias más pequeñas de sí mismo (ordenamiento por mezcla, búsqueda binaria). Un algoritmo <b>voraz</b> toma la decisión que se ve mejor en ese momento y nunca da marcha atrás (Dijkstra, Kruskal). La <b>programación dinámica</b> resuelve una sola vez cada subproblema más pequeño, guarda las respuestas en una tabla y arma con ellas la respuesta grande.</p>
      <p>La figura llena una tabla de programación dinámica fila por fila: la longitud de la secuencia de letras más larga que aparece, en orden, tanto en ${M.LX} como en ${M.LY}. La respuesta, ${M.LC.str}, se lee de regreso desde la tabla.</p>
      <p>Este capítulo recorre divide y vencerás (7.1), los algoritmos voraces y dónde fallan (7.2–7.3), la programación dinámica (7.4–7.6) y termina con los problemas que ninguna estrategia conocida resuelve rápido (7.7).</p>`,
    cam: cam([ST.cover, -0.1, 0], 30), lit: 'cvTab', look: { p: 0 }, scene: 'cover',
    fig: "Una tabla de programación dinámica",
  },
  {
    kicker: '7.1', title: "Divide y vencerás", sub: "dividir, resolver las partes, combinar",
    body: `
      <p class="lede"><b>Divide y vencerás</b> tiene tres pasos: <b>dividir</b> el problema en instancias más pequeñas, <b>vencerlas</b> de forma recursiva y <b>combinar</b> sus respuestas. El ordenamiento por mezcla (5.2) y la búsqueda binaria (1.1) son los casos clásicos.</p>
      <p>Calcular x<sup>n</sup> multiplicando n copias requiere n − 1 multiplicaciones. Pero x<sup>n</sup> = (x<sup>n/2</sup>)² cuando n es par, y x · (x<sup>(n−1)/2</sup>)² cuando es impar, así que basta una respuesta de la mitad del tamaño, elevada al cuadrado:</p>
      ${pre(M.POWER)}
      <p>La figura calcula ${M.PX}<sup>${M.PN}</sup>: las llamadas bajan ${M.PW.calls.map(c => c.n).join(', ')}, y luego las respuestas suben, elevadas al cuadrado cada vez. ${M.PW.mults} multiplicaciones en lugar de ${M.PN - 1}; para n = ${n0(BIG)}, ${PB.mults} en lugar de ${n0(BIG - 1)}.</p>
      <p>El costo es T(n) = T(n/2) + O(1), que el teorema maestro (1.6) resuelve como <b>Θ(log n)</b>. Así es como el cifrado (RSA) eleva números de cientos de dígitos a potencias enormes. La misma idea multiplica más rápido que la aritmética de primaria: <b>Karatsuba</b> multiplica dos números de n dígitos con tres productos de la mitad del tamaño en lugar de cuatro, Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>), y <b>Strassen</b> multiplica matrices en Θ(n<sup>2.807</sup>).</p>`,
    cam: cam([ST.power, -2.4, 0], 33), lit: 'pwVals', look: { p: 1 }, scene: 'power',
    fig: "Exponenciación por cuadrados",
  },
  {
    kicker: '7.2', title: "Algoritmos voraces", sub: "la mejor decisión ahora, sin deshacerla",
    body: `
      <p class="lede">Un algoritmo <b>voraz</b> construye una respuesta una decisión a la vez, tomando siempre lo que se ve mejor en ese momento. Es rápido y sencillo, y para algunos problemas se puede demostrar que es óptimo.</p>
      <p><b>Planificación de intervalos:</b> una sala y ${M.IVS.length} solicitudes de reunión, cada una con una hora de inicio y una de fin. Agenda tantas como sea posible. La regla que funciona: <b>toma la reunión que termina primero</b>, descarta todo lo que se traslape con ella y repite.</p>
      ${pre(M.GREEDY)}
      <p>La figura agenda ${M.SCH.chosen.map(iv).join(', ')}: ${M.SCH.chosen.length} reuniones, el máximo posible. ¿Por qué? Toma cualquier horario óptimo. Su primera reunión termina igual o después que la elegida por el algoritmo voraz, así que cambiarla por la elección voraz lo mantiene válido y igual de largo; repite con cada reunión (un <b>argumento de intercambio</b>).</p>
      <p>Otras reglas que parecen igual de buenas son incorrectas. <b>La más corta primero</b> falla con 0–5, 4–6, 5–10: toma 4–6, que bloquea a las otras dos, aunque 0–5 y 5–10 sí caben. <b>El inicio más temprano</b> falla cuando una reunión larga empieza primero. El ordenamiento domina el costo: <b>O(n log n)</b>. Dijkstra (6.5), Kruskal (6.7) y la codificación de Huffman también son voraces.</p>`,
    cam: cam([ST.greedy, -2.6, 0], 46), lit: 'grIv', look: { p: 2 }, scene: 'greedy',
    fig: "Planificación de intervalos, el que termina primero",
  },
  {
    kicker: '7.3', title: "Cuando lo voraz falla", sub: "dar cambio, y una tabla que no falla",
    body: `
      <p class="lede">Forma ${M.AMT} centavos con el menor número de monedas posible, usando monedas de ${M.COINS.join(', ')}. El algoritmo voraz toma la moneda más grande que cabe: ${M.GC.join(' + ')}, ${M.GC.length} monedas. Pero ${M.MC.used.join(' + ')} usa ${M.MC.used.length}. La primera decisión fue incorrecta, y lo voraz nunca da marcha atrás.</p>
      <p>(Con las monedas de EE. UU., 1, 5, 10 y 25, lo voraz resulta ser óptimo; con estas no.)</p>
      <p>La solución es considerar cada posible primera moneda. Si una moneda c está en la mejor respuesta para a, el resto es una mejor respuesta para a − c, así que</p>
      <p class="eq">best[a] = 1 + min sobre las monedas c ≤ a de best[a − c]</p>
      ${pre(M.COIN_DP)}
      <p>La figura llena best[0] … best[${M.AMT}] = ${M.MC.best.join(', ')}, cada celda a partir de celdas ya llenas (azul), y luego retrocede desde ${M.AMT} para leer las monedas. Costo: <b>O(monto × número de monedas)</b>.</p>
      <p>Esto es <b>programación dinámica</b>. Se aplica cuando un problema tiene <b>subestructura óptima</b> (una mejor respuesta se construye con mejores respuestas de subproblemas) y <b>subproblemas traslapados</b> (los mismos subproblemas aparecen una y otra vez, así que guardarlos vale la pena).</p>`,
    cam: cam([ST.coins, -1.0, 0], 32), lit: 'coBest', look: { p: 3 }, scene: 'coins',
    fig: "Dar cambio: primero lo voraz, luego una tabla",
  },
  {
    kicker: '7.4', title: "Subproblemas traslapados", sub: "recordar las respuestas en vez de recalcularlas",
    body: `
      <p class="lede">Los números de Fibonacci 0, 1, 1, 2, 3, 5, 8, … suman cada uno los dos anteriores. La definición se convierte directamente en una función recursiva:</p>
      ${pre(M.FIB)}
      <p>Es correcta pero inservible. La figura dibuja cada llamada que hace fib(${M.FN}): ${M.FT.nodes.length} llamadas, y las oscuras rehacen trabajo ya hecho. El número de llamadas es 2F(n + 1) − 1, que crece como 1.618<sup>n</sup>: fib(40) = ${n0(M.fibVal(40))} necesita ${n0(M.naiveCalls(40))} llamadas.</p>
      ${pre(M.FIB_MEMO)}
      <p>La <b>memoización</b> guarda cada respuesta la primera vez que se calcula. Ahora fib(${M.FN}) hace ${M.FT.memo.size} llamadas (${M.FT.hits.size} respondidas directamente desde el caché) y fib(40) hace ${M.memoCalls(40)}: <b>Θ(n)</b>, en lugar de exponencial.</p>
      <p>La memoización funciona <b>de arriba hacia abajo</b>: recursión como antes, pero consultando primero. La <b>tabulación</b> funciona <b>de abajo hacia arriba</b>: llena una tabla desde el caso más pequeño (7.3, 7.5), sin recursión. Ambas calculan cada subproblema una sola vez; eso es programación dinámica.</p>`,
    cam: cam([ST.fib, 0, 0], 26), lit: 'fbTree', look: { p: 4 }, scene: 'fib',
    fig: "Cada llamada de fib(5), y luego con caché",
  },
  {
    kicker: '7.5', title: "Una tabla de subproblemas", sub: "la subsecuencia común más larga",
    body: `
      <p class="lede">Una <b>subsecuencia</b> conserva algunas letras de una cadena en orden, no necesariamente contiguas. La <b>subsecuencia común más larga</b> (LCS) de dos cadenas mide qué tan parecidas son: es el núcleo de las herramientas diff y del alineamiento de secuencias de ADN.</p>
      <p>Sea L[i][j] la longitud de la LCS de las primeras i letras de x y las primeras j de y. Si las últimas letras coinciden, extienden la LCS de lo anterior; si no, una de ellas no se usa:</p>
      ${pre(M.LCS)}
      <p>La figura llena la tabla de ${M.LX.length} × ${M.LY.length} para ${M.LX} y ${M.LY}, una celda a la vez. Cada celda lee las celdas de las que depende (azul), que siempre están arriba o a su izquierda, así que llenar fila por fila funciona. L[${M.LX.length}][${M.LY.length}] = ${M.LC.len}.</p>
      <p>Retroceder desde la esquina (en diagonal si hay coincidencia, y si no hacia el vecino mayor) deletrea una LCS: <b>${M.LC.str}</b>. Probar todas las subsecuencias implicaría 2<sup>${M.LX.length}</sup> solo para x; la tabla es <b>Θ(mn)</b> en tiempo y espacio.</p>`,
    cam: cam([ST.lcs, -3.3, 0], 44), lit: 'lcTab', look: { p: 5 }, scene: 'lcs',
    fig: "Llenado de la tabla de LCS",
  },
  {
    kicker: '7.6', title: "El problema de la mochila", sub: "tomarlo o dejarlo",
    body: `
      <p class="lede">Una mochila soporta ${M.CAP} kg. Cada objeto tiene un peso y un valor, y cada uno se toma completo o no se toma (la <b>mochila 0/1</b>). ¿Qué objetos dan el mayor valor?</p>
      <p>Lo voraz, por valor por kg, toma ${M.KG.out.join(' and ')} (${M.KG.w} kg, $${M.KG.v}). Lo mejor es ${M.KS.take.join(' and ')}: ${M.ITEMS.filter(i => M.KS.take.includes(i[0])).reduce((s, i) => s + i[1], 0)} kg, <b>$${M.KS.best}</b>.</p>
      <p>La programación dinámica decide objeto por objeto. K[i][c] es el mejor valor con los primeros i objetos y capacidad c: o se deja el objeto i, K[i − 1][c], o se toma, K[i − 1][c − w] + v.</p>
      ${pre(M.KNAP)}
      <p>La figura llena la tabla de ${M.ITEMS.length + 1} × ${M.CAP + 1} y luego retrocede: donde una celda difiere de la de arriba, se tomó su objeto. El costo es <b>Θ(n · W)</b> para n objetos y capacidad W, frente a los 2<sup>n</sup> subconjuntos que habría que probar por fuerza bruta.</p>
      <p>Θ(nW) parece polinomial, pero W es un número, que se escribe con solo unos log₂ W dígitos: una capacidad de mil millones hace que la tabla tenga mil millones de columnas. A un algoritmo así se le llama <b>pseudopolinomial</b>, y no se conoce ningún algoritmo realmente polinomial para la mochila.</p>`,
    cam: cam([ST.knap - 0.8, -2.0, 0], 34), lit: 'ksTab', look: { p: 6 }, scene: 'knap',
    fig: "La tabla de la mochila 0/1",
  },
  {
    kicker: '7.7', title: "P y NP", sub: "¿fácil de verificar, difícil de resolver?",
    body: `
      <p class="lede">Todos los algoritmos de este libro corren en <b>tiempo polinomial</b>, O(n<sup>k</sup>) para alguna k fija. Los problemas que tienen un algoritmo así forman la clase <b>P</b>. Algunos problemas se han resistido a todos los intentos.</p>
      <p><b>3-coloración:</b> colorea los vértices de un grafo con tres colores de modo que ninguna arista una dos del mismo color. Nadie conoce una forma rápida de encontrar una. Probar todas las coloraciones implica 3<sup>n</sup>: ${n0(M.tries(M.NV))} para estos ${M.NV} vértices, y cerca de ${lead(M.tries(100))} para 100.</p>
      <p>Pero una coloración propuesta es fácil de <b>verificar</b>: se mira cada arista una vez. La figura verifica las ${M.CE.length} aristas.</p>
      ${pre(M.VERIFY)}
      <p>Los problemas cuyas respuestas se pueden verificar en tiempo polinomial forman la clase <b>NP</b>. Todo problema de P está en NP. Los problemas <b>NP-completos</b> son los más difíciles de NP: un algoritmo rápido para cualquiera de ellos daría uno para todos. Stephen Cook demostró el primero en 1971 (satisfacibilidad booleana), y Richard Karp mostró 21 más en 1972, entre ellos la coloración de grafos; las versiones de decisión de la mochila y del agente viajero también son NP-completas.</p>
      <p>Si <b>P = NP</b>, es decir, si todo problema fácil de verificar también es fácil de resolver, es la pregunta abierta más grande de la ciencia de la computación, con un Premio del Milenio del Instituto Clay de $1,000,000. La mayoría cree que P ≠ NP. En la práctica, los problemas NP-completos se atacan con algoritmos exponenciales que son rápidos en entradas típicas, con aproximaciones o con heurísticas.</p>`,
    cam: cam([ST.pnp, -2.4, 0], 28), lit: 'npGraph', look: { p: 7 }, scene: 'pnp',
    fig: "Verificación de una 3-coloración",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvTab: { text: `La tabla de LCS para ${M.LX} y ${M.LY}. Las celdas azules son coincidencias; la respuesta es la celda de la esquina inferior derecha.`, facts: () => [['length', M.LC.len], ["una LCS", M.LC.str]] },
  pwCalls: { text: "Cada llamada pide la potencia con n dividida a la mitad (redondeada hacia abajo).", facts: () => M.PW.calls.map(c => [`power(${M.PX}, ${c.n})`, n0(c.val)]) },
  pwVals: { text: "Las respuestas al subir: elevadas al cuadrado, y multiplicadas por x una vez más cuando n es impar.", facts: nowFacts('power') },
  grIv: { text: "Solicitudes de reunión en una línea de tiempo, ordenadas por hora de fin. Las azules están agendadas; las oscuras se traslapan con una agendada. La línea roja marca cuándo queda libre la sala.", facts: nowFacts('greedy') },
  coBest: { text: "best[a]: el menor número de monedas que forman a. Cada celda lee las celdas a una moneda de distancia (azul).", facts: () => M.MC.best.map((b, a) => [`best[${a}]`, b]) },
  coGreedy: { text: "Cambio voraz: siempre la moneda más grande que cabe.", facts: () => [['greedy', `${M.GC.join(' + ')}: ${M.GC.length} monedas`], ['best', `${M.MC.used.join(' + ')}: ${M.MC.used.length} monedas`]] },
  fbTree: { text: "Cada llamada que hace fib(5), con cada disco rotulado k por fib(k). Oscuro: trabajo ya hecho en otra parte del árbol.", facts: () => [['calls', M.FT.nodes.length], ["con caché", M.FT.memo.size], ['fib(5)', M.fibVal(M.FN)]] },
  lcTab: { text: "L[i][j]: la longitud de la LCS de las primeras i letras (hacia abajo) y las primeras j (hacia el lado).", facts: nowFacts('lcs') },
  ksTab: { text: "K[i][c]: el mejor valor usando los primeros i objetos con capacidad c.", facts: nowFacts('knap') },
  npGraph: { text: "Una 3-coloración propuesta (rojo, azul, oscuro). Verificarla toma una mirada por arista.", facts: () => [['vertices', M.NV], ["aristas revisadas", M.CE.length], ["coloraciones por probar", n0(M.tries(M.NV))], ["válidas", M.colorings(M.CV, M.CE)]] },
};
