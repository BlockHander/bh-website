// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const arrow = a => a.join(' → ') + " → None";
const RING_DESC = M.RING_OPS.map(o => o === 'd' ? 'dequeue' : `enqueue ${o}`).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Listas, pilas y colas", sub: "arreglos, listas ligadas y dos disciplinas",
    body: `
      <p class="lede">Una <b>estructura de datos</b> es una manera de acomodar datos en la memoria para que algunas operaciones resulten baratas. Los dos acomodos básicos de una secuencia son el <b>arreglo</b>, un solo bloque contiguo, y la <b>lista ligada</b>, nodos separados que apuntan cada uno al siguiente.</p>
      <p>La figura es una lista ligada, ${arrow(M.COVER_VALS)}. Para insertar ${M.COVER_NEW} después de ${M.COVER_VALS[M.COVER_AFTER]}, se crea un nodo, se hace que apunte al sucesor de ${M.COVER_VALS[M.COVER_AFTER]} y luego se hace que ${M.COVER_VALS[M.COVER_AFTER]} apunte a él:</p>
      ${pre(M.SPLICE)}
      <p>Cambian dos apuntadores, sin importar qué tan larga sea la lista: <b>O(1)</b>. El orden de las dos asignaciones importa: si se hacen al revés, prev.next ya apuntaría al nodo nuevo y se perdería el resto de la lista.</p>
      <p>El capítulo compara los dos acomodos (2.1–2.3), luego construye sobre ellos dos secuencias restringidas: la <b>pila</b> (2.4) y la <b>cola</b> (2.5), y termina con cómo elegir (2.6).</p>`,
    cam: cam([ST.cover - 0.5, -0.9, 0], 30), lit: 'cvNew', look: { p: 0 }, scene: 'cover',
    fig: "Inserción de un nodo en una lista ligada",
  },
  {
    kicker: '2.1', title: "Arreglos", sub: "un bloque: rápido de indexar, lento para insertar",
    body: `
      <p class="lede">Un <b>arreglo</b> guarda sus elementos uno junto a otro en un bloque de memoria. El elemento i está en la dirección <b>base + i × tamaño</b>, así que llegar a cualquier índice es una multiplicación y una suma: <b>acceso aleatorio en O(1)</b>.</p>
      <p>En la figura cada valor ocupa ${M.ADDR.size} bytes y el bloque empieza en una dirección hipotética ${M.ADDR.base}, así que a[${M.ARR_AT}] está en ${M.addr(M.ARR_AT)} y a[${M.ARR.length - 1}] en ${M.addr(M.ARR.length - 1)}. Ser contiguos también hace rápidos a los arreglos en la práctica: los vecinos comparten líneas de caché.</p>
      ${pre(M.INSERT)}
      <p>El precio es la inserción. Para poner ${M.ARR_V} en el índice ${M.ARR_AT}, cada elemento desde ahí hasta el final se mueve una casilla a la derecha, empezando por el último para que nada se sobrescriba: aquí son ${M.ARR_RUN.moves} movimientos, y queda ${list(M.ARR_RUN.a)}. Insertar en el índice i de n elementos mueve n − i de ellos, así que insertar o eliminar cerca del inicio es <b>Θ(n)</b>. Agregar al final no mueve nada.</p>
      <p>Cuando el bloque se llena, un <b>arreglo dinámico</b> reserva un bloque del doble de tamaño y copia (1.7), lo que mantiene el append en O(1) amortizado.</p>`,
    cam: cam([ST.array, 0, 0], 26), lit: 'arBlock', look: { p: 1 }, scene: 'array',
    fig: "Insertar en un arreglo desplaza el resto",
  },
  {
    kicker: '2.2', title: "Listas simplemente ligadas", sub: "nodos y apuntadores al siguiente",
    body: `
      <p class="lede">Una <b>lista simplemente ligada</b> es una cadena de <b>nodos</b>. Cada nodo contiene un valor y un apuntador <b>next</b> al nodo siguiente; el último apunta a None. La lista en sí es solo un apuntador al primer nodo, la <b>cabeza</b> (head).</p>
      ${pre(M.FIND)}
      <p>No hay aritmética de direcciones: la única forma de llegar al k-ésimo nodo es seguir k apuntadores desde la cabeza. Encontrar ${M.LL_FIND} en ${arrow(M.LL)} visita ${M.FIND_STEPS} nodos. El acceso por posición y la búsqueda son <b>Θ(n)</b> en el peor caso.</p>
      ${pre(M.PUSH_FRONT)}
      <p>Lo que una lista ligada hace bien es cambiar de forma. Poner ${M.LL_PUSH} al frente crea un nodo y mueve la cabeza: <b>O(1)</b>, sin desplazar nada. Insertar después de un nodo que ya tienes en la mano también es O(1), como en la primera página de este capítulo. Cada nodo gasta memoria en su apuntador, y los nodos dispersos en la memoria son más lentos de recorrer que el bloque de un arreglo.</p>`,
    cam: cam([ST.walk + 1.0, -1.2, 0], 38), lit: 'wkList', look: { p: 2 }, scene: 'walk',
    fig: "Recorrer una lista ligada y luego poner un nodo al frente",
  },
  {
    kicker: '2.3', title: "Eliminar, y listas doblemente ligadas", sub: "el nodo anterior es el que cambia",
    body: `
      <p class="lede">Para eliminar un nodo de una lista simplemente ligada, cambia el apuntador <b>next</b> del nodo <b>anterior</b> para que lo salte.</p>
      ${pre(M.REMOVE)}
      <p>Para quitar ${M.DEL_V} de ${arrow(M.DEL)}: prev avanza hasta que prev.next contiene ${M.DEL_V}, y luego prev.next = prev.next.next. Nada apunta ya al nodo quitado, y el recolector de basura de Python lo reclama. Eliminar la cabeza es un caso especial: la nueva cabeza es head.next.</p>
      <p>Dos refinamientos eliminan la mayoría de los casos especiales:</p>
      <p><b>Listas doblemente ligadas.</b> Cada nodo tiene además un apuntador <b>prev</b>. Dado un nodo, puede desenlazarse a sí mismo en O(1): node.prev.next = node.next y node.next.prev = node.prev, sin recorrer para encontrar el nodo anterior. Un apuntador a la cola hace que agregar al final también sea O(1). El collections.deque de Python y el LinkedList de Java son doblemente ligados.</p>
      <p><b>Centinelas.</b> Un nodo ficticio antes del primer nodo real (y, en una lista doblemente ligada, después del último) hace que cada nodo real tenga un vecino a cada lado, así que insertar o eliminar en los extremos no requiere código especial.</p>`,
    cam: cam([ST.del + 0.2, -2.6, 0], 31), lit: 'dlList', look: { p: 3 }, scene: 'del',
    fig: "Desenlazar un nodo",
  },
  {
    kicker: '2.4', title: "Pilas", sub: "el último en entrar es el primero en salir",
    body: `
      <p class="lede">Una <b>pila</b> permite cambios solo en un extremo, la <b>cima</b>: <b>push</b> agrega un elemento ahí y <b>pop</b> quita el último que se agregó. El último en entrar es el primero en salir (<b>LIFO</b>). Ambas son O(1) en un arreglo dinámico (push y pop al final) o en una lista ligada (en la cabeza).</p>
      ${pre(M.MATCH)}
      <p>Verificar paréntesis es el trabajo clásico de una pila: un símbolo de apertura debe cerrarse con el de cierre correspondiente, el más reciente primero. Para ${C(`"${M.BRACKETS}"`)}, cada apertura se mete a la pila y cada cierre saca a su pareja; la pila nunca es más profunda que ${M.BAL.maxDepth} y termina vacía, así que está balanceada. ${C(`"${M.BRACKETS_BAD}"`)} falla: ${C(')')} llega cuando ${C('[')} está en la cima.</p>
      <p>Las pilas hacen funcionar todos los programas: cada llamada a una función mete un <b>marco</b> con sus variables locales y el lugar al que regresar, y al regresar se saca. Esa <b>pila de llamadas</b> es la razón por la que la recursión se deshace en orden inverso. Los historiales de deshacer y la búsqueda a lo profundo (Capítulo 6) también son pilas.</p>`,
    cam: cam([ST.stack - 0.8, -1.8, 0], 32), lit: 'skStack', look: { p: 4 }, scene: 'stack',
    fig: "Una pila que verifica paréntesis",
  },
  {
    kicker: '2.5', title: "Colas", sub: "el primero en entrar es el primero en salir, en un búfer circular",
    body: `
      <p class="lede">Una <b>cola</b> agrega por atrás (<b>enqueue</b>) y quita por el frente (<b>dequeue</b>): el primero en entrar es el primero en salir (<b>FIFO</b>), como una fila en una ventanilla.</p>
      <p>En un arreglo simple, hacer dequeue desde el índice 0 desplazaría todo a la izquierda: Θ(n). Un <b>búfer circular</b> (arreglo circular) en cambio guarda un índice <b>head</b> y un tamaño, y deja que los índices den la vuelta con %:</p>
      ${pre(M.RING)}
      <p>La figura ejecuta ${RING_DESC} con capacidad ${M.RING_CAP}. Los valores salen en el orden en que llegaron, ${M.RING_RUN.out.join(', ')}, y el enqueue de 6 da la vuelta hasta la casilla 0 mientras las casillas 4 y 5 están en uso. Ambas operaciones son <b>O(1)</b>; cuando el búfer se llena puede duplicarse, como un arreglo dinámico.</p>
      <p>Una lista ligada con apuntadores a la cabeza y a la cola también es una cola O(1). Una <b>deque</b> (cola de doble extremo) permite ambas operaciones en ambos extremos. Las colas organizan trabajos de impresión y paquetes de red, y son la base de la búsqueda a lo ancho (Capítulo 6).</p>`,
    cam: cam([ST.ring + 0.2, -2.3, 0], 30), lit: 'rgBuf', look: { p: 5 }, scene: 'ring',
    fig: "Una cola en un búfer circular",
  },
  {
    kicker: '2.6', title: "Cómo elegir una estructura", sub: "las operaciones deciden",
    body: `
      <p class="lede">Un <b>tipo de dato abstracto</b> dice qué operaciones ofrece una estructura (una lista, una pila, una cola); una <b>estructura de datos</b> dice cómo se llevan a cabo. El mismo TDA puede construirse sobre cualquiera de los dos acomodos, y los costos difieren:</p>
      <table class="data"><tr><th>operación</th><th>arreglo dinámico</th><th>lista ligada</th></tr>
        <tr><td>obtener el i-ésimo elemento</td><td>O(1)</td><td>O(i)</td></tr>
        <tr><td>buscar un valor</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td>insertar o eliminar al frente</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>insertar o eliminar al final</td><td>O(1) amortizado</td><td>O(1) con un apuntador a la cola (eliminar requiere lista doblemente ligada)</td></tr>
        <tr><td>insertar o eliminar junto a un nodo que ya tienes</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>memoria por elemento</td><td>el valor (más capacidad de reserva)</td><td>el valor y uno o dos apuntadores</td></tr></table>
      <p>La figura antepone 1 a ${M.PRE.length} en cada una. El arreglo mueve 0, 1, 2, … elementos cada vez, ${M.preMoves(M.PRE.length)} en total (n(n − 1)/2 para n anteposiciones: cuadrático). La lista ligada no mueve ninguno.</p>
      <p>En la práctica, los arreglos dinámicos ganan más seguido de lo que sugiere la tabla: sus elementos están juntos en la memoria, y la caché lo premia. Elige una lista ligada cuando el trabajo sea sobre todo empalmar en posiciones conocidas.</p>`,
    cam: cam([ST.choose - 0.6, -0.4, 0], 28), lit: 'chList', look: { p: 6 }, scene: 'choose',
    fig: "Anteponer: arreglo contra lista ligada",
  },
];
const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvList: { text: "Una lista simplemente ligada: cada nodo de papel contiene un valor; cada flecha es su apuntador next. head (azul) apunta al primero.", facts: nowFacts('cover') },
  cvNew: { text: `El nodo nuevo. Primero se hace que apunte a su sucesor, y luego se hace que su predecesor apunte a él.`, facts: () => [['before', M.COVER_VALS.join(', ')], ['after', M.COVER_AFTER_LIST.join(', ')], ["apuntadores cambiados", 2]] },
  arBlock: { text: `Un arreglo: un bloque, el elemento i en ${M.ADDR.base} + ${M.ADDR.size}·i. Insertar desplaza a la derecha cada elemento posterior.`, facts: nowFacts('array') },
  arNew: { text: `${M.ARR_V}, escrito en el hueco una vez que el desplazamiento lo ha abierto.`, facts: () => [['moves', M.ARR_RUN.moves], ['result', list(M.ARR_RUN.a)]] },
  wkList: { text: "cur (rojo) sigue los apuntadores next desde head; los nodos recorridos se oscurecen. No hay atajo hacia el medio.", facts: nowFacts('walk') },
  wkNew: { text: "push_front: el nodo nuevo apunta a la cabeza anterior, y head se mueve a él.", facts: () => [['cost', 'O(1)']] },
  dlList: { text: `prev se detiene en el nodo anterior a ${M.DEL_V}; su apuntador next se mueve más allá de él.`, facts: nowFacts('del') },
  skStr: { text: "La cadena de texto, leída un carácter a la vez (rojo); los caracteres leídos se oscurecen.", facts: nowFacts('stack') },
  skStack: { text: "La pila de aperturas sin pareja. Un cierre debe coincidir con la cima, o la cadena no está balanceada.", facts: () => [["profundidad máx.", M.BAL.maxDepth], [`"${M.BRACKETS}"`, M.BAL.ok ? 'balanced' : "no balanceada"], [`"${M.BRACKETS_BAD}"`, M.BAD.ok ? 'balanced' : "no balanceada"]] },
  rgBuf: { text: "Un búfer circular: head es el frente de la cola, tail la siguiente casilla libre; ambos dan la vuelta de la última casilla a la 0.", facts: nowFacts('ring') },
  chArr: { text: "Anteponer a un arreglo desplaza cada elemento a la derecha cada vez.", facts: () => [["movimientos en 5 anteposiciones", M.preMoves(M.PRE.length)]] },
  chList: { text: "Anteponer a una lista ligada agrega un nodo y un apuntador; nada se mueve.", facts: () => [['moves', 0]] },
};
