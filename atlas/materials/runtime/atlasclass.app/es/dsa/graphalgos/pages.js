// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const G1 = M.G1, D = M.DJ.dist, path = M.pathTo(M.DJ.prev, 'F');
const deg = v => M.ADJ1[v].length, degSum = G1.names.reduce((s, v) => s + deg(v), 0);
const w = (G, u, v) => G.E.find(([a, b]) => (a === u && b === v) || (!G.directed && a === v && b === u))[2];
const sptW = G1.names.filter(v => M.DJ.prev[v]).reduce((s, v) => s + w(G1, M.DJ.prev[v], v), 0);
const times = v => `${M.DF.start[v]}/${M.DF.finish[v]}`;
const skipped = M.MST.log.filter(l => !l.take);
const firstSkip = skipped[0];

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Algoritmos de grafos", sub: "vértices, aristas y los caminos entre ellos",
    body: `
      <p class="lede">Un <b>grafo</b> es un conjunto de <b>vértices</b> unidos por <b>aristas</b>. Ciudades y carreteras, páginas web y enlaces, personas y amistades, tareas y el orden en que deben ejecutarse: todo lo que esté hecho de cosas y conexiones entre ellas es un grafo, y los mismos pocos algoritmos responden preguntas sobre todos ellos.</p>
      <p>La figura es un grafo <b>ponderado</b>: cada arista tiene una longitud. El <b>algoritmo de Dijkstra</b> encuentra la ruta más corta desde ${M.SRC} hasta cada vértice. La arista directa ${M.SRC}–B cuesta ${w(G1, 'A', 'B')}, pero ${M.SRC}–C–B cuesta ${w(G1, 'A', 'C')} + ${w(G1, 'B', 'C')} = ${D.B}; la ruta más corta a F es ${path.join(' → ')}, de longitud ${D.F}.</p>
      <p>Escribimos <b>V</b> para el número de vértices y <b>E</b> para el número de aristas (aquí V = ${G1.names.length}, E = ${G1.E.length}). Los algoritmos de grafos se miden con ambos: los mejores corren en Θ(V + E), el tiempo que toma solo leer el grafo.</p>
      <p>Este capítulo almacena grafos (6.1), los explora a lo ancho y a lo profundo (6.2–6.3), ordena tareas (6.4), encuentra caminos más cortos con pesos negativos y sin ellos (6.5–6.6) y lo conecta todo de la manera más barata posible (6.7).</p>`,
    cam: cam([ST.cover - 0.4, -0.2, 0], 25), lit: 'cvGraph', look: { p: 0 }, scene: 'cover',
    fig: "Caminos más cortos en un grafo ponderado",
  },
  {
    kicker: '6.1', title: "Cómo almacenar un grafo", sub: "listas de adyacencia y la matriz de adyacencia",
    body: `
      <p class="lede">Una <b>lista de adyacencia</b> guarda, para cada vértice, la lista de sus vecinos. Una <b>matriz de adyacencia</b> es una tabla de V × V cuya celda (u, v) contiene el peso de la arista, o nada si no hay arista.</p>
      ${pre(["adj = {", ...G1.names.map(u => `    "${u}": [${M.ADJ1[u].map(([v, x]) => `("${v}", ${x})`).join(', ')}],`), '}'])}
      <p>La figura ilumina un vértice a la vez: su lista, su fila de la matriz y sus aristas. El número de vecinos es el <b>grado</b> del vértice. Cada arista no dirigida aparece en dos listas, así que los grados suman 2E: aquí ${G1.names.map(deg).join(' + ')} = ${degSum} = 2 × ${G1.E.length}. Por la misma razón, la matriz de un grafo no dirigido es simétrica.</p>
      <table class="data"><tr><th></th><th>lista de adyacencia</th><th>matriz de adyacencia</th></tr>
        <tr><td>memoria</td><td>Θ(V + E)</td><td>Θ(V²)</td></tr>
        <tr><td>¿hay una arista u–v?</td><td>O(grado de u)</td><td>O(1)</td></tr>
        <tr><td>visitar los vecinos de u</td><td>O(grado de u)</td><td>Θ(V)</td></tr></table>
      <p>La mayoría de los grafos reales son <b>dispersos</b>: E está muy por debajo de V². Un mapa de carreteras tiene unas cuantas calles por cruce; una red social con mil millones de personas tiene unos cientos de amigos por persona. Las listas son lo habitual; una matriz solo vale la pena en grafos <b>densos</b>, o cuando importa revisar aristas en tiempo constante.</p>`,
    cam: cam([ST.repr + 0.2, 0.0, 0], 44), lit: 'rpMat', look: { p: 1 }, scene: 'repr',
    fig: "Un grafo, almacenado de dos maneras",
  },
  {
    kicker: '6.2', title: "Búsqueda a lo ancho", sub: "explorar en anillos, con una cola",
    body: `
      <p class="lede">La <b>búsqueda a lo ancho</b> (BFS) visita el inicio, luego a todos sus vecinos, luego a todos los vecinos de ellos, anillo por anillo. Una <b>cola</b> (2.6) mantiene el orden: los vértices se visitan en el orden en que fueron descubiertos.</p>
      ${pre(M.BFS)}
      <p>La figura la ejecuta desde 0. Cada vértice se <b>descubre</b> (azul, se agrega a la cola) una sola vez, la primera vez que una arista llega a él, y su distancia es una más que la del vértice desde el que se llegó. Las aristas azules forman el <b>árbol BFS</b>.</p>
      <p>Como la cola entrega los vértices en orden de distancia, BFS encuentra los <b>caminos más cortos en un grafo no ponderado</b>: el menor número de aristas desde el inicio. El vértice 7 está a ${M.BF.dist[7]} aristas, y seguir el árbol de regreso desde 7 da uno de esos caminos.</p>
      <p>Cada vértice entra a la cola como máximo una vez y cada lista de adyacencia se recorre una vez, así que BFS corre en <b>Θ(V + E)</b>. Encuentra el menor número de saltos en una red, los grados de separación entre dos personas y el menor número de movimientos para resolver un rompecabezas cuyas posiciones son vértices.</p>`,
    cam: cam([ST.bfs, -4.4, 0], 34), lit: 'bfGraph', look: { p: 2 }, scene: 'bfs',
    fig: "Búsqueda a lo ancho desde 0",
  },
  {
    kicker: '6.3', title: "Búsqueda a lo profundo", sub: "ir hondo y luego retroceder",
    body: `
      <p class="lede">La <b>búsqueda a lo profundo</b> (DFS) sigue las aristas hasta donde puede y luego retrocede al último vértice con una arista sin explorar. La recursión guarda el rastro, igual que la pila de llamadas en 1.5.</p>
      ${pre(M.DFS)}
      <p>La figura es un grafo <b>dirigido</b>: cada arista tiene una flecha. Un reloj avanza una vez cuando DFS <b>descubre</b> un vértice (rojo) y otra vez cuando lo <b>termina</b> (azul), con todas sus aristas exploradas. Cada etiqueta es descubrimiento/término: u ${times('u')}, v ${times('v')}, y ${times('y')}, x ${times('x')}. Desde u ya no se alcanza nada más, así que DFS reinicia en w (${times('w')}).</p>
      <p>Los intervalos se anidan como paréntesis: un vértice descubierto mientras otro está abierto termina antes que él. Una arista hacia un vértice aún abierto (descubierto, no terminado) es una <b>arista de retroceso</b>: lleva a un ancestro del rastro actual, así que cierra un <b>ciclo</b>. Aquí x → v cierra v → y → x → v. Un grafo dirigido tiene un ciclo exactamente cuando DFS encuentra una arista de retroceso.</p>
      <p>DFS también corre en <b>Θ(V + E)</b>. Encuentra ciclos, las piezas en que se divide un grafo (sus <b>componentes conexas</b>), resuelve laberintos y es la base del ordenamiento topológico.</p>`,
    cam: cam([ST.dfs, -2.9, 0], 31), lit: 'dfGraph', look: { p: 3 }, scene: 'dfs',
    fig: "Búsqueda a lo profundo con tiempos de descubrimiento y de término",
  },
  {
    kicker: '6.4', title: "Ordenamiento topológico", sub: "un orden que respeta cada flecha",
    body: `
      <p class="lede">Un <b>grafo dirigido acíclico</b> (DAG) tiene flechas pero no ciclos. Un <b>orden topológico</b> enlista sus vértices de modo que cada flecha apunte hacia adelante: cada materia después de sus requisitos, cada paso de compilación después de los archivos que necesita.</p>
      ${pre(M.KAHN)}
      <p>El <b>algoritmo de Kahn</b> cuenta el <b>grado de entrada</b> de cada vértice, es decir, sus flechas entrantes (requisitos aún no cursados). Cualquier vértice con 0 puede ir a continuación; al tomarlo se quitan sus flechas, lo que puede llevar a otros a 0. La figura toma las materias listas en orden alfabético: ${M.TOPO.order.join(', ')}.</p>
      <p>Otros órdenes son igual de válidos (DM podría ir primero); un DAG suele tener muchos. Si existe un ciclo, sus vértices nunca llegan a grado de entrada 0, y el orden resulta más corto que el grafo: así es como las herramientas de compilación y las hojas de cálculo reportan una dependencia circular.</p>
      <p>Cada vértice y cada arista se procesa una vez: <b>Θ(V + E)</b>. DFS da otra forma: enlistar los vértices en orden decreciente de tiempo de término (6.3), pues en un DAG toda arista u → v hace que v termine antes que u.</p>`,
    cam: cam([ST.topo + 0.4, -1.6, 0], 33), lit: 'tpOut', look: { p: 4 }, scene: 'topo',
    fig: "El algoritmo de Kahn en un plan de materias",
  },
  {
    kicker: '6.5', title: "El algoritmo de Dijkstra", sub: "caminos más cortos con pesos",
    body: `
      <p class="lede">Con pesos, el menor número de aristas no es el camino más corto. El <b>algoritmo de Dijkstra</b> guarda para cada vértice la mejor distancia conocida (∞ al principio) y repetidamente <b>fija</b> el vértice no fijado más cercano, y luego <b>relaja</b> sus aristas: si pasar por él es más corto, la distancia del vecino baja.</p>
      ${pre(M.DIJKSTRA)}
      <p>La figura fija ${M.DJ.order.map(v => `${v} (${D[v]})`).join(', ')}. D obtiene primero 10 pasando por C, y luego 8 pasando por B; F obtiene primero 14 pasando por D, y luego 12 pasando por E: la ruta más corta a F es ${path.join(' → ')}, ${D.F}, usando la arista larga C–E (${w(G1, 'C', 'E')}).</p>
      <p>¿Por qué es definitivo el vértice no fijado más cercano? Cualquier otra ruta hacia él tendría que salir del conjunto fijado por un vértice al menos igual de lejano, y sin <b>pesos negativos</b> el resto de esa ruta no puede acortarla.</p>
      <p>Con un montículo binario (4.6) como cola de prioridad, cada vértice se extrae una vez y cada arista inserta como máximo una vez: <b>O((V + E) log V)</b>. El enrutamiento de mapas, el enrutamiento de redes (OSPF) y la búsqueda de caminos en videojuegos (A*, que agrega una estimación de distancia) se basan en él.</p>`,
    cam: cam([ST.dijkstra, -5.4, 0], 40), lit: 'djTab', look: { p: 5 }, scene: 'dijkstra',
    fig: "El algoritmo de Dijkstra con su tabla de distancias",
  },
  {
    kicker: '6.6', title: "Pesos negativos", sub: "dónde falla Dijkstra, y Bellman–Ford",
    body: `
      <p class="lede">Un peso negativo es una ganancia, no un costo: un reembolso en un tramo de un viaje, energía recuperada al bajar una cuesta. Echa por tierra la demostración de Dijkstra.</p>
      <p>En la figura, Dijkstra desde S fija A en ${M.DJ5.A} (la arista S → A) antes de fijar B en ${M.DJ5.B}. La arista B → A cuesta −3, así que S → B → A es ${M.BF5.dist.A}, pero A ya era definitivo: Dijkstra reporta T = ${M.DJ5.T}, mientras que el camino más corto S → B → A → T es ${M.BF5.dist.T}.</p>
      ${pre(M.BELLMAN)}
      <p><b>Bellman–Ford</b> no fija nada antes de tiempo. Relaja <b>todas</b> las aristas, V − 1 veces. Un camino más corto usa como máximo V − 1 aristas, y después de la ronda k ya se han considerado todos los caminos de k aristas, así que las distancias son entonces exactas. Aquí la segunda ronda ya da T = ${M.BF5.dist.T}. Costo: <b>O(VE)</b>, más lento que Dijkstra.</p>
      <p>Si el peso total de un ciclo es negativo, dar otra vuelta siempre ayuda, y no existe un camino más corto. Una pasada final lo detecta: si alguna arista todavía puede relajarse, hay un <b>ciclo negativo</b>. En el comercio de divisas, con cada tipo de cambio r guardado como el peso −log r, un ciclo negativo es una cadena de operaciones que termina con más dinero del que empezó.</p>`,
    cam: cam([ST.bellman, -3.0, 0], 31), lit: 'bmGraph', look: { p: 6 }, scene: 'bellman',
    fig: "Bellman–Ford, arista por arista",
  },
  {
    kicker: '6.7', title: "Árboles de expansión mínima", sub: "conectarlo todo de la manera más barata posible",
    body: `
      <p class="lede">Un <b>árbol de expansión</b> conecta los V vértices con V − 1 aristas y sin ciclos. Un <b>árbol de expansión mínima</b> (MST) tiene el menor peso total: la red más barata de cables, tuberías o carreteras que llega a todos.</p>
      ${pre(M.KRUSKAL)}
      <p>El <b>algoritmo de Kruskal</b> toma las aristas de la más ligera a la más pesada y conserva una a menos que cierre un ciclo. La figura toma ${M.MST.tree.map(([u, v, x]) => `${u}–${v} (${x})`).join(', ')} y omite ${firstSkip.u}–${firstSkip.v} (${firstSkip.w}), porque A y B ya están unidos a través de C. Total: <b>${M.MST.total}</b>.</p>
      <p>¿Por qué es seguro ser voraz aquí? Divide los vértices en dos grupos cualesquiera: la arista más ligera que cruza entre ellos pertenece a algún MST (la <b>propiedad del corte</b>), y cada arista que toma Kruskal es la más ligera que une sus dos piezas.</p>
      <p>Una estructura <b>union–find</b> registra en qué pieza está cada vértice; con unión por rango y compresión de caminos sus operaciones son casi O(1), así que domina el ordenamiento de las aristas: <b>O(E log E)</b>. El algoritmo de Prim, en cambio, hace crecer un solo árbol desde un vértice, al estilo de Dijkstra.</p>
      <p>El MST no es el árbol de caminos más cortos. El árbol de Dijkstra desde ${M.SRC} (6.5) usa C–E (${w(G1, 'C', 'E')}) y pesa ${sptW}; el MST pesa ${M.MST.total} pero su camino de ${M.SRC} a F es más largo. Uno minimiza la red completa, el otro cada viaje desde un solo lugar.</p>`,
    cam: cam([ST.mst, -3.0, 0], 32), lit: 'msGraph', look: { p: 7 }, scene: 'mst',
    fig: "El árbol de expansión mínima de Kruskal",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvGraph: { text: `Seis vértices, nueve aristas ponderadas. Los vértices fijados son azules; la arista roja se está relajando.`, facts: nowFacts('cover') },
  rpGraph: { text: "El grafo. Las aristas del vértice iluminado son su lista de adyacencia.", facts: nowFacts('repr') },
  rpMat: { text: "La matriz de adyacencia: la fila u, columna v contiene el peso de u–v; las celdas vacías significan que no hay arista. Es simétrica.", facts: () => [['cells', G1.names.length ** 2], ['filled', 2 * G1.E.length], ["suma de grados", degSum]] },
  bfGraph: { text: "BFS desde 0: cada número es la distancia del vértice en aristas; las aristas azules forman el árbol BFS.", facts: nowFacts('bfs') },
  bfQueue: { text: "La cola: los vértices descubiertos esperan aquí y salen por el frente.", facts: () => [["orden de visita", M.BF.order.join(', ')]] },
  dfGraph: { text: "Tiempos de DFS, descubrimiento/término. Rojo: abierto; azul: terminado; oscuro: una arista de retroceso (un ciclo).", facts: () => M.G3.names.map(v => [v, times(v)]) },
  tpGraph: { text: "Materias y requisitos. El número gris es el grado de entrada de cada materia: requisitos aún no cursados.", facts: nowFacts('topo') },
  tpOut: { text: "El orden que produce el algoritmo de Kahn.", facts: () => M.TOPO.order.map((v, k) => [k + 1, M.COURSE[v]]) },
  djGraph: { text: "Los vértices fijados y el árbol de caminos más cortos son azules; la arista que se relaja es roja.", facts: nowFacts('dijkstra') },
  djTab: { text: "La tabla de distancias: la mejor distancia desde A encontrada hasta ahora, definitiva una vez que se vuelve azul.", facts: () => G1.names.map(v => [v, D[v]]) },
  bmGraph: { text: "Bellman–Ford relaja cada arista en cada ronda. Rojo: una arista que acaba de mejorar una distancia.", facts: nowFacts('bellman') },
  msGraph: { text: "El árbol de Kruskal en azul; las aristas oscuras habrían cerrado un ciclo.", facts: nowFacts('mst') },
};
