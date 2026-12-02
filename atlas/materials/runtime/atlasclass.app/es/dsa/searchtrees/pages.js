// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const tw = n => (n - 1) * M.DX;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Árboles y montículos", sub: "jerarquías que mantienen los datos en orden",
    body: `
      <p class="lede">Un <b>árbol binario de búsqueda</b> mantiene las llaves en orden para que buscar sea como la búsqueda binaria: en cada nodo, la llave buscada está aquí, o es menor (ir a la izquierda), o es mayor (ir a la derecha).</p>
      ${pre(M.SEARCH)}
      <p>La figura contiene ${list(M.KEYS)}. Buscar ${M.FIND_K} lo compara con ${M.FIND.path.join(', ')}: ${M.FIND.path.length} comparaciones en un árbol de ${M.KEYS.length} llaves. El costo de una búsqueda es la longitud de un camino de la raíz a una hoja, la <b>altura</b> del árbol, no su tamaño.</p>
      <p>A diferencia de una tabla hash, un árbol de búsqueda también responde preguntas sobre el orden: la llave más pequeña, la siguiente llave después de x, todas las llaves entre a y b.</p>
      <p>El capítulo cubre el vocabulario de los árboles (4.1) y sus recorridos (4.2), los árboles binarios de búsqueda (4.3–4.4), cómo mantenerlos balanceados (4.5) y un árbol distinto para un trabajo distinto, el <b>montículo</b> (heap) detrás de las colas de prioridad (4.6–4.7).</p>`,
    cam: cam([ST.cover, -1.9, 0], 29), lit: 'tvTree', look: { p: 0 }, scene: 'cover',
    fig: "Búsqueda en un árbol binario de búsqueda",
  },
  {
    kicker: '4.1', title: "Árboles", sub: "raíz, hijos, hojas, profundidad y altura",
    body: `
      <p class="lede">Un <b>árbol</b> es un conjunto de <b>nodos</b> unidos por aristas, con un nodo, la <b>raíz</b>, arriba, y exactamente un camino de la raíz a cada nodo. En un <b>árbol binario</b> cada nodo tiene como máximo dos <b>hijos</b>, uno izquierdo y uno derecho.</p>
      <p>Un nodo sin hijos es una <b>hoja</b>: en la figura, ${M.LEAVES.join(', ')}. La <b>profundidad</b> de un nodo es el número de aristas de la raíz a él (la raíz tiene profundidad 0); la <b>altura</b> del árbol es la mayor profundidad, aquí ${M.H}. Un nodo con sus descendientes forma un <b>subárbol</b>.</p>
      <p>La profundidad d contiene como máximo 2<sup>d</sup> nodos, así que un árbol binario de altura h tiene como máximo 2<sup>h+1</sup> − 1 nodos, y un árbol binario de n nodos tiene altura de al menos ⌊log₂ n⌋. Para estas ${M.N_NODES} llaves ese mínimo es ${M.minHeight(M.N_NODES)}; este árbol llega a ${M.H}. En el otro extremo, un árbol puede ser un solo camino, de altura n − 1.</p>
      <p>Los árboles modelan toda jerarquía: las carpetas de un disco, el HTML de una página web, una expresión como (2 + 3) × 4, el organigrama de una empresa. En código, un nodo es un objeto con una llave y dos apuntadores a hijos, igual que un nodo de lista ligada tiene uno.</p>`,
    cam: cam([ST.terms + 0.3, 0.4, 0], 34), lit: 'tmTree', look: { p: 1 }, scene: 'terms',
    fig: "Profundidad por profundidad, y luego las hojas",
  },
  {
    kicker: '4.2', title: "Recorridos", sub: "visitar cada nodo una vez",
    body: `
      <p class="lede">Un <b>recorrido</b> visita cada nodo de un árbol una vez. Los tres órdenes en profundidad difieren solo en cuándo se visita un nodo con respecto a sus subárboles:</p>
      <table class="data"><tr><th>orden</th><th>regla</th><th>en el árbol de la figura</th></tr>
        <tr><td>preorden</td><td>nodo, izquierdo, derecho</td><td>${M.ORDERS.pre.join(' ')}</td></tr>
        <tr><td>en orden</td><td>izquierdo, nodo, derecho</td><td>${M.ORDERS.in.join(' ')}</td></tr>
        <tr><td>postorden</td><td>izquierdo, derecho, nodo</td><td>${M.ORDERS.post.join(' ')}</td></tr>
        <tr><td>por niveles</td><td>profundidad 0, luego 1, luego 2 …</td><td>${M.ORDERS.level.join(' ')}</td></tr></table>
      ${pre(M.INORDER)}
      <p>La figura ejecuta el recorrido en orden. En un árbol binario de búsqueda enlista las llaves en <b>orden ascendente</b>: todo lo que está a la izquierda de un nodo es menor y se visita primero. Cada nodo se visita una vez y cada llamada hace trabajo constante además de sus dos llamadas recursivas, así que todo recorrido es <b>Θ(n)</b>.</p>
      <p>El preorden copia un árbol (un padre antes que sus hijos); el postorden elimina uno o evalúa un árbol de expresión (los hijos antes que el padre). El orden por niveles usa una cola en lugar de recursión: es la búsqueda a lo ancho (Capítulo 6) sobre un árbol.</p>`,
    cam: cam([ST.trav + 2.2, 0.6, 0], 36), lit: 'trOut', look: { p: 2 }, scene: 'trav',
    fig: "Un recorrido en orden, nodo por nodo",
  },
  {
    kicker: '4.3', title: "Árboles binarios de búsqueda", sub: "buscar e insertar en O(h)",
    body: `
      <p class="lede">Un <b>árbol binario de búsqueda</b> (ABB) es un árbol binario en el que, para cada nodo, toda llave de su subárbol izquierdo es menor y toda llave de su subárbol derecho es mayor. (Las llaves iguales van a un lado fijo, o no se permiten.)</p>
      ${pre(M.INSERT)}
      <p>La inserción ejecuta la búsqueda y pone la llave nueva donde la búsqueda se salió del árbol, como una hoja. La figura inserta ${M.INS_KEYS.join(', ')} en ese orden. La última, ${M.INS_KEYS.at(-1)}, se compara con ${M.INS_PATHS.at(-1).slice(0, -1).join(', ')} y se convierte en el hijo izquierdo de ${M.INS_PATHS.at(-1).at(-2)}.</p>
      <p>Buscar, insertar, el mínimo (seguir yendo a la izquierda), el máximo (seguir yendo a la derecha) y el sucesor siguen un solo camino hacia abajo, así que cada uno cuesta <b>O(h)</b> en un árbol de altura h. Este árbol tiene altura ${M.height(M.INS_TREE)}.</p>
      <p>La forma depende del orden de inserción. Las mismas llaves insertadas en otro orden dan un árbol distinto, y insertadas en orden ascendente dan un solo camino (4.5).</p>`,
    cam: cam([ST.insert, -1.9, 0], 29), lit: 'inTree', look: { p: 3 }, scene: 'insert',
    fig: "Construcción de un ABB, una inserción a la vez",
  },
  {
    kicker: '4.4', title: "Eliminar de un ABB", sub: "tres casos",
    body: `
      <p class="lede">Eliminar una llave debe dejar un ABB válido. Hay tres casos, según cuántos hijos tenga el nodo:</p>
      <p><b>Sin hijos</b> (una hoja): se quita. <b>Un hijo</b>: el hijo ocupa el lugar del nodo bajo su padre.</p>
      <p><b>Dos hijos</b>: se reemplaza la llave del nodo por su <b>sucesor</b>, la llave más pequeña de su subárbol derecho, que se encuentra yendo una vez a la derecha y luego a la izquierda hasta donde se pueda. El sucesor no tiene hijo izquierdo, así que quitarlo de su lugar original es uno de los casos fáciles.</p>
      <p>La figura elimina ${M.DEL_K}, la raíz, de ${list(M.DEL_KEYS)}. Su sucesor es ${M.DEL.succ}. ${M.DEL.succ} sube a la raíz, y el hijo derecho de ${M.DEL.succ} ocupa el antiguo lugar de ${M.DEL.succ} como hijo izquierdo de ${M.DEL.succParent}. Un recorrido en orden sigue dando el orden ascendente: ${M.inorder(M.DEL.T).join(', ')}.</p>
      <p>El predecesor (la llave mayor del subárbol izquierdo) funciona igual de bien. Cada caso hace trabajo O(h): un camino hacia abajo para encontrar el nodo y otro para encontrar su sucesor.</p>`,
    cam: cam([ST.del, -0.8, 0], 27), lit: 'dlTree', look: { p: 4 }, scene: 'del',
    fig: "Eliminar un nodo con dos hijos",
  },
  {
    kicker: '4.5', title: "Árboles balanceados", sub: "mantener la altura logarítmica",
    body: `
      <p class="lede">Un ABB es tan rápido como es bajo. Si insertas ${M.SORTED.join(', ')} en orden ascendente, cada llave va a la derecha: el árbol es un camino de altura ${M.height(M.CHAIN)}, y la búsqueda es Θ(n), una lista ligada. Insertadas como 4, 2, 6, 1, 3, 5, 7, las mismas llaves dan altura ${M.height(M.BALANCED)}.</p>
      <p>Un ABB <b>autobalanceado</b> repara su forma después de cada inserción y eliminación, y garantiza una altura <b>O(log n)</b>, así que toda operación es O(log n) en el peor caso. Su herramienta es la <b>rotación</b>, que cambia un par padre–hijo manteniendo el orden del recorrido en orden:</p>
      ${pre(M.ROTATE)}
      <p>La figura inserta ${M.ROT_KEYS.join(', ')}, formando un camino; una rotación a la izquierda en 10 sube 20 a la raíz, con 10 y 30 como hijos. La altura baja de 2 a 1, y el recorrido en orden sigue siendo 10, 20, 30.</p>
      <p>Los <b>árboles AVL</b> mantienen las alturas de los dos subárboles de cada nodo a no más de 1 de diferencia; su altura es como máximo de unos 1.44 log₂(n + 2). Los <b>árboles rojinegros</b> colorean los nodos y mantienen cada camino de la raíz a una hoja dentro de un factor de 2 respecto a los demás: altura máxima de 2 log₂(n + 1). Para un millón de llaves, esas cotas son ${Math.floor(M.avlBound(1e6))} y ${Math.floor(M.rbBound(1e6))} niveles. El TreeMap de Java y el std::map de C++ son árboles rojinegros. Los <b>árboles B</b>, con muchas llaves por nodo, mantienen poco profundas las bases de datos y los sistemas de archivos en disco.</p>`,
    cam: cam([ST.balance + 0.6, 0.4, 0], 22), lit: 'blTree', look: { p: 5 }, scene: 'balance',
    fig: "Una rotación a la izquierda restaura el balance",
  },
  {
    kicker: '4.6', title: "Montículos binarios", sub: "un árbol completo guardado en un arreglo",
    body: `
      <p class="lede">Un <b>montículo de mínimos</b> es un árbol binario con dos propiedades. <b>Forma:</b> es completo, con todos los niveles llenos excepto quizá el último, que se llena de izquierda a derecha. <b>Orden:</b> cada padre es menor o igual que sus hijos, así que el mínimo está en la raíz. (Un montículo de máximos invierte el orden.)</p>
      <p>Que sea completo permite que un montículo viva en un arreglo simple sin apuntadores: la raíz en el índice 0, los hijos del índice i en <b>2i + 1</b> y <b>2i + 2</b>, y su padre en <b>(i − 1) // 2</b>. La figura muestra el montículo ${list(M.HEAP)} de ambas maneras.</p>
      ${pre(M.PUSH_CODE)}
      <p>Para hacer <b>push</b>, se agrega el valor nuevo al final (el siguiente lugar libre del nivel inferior) y luego se le hace <b>subir</b>: se intercambia con su padre mientras el padre sea mayor. Al hacer push de ${M.HEAP_PUSH} hay ${M.PUSHED.swaps.length} intercambios, hasta la raíz, y queda ${list(M.PUSHED.a)}.</p>
      <p>Un árbol completo de n nodos tiene altura ⌊log₂ n⌋, así que el push es <b>O(log n)</b>. Un montículo no está ordenado, solo ordenado a lo largo de cada camino: 9 está arriba de 12 y 10, pero es mayor que 3 y 4 de la otra rama.</p>`,
    cam: cam([ST.heap, -0.2, 0], 26), lit: 'hpArr', look: { p: 6 }, scene: 'heap',
    fig: "Push en un montículo: subir",
  },
  {
    kicker: '4.7', title: "Colas de prioridad", sub: "extraer el mínimo, hundir",
    body: `
      <p class="lede">Una <b>cola de prioridad</b> guarda elementos con prioridades y siempre entrega primero el más urgente: push, y pop del mínimo. Un montículo binario hace ambas en O(log n), y consultar el mínimo en O(1).</p>
      ${pre(M.POP_CODE)}
      <p>Para hacer <b>pop</b>, se toma la raíz, se mueve el último elemento a su lugar y se le hace <b>hundir</b>: se intercambia con el hijo menor mientras ese hijo sea menor. Desde ${list(M.PUSHED.a)}, pop devuelve ${M.POPPED.top}; ${M.PUSHED.a.at(-1)} pasa a la raíz y se hunde ${M.POPPED.swaps.length} niveles, y queda ${list(M.POPPED.a)}.</p>
      <p><b>Heapify.</b> Construir un montículo con n valores mediante n push cuesta O(n log n), pero hundir cada nodo que no es hoja, desde el último hasta la raíz, cuesta solo <b>O(n)</b>: la mayoría de los nodos está cerca del fondo y se hunde solo uno o dos niveles. ${list(M.HEAPIFY_IN)} se convierte en ${list(M.HEAPIFIED.a)} con ${M.HEAPIFIED.swaps} intercambios.</p>
      <p>Las colas de prioridad planifican procesos, mezclan archivos ordenados y ejecutan los algoritmos de Dijkstra y de Prim (Capítulo 6). El módulo heapq de Python es exactamente este montículo de mínimos basado en un arreglo. Extraer todos los elementos uno por uno los ordena: <b>heapsort</b> (Capítulo 5).</p>`,
    cam: cam([ST.pq, -0.2, 0], 26), lit: 'pqTree', look: { p: 7 }, scene: 'pq',
    fig: "Extraer el mínimo: hundir",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  tvTree: { text: `Un ABB de ${M.KEYS.length} llaves. Una búsqueda sigue un camino (rojo) desde la raíz.`, facts: () => [["buscar", M.FIND_K], ['path', M.FIND.path.join(' → ')], ['height', M.H]] },
  tmTree: { text: "Los nodos de cada profundidad (rojo) y luego las hojas (azul), que no tienen hijos.", facts: () => [['nodes', M.N_NODES], ['height', M.H], ['leaves', M.LEAVES.length], ["altura mínima posible", M.minHeight(M.N_NODES)]] },
  trTree: { text: "En orden: todo lo que está a la izquierda de un nodo, luego el nodo, luego todo lo que está a su derecha.", facts: nowFacts('trav') },
  trOut: { text: "Las llaves en el orden en que se visitan: ordenadas, porque el árbol es un ABB.", facts: () => [['in-order', M.ORDERS.in.join(' ')], ['preorder', M.ORDERS.pre.join(' ')], ['postorder', M.ORDERS.post.join(' ')]] },
  inTree: { text: "Cada llave nueva (azul) sigue el camino de búsqueda (rojo) y se convierte en hoja donde se sale del árbol.", facts: nowFacts('insert') },
  dlTree: { text: `${M.DEL_K} tiene dos hijos, así que su sucesor ${M.DEL.succ} ocupa su lugar.`, facts: nowFacts('del') },
  blTree: { text: "Una rotación a la izquierda: el hijo derecho sube, la raíz anterior se convierte en su hijo izquierdo, y se conserva el orden del recorrido en orden.", facts: nowFacts('balance') },
  hpTree: { text: "El montículo como árbol: cada padre ≤ sus hijos. Una llave nueva sube hasta que su padre es menor.", facts: nowFacts('heap') },
  hpArr: { text: "El mismo montículo como arreglo, nivel por nivel. Padre de i: (i − 1) // 2.", facts: () => [['before', list(M.HEAP)], ["después del push", list(M.PUSHED.a)]] },
  pqTree: { text: "Pop: la raíz sale, el último elemento la reemplaza y se hunde pasando a sus hijos menores.", facts: nowFacts('pq') },
  pqArr: { text: "El arreglo después del pop.", facts: () => [['popped', M.POPPED.top], ['after', list(M.POPPED.a)]] },
};
