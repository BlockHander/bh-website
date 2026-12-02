// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every degree, path, tree and distance comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const W = M.WN, nm = k => `${W[M.WE[k][0]]}–${W[M.WE[k][1]]}`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Grafos y árboles", sub: "puntos y líneas, y lo que modelan",
    body: `
      <p class="lede">En 1736, la ciudad de Königsberg tenía siete puentes que unían dos orillas de un río, una isla y una porción de tierra al este. ¿Podía un paseo cruzar cada puente exactamente una vez?</p>
      <p>Leonhard Euler se dio cuenta de que la forma de la ciudad no importaba, solo qué tierra tocaba a qué puente. Dibujó cada masa de tierra como un punto y cada puente como una línea entre dos puntos: un <b>grafo</b>.</p>
      <p>Luego contó. Un paseo que entra a una masa de tierra debe salir de ella, y usa dos puentes cada vez que pasa por ahí, así que cada masa de tierra, salvo la de salida y la de llegada, necesita un número <b>par</b> de puentes. En Königsberg las cuentas son ${M.KDEG.join(', ')}: las ${M.KODD} son impares. No existe tal paseo.</p>
      <p>Ese argumento dio origen a la teoría de grafos. Un grafo ${t("G = (V, E)")} es un conjunto de <b>vértices</b> y un conjunto de <b>aristas</b>, cada una de las cuales une dos vértices. Los grafos modelan mapas de carreteras, redes sociales, los enlaces de la web, circuitos, moléculas y las dependencias entre tareas.</p>
      <p>Este capítulo trata los grados (6.1), los caminos de Euler (6.2), los árboles (6.3), los árboles generadores mínimos (6.4), los caminos más cortos (6.5) y la coloración y los grafos planos (6.6).</p>
    `,
    cam: cam('open'), lit: 'land', look: {}, scene: 'open',
    fig: "Los puentes de Königsberg",
  },
  {
    kicker: '6.1', title: "Los grados y el lema del apretón de manos", sub: "cada arista tiene dos extremos",
    body: `
      <p class="lede">El <b>grado</b> de un vértice, ${t('\\deg(v)')}, es el número de aristas que inciden en él. Dos vértices unidos por una arista son <b>adyacentes</b>.</p>
      <p><b>El lema del apretón de manos.</b> En cualquier grafo,</p>
      <div class="eq">${tex("\\sum_{v \\in V} \\deg(v) = 2|E|")}</div>
      <p>pues cada arista suma 1 al grado de cada uno de sus dos extremos. En la figura las aristas llegan de una en una; el total de grados siempre es igual al doble del número de aristas y termina en ${M.HSUM} = 2 × ${M.HE.length}.</p>
      <p>Una consecuencia: el número de vértices de grado impar siempre es <b>par</b> (aquí ${M.HDEG.filter(d => d % 2).length}). Así, en una fiesta, el número de personas que dieron un número impar de apretones de manos es par.</p>
      <p>Un poco de vocabulario. Un <b>camino</b> es una sucesión de aristas que une una sucesión de vértices distintos; un <b>ciclo</b> es un camino que vuelve a su punto de partida. Un grafo es <b>conexo</b> si cada dos vértices están unidos por un camino. El <b>grafo completo</b> ${t('K_n')} tiene una arista entre cada par: ${t('\\binom{n}{2}')} aristas (los apretones de manos del capítulo 4). Un grafo es <b>bipartito</b> si sus vértices se dividen en dos grupos y cada arista va de uno a otro; eso ocurre exactamente cuando no tiene ciclos impares.</p>
      <p>Una computadora guarda un grafo como una <b>lista de adyacencia</b> (los vecinos de cada vértice) o una <b>matriz de adyacencia</b> (una tabla con un 1 donde dos vértices son adyacentes).</p>
    `,
    cam: cam('degree'), lit: 'hVerts', look: {}, scene: 'degree',
    fig: "Los grados suman el doble de las aristas",
  },
  {
    kicker: '6.2', title: "Caminos y circuitos de Euler", sub: "cada arista exactamente una vez",
    body: `
      <p class="lede">Un <b>camino euleriano</b> usa cada arista de un grafo exactamente una vez. Un <b>circuito euleriano</b> hace eso y termina donde empezó.</p>
      <p><b>El teorema de Euler.</b> Un grafo conexo tiene un circuito euleriano si y solo si todos sus vértices tienen grado par. Tiene un camino euleriano (pero no un circuito) si y solo si exactamente dos vértices tienen grado impar, y entonces el camino debe empezar en uno de ellos y terminar en el otro.</p>
      <p>La «casa» de la figura es un cuadrado con sus dos diagonales y un techo. Sus grados son ${M.EDEG.join(', ')}: exactamente dos son impares, las esquinas de abajo. Por eso se puede dibujar de un solo trazo, empezando en una esquina de abajo y terminando en la otra. El lápiz recorre uno de esos caminos:</p>
      <p>${M.WALK.map(([v]) => v).join(' → ')}</p>
      <p>La demostración es constructiva. El <b>algoritmo de Hierholzer</b> (1873) avanza hasta atorarse, lo cual solo puede ocurrir en el vértice final, y luego intercala rodeos por las aristas que no se han usado. Se ejecuta en un tiempo proporcional al número de aristas.</p>
      <p>Un <b>camino hamiltoniano</b>, en cambio, visita cada <i>vértice</i> exactamente una vez. Suena parecido, pero no se conoce una prueba sencilla como la de Euler: decidir si un grafo tiene uno es un problema NP-completo, y hallar el ciclo hamiltoniano más corto es el problema del agente viajero.</p>
    `,
    cam: cam('euler', { dy: 0.5 }), lit: 'house', look: {}, scene: 'euler',
    fig: "De un solo trazo",
  },
  {
    kicker: '6.3', title: "Árboles", sub: "conexo y sin ciclos",
    body: `
      <p class="lede">Un <b>árbol</b> es un grafo conexo sin ciclos. Los árboles genealógicos, los sistemas de archivos, el HTML de una página web y los árboles de decisión del capítulo 4 son todos árboles.</p>
      <p>Para un grafo con <i>n</i> vértices, las siguientes afirmaciones son equivalentes:</p>
      <ul>
        <li>es un árbol;</li>
        <li>cada dos vértices están unidos por exactamente un camino;</li>
        <li>es conexo y tiene exactamente ${t("n - 1")} aristas;</li>
        <li>no tiene ciclos y tiene exactamente ${t("n - 1")} aristas.</li>
      </ul>
      <p>El árbol de la figura tiene ${M.TN} vértices y ${M.TE.length} aristas. Agregar cualquier arista entre dos de sus vértices crea un ciclo, porque los dos ya estaban unidos por un camino: la arista roja 3–4 cierra 3 – 1 – 4. Quitar cualquier arista lo desconecta.</p>
      <p>Por qué ${t("n - 1")}: un árbol con al menos dos vértices tiene una <b>hoja</b> (un vértice de grado 1; basta seguir un camino de longitud máxima hasta su extremo). Si se quitan la hoja y su arista, lo que queda es un árbol más pequeño, así que la inducción sobre <i>n</i> da la cuenta.</p>
      <p>Un <b>árbol con raíz</b> elige un vértice como raíz, lo que da a cada uno de los demás vértices un padre y convierte el árbol en una jerarquía. Un <b>árbol binario</b> permite que cada vértice tenga a lo más dos hijos; uno de altura <i>h</i> contiene a lo más ${t("2^{h+1} - 1")} vértices, razón por la cual los árboles de búsqueda balanceados encuentran un elemento entre un millón en unos 20 pasos.</p>
    `,
    cam: cam('trees'), lit: 'extra', look: {}, scene: 'trees',
    fig: "Un árbol y una arista de más",
  },
  {
    kicker: '6.4', title: "Árboles generadores", sub: "El algoritmo de Kruskal",
    body: `
      <p class="lede">Un <b>árbol generador</b> de un grafo conexo es un árbol que usa todos los vértices y algunas de las aristas. Si las aristas tienen <b>pesos</b> (costos, longitudes), un <b>árbol generador mínimo</b> es uno de peso total mínimo: la manera más barata de conectarlo todo, como al tender cable entre pueblos.</p>
      <p>El <b>algoritmo de Kruskal</b> (1956) es voraz: ordena las aristas de la más ligera a la más pesada y toma cada una, a menos que cierre un ciclo con las aristas ya tomadas. Se detiene después de ${t("n - 1")} aristas.</p>
      ${tbl(['edge', 'weight', 'decision'], M.KRUSKAL.map(([k, ok]) => [nm(k), M.WE[k][2], ok ? 'take' : "se omite: cierra un ciclo"]))}
      <p>El árbol usa ${M.MST.map(nm).join(', ')}, con un peso total de ${M.MST_W}. Una vez que hay cinco aristas, cada arista posterior une dos vértices que ya están conectados, así que se omite.</p>
      <p>Por qué funciona aquí el método voraz: para cualquier manera de dividir los vértices en dos grupos, la arista más ligera entre los grupos pertenece a algún árbol generador mínimo (si un árbol usara una arista más pesada que cruza entre ellos, cambiarla por la más ligera costaría menos). Kruskal solo toma aristas así. El <b>algoritmo de Prim</b>, en cambio, hace crecer un solo árbol desde un vértice inicial, agregando siempre la arista más ligera que sale de él, y llega al mismo total.</p>
    `,
    cam: cam('mst'), lit: 'mstGraph', look: {}, scene: 'mst',
    fig: "El algoritmo de Kruskal",
  },
  {
    kicker: '6.5', title: "Caminos más cortos", sub: "El algoritmo de Dijkstra",
    body: `
      <p class="lede">En el mismo grafo ponderado, ¿cuál es la ruta más corta de A a cada uno de los demás vértices? El <b>algoritmo de Dijkstra</b> (1959) lo resuelve para cualquier grafo con pesos no negativos.</p>
      <p>Mantén una distancia provisional para cada vértice: 0 para A y ∞ para los demás. Repetidamente <b>fija</b> el vértice no fijado con la menor distancia provisional y luego actualiza a sus vecinos: si pasar por él es más corto, reduce sus distancias.</p>
      ${tbl(['settled', "distancia desde A", "camino más corto"], M.DIJK.order.map(v => [W[v], M.DIJK.dist[v], M.pathTo(v).map(j => W[j]).join(' → ')]))}
      <p>Por qué es seguro fijar el vértice más cercano: cualquier otra ruta hacia él saldría de la región fijada por un vértice igual de lejano o más, y los pesos no pueden ser negativos, así que esa ruta no es más corta.</p>
      <p>El árbol de caminos más cortos <b>no</b> es el árbol generador mínimo. Usa A–B (peso 4) para llegar directo a B, mientras que el árbol generador usó B–C (3), que es más barato para la red pero deja a B a ${M.DIJK.dist[2] + 3} de A en lugar de a ${M.DIJK.dist[1]}. Minimizar el total y minimizar cada distancia son objetivos distintos.</p>
      <p>Las aplicaciones de mapas, el enrutamiento en internet (el protocolo OSPF ejecuta Dijkstra en cada enrutador) y la búsqueda de rutas en los videojuegos se basan en esta idea.</p>
    `,
    cam: cam('dijkstra'), lit: 'dijGraph', look: {}, scene: 'dijkstra',
    fig: "El algoritmo de Dijkstra",
  },
  {
    kicker: '6.6', title: "Coloración y grafos planos", sub: "V − E + F = 2",
    body: `
      <p class="lede">Una <b>coloración</b> asigna un color a cada vértice de modo que los vértices adyacentes difieran. El menor número de colores que funciona es el <b>número cromático</b> ${t('\\chi(G)')}.</p>
      <p>La coloración modela conflictos: los exámenes que comparten un estudiante deben ir en horarios distintos, y las torres de radio que están cerca deben usar frecuencias distintas. El número cromático es la menor cantidad de horarios o frecuencias necesarios.</p>
      <p>La figura colorea una <b>rueda</b>: un borde de 5 vértices en un ciclo y un centro unido a todos ellos. Un ciclo impar no puede alternar dos colores, así que el borde necesita 3; el centro toca a todos, así que necesita un 4.º. ${t(`\\chi = ${M.CHROMATIC}`)}. Colorear un vértice a la vez con el primer color que sirva (el método <b>voraz</b>) resulta dar aquí este resultado, pero en general puede usar más colores de los necesarios.</p>
      <p>Un grafo es <b>plano</b> si puede dibujarse sin que se crucen sus aristas. Entonces divide el plano en <b>caras</b> (contando la exterior) y, para un grafo plano conexo, se cumple la <b>fórmula de Euler</b>:</p>
      <div class="eq">${tex("V - E + F = 2")}</div>
      <p>Para la rueda: ${M.CV} − ${M.CEN} + ${M.CF} = ${M.CV - M.CEN + M.CF} (cinco triángulos y la cara exterior). Las aristas de un cubo dan 8 − 12 + 6 = 2.</p>
      <p>La fórmula de Euler muestra que ${t('K_5')} y ${t('K_{3,3}')} no son planos. Y el <b>teorema de los cuatro colores</b> (Appel y Haken, 1976, la primera demostración importante que dependió de una computadora) dice que todo grafo plano puede colorearse con a lo más cuatro colores: todo mapa, coloreado de modo que los países vecinos difieran.</p>
    `,
    cam: cam('color'), lit: 'colors', look: {}, scene: 'color',
    fig: "Cuatro colores para una rueda",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bridges: { text: "Los siete puentes, una arista por cada uno. Dos pares de puentes unen las mismas masas de tierra.", facts: () => [['bridges', M.BRIDGES.length]] },
  land: { text: "Las cuatro masas de tierra, un vértice por cada una, rotulados con sus grados.", facts: () => M.LAND.map((l, i) => [l, M.KDEG[i]]) },
  hEdges: { text: "Las aristas, agregadas una a la vez. Cada una suma 1 a dos grados.", facts: s => [['edges', M.reveal(at(s, 'degree'), 'degree', M.HE.length).k]] },
  hVerts: { text: "Los vértices, rotulados con sus grados. Los impares (en rojo) siempre son una cantidad par.", facts: () => [["suma de grados", M.HSUM], ['edges', M.HE.length]] },
  house: { text: "La casa: un cuadrado, sus dos diagonales y un techo. Trazada de un solo trazo.", facts: () => [['edges', M.EE.length], ['path', M.WALK.map(([v]) => v).join('→')]] },
  houseVerts: { text: "Sus vértices. Exactamente dos tienen grado impar, así que un camino euleriano va de uno al otro.", facts: () => [['degrees', M.EDEG.join(', ')]] },
  tree: { text: `Un árbol con ${M.TN} vértices y ${M.TE.length} aristas: conexo, sin ciclos, con un camino entre cada dos vértices.`, facts: () => [['edges', `${M.TN} − 1 = ${M.TE.length}`]] },
  extra: { text: "Una arista más: sus extremos ya estaban unidos por un camino, así que cierra un ciclo.", facts: () => [['cycle', '3 – 1 – 4 – 3']] },
  mstGraph: { text: "El algoritmo de Kruskal: las aristas azules se toman; una arista roja se omitió porque cerraría un ciclo.", facts: s => { const k = M.mstAt(at(s, 'mst')).k; return [["aristas consideradas", k], ["peso del árbol", M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((t2, [e]) => t2 + M.WE[e][2], 0)]]; } },
  dijGraph: { text: "El algoritmo de Dijkstra desde A: los vértices azules están fijados, con sus distancias finales; las aristas azules forman el árbol de caminos más cortos.", facts: s => { const k = M.dijkAt(at(s, 'dijkstra')).k; return M.DIJK.order.slice(0, k).map(v => [W[v], M.DIJK.dist[v]]); } },
  wheel: { text: "Una rueda: un ciclo de 5 vértices y un centro unido a cada vértice del borde. Es plana.", facts: () => [["V, E, F", `${M.CV}, ${M.CEN}, ${M.CF}`]] },
  colors: { text: "Una coloración propia con rojo, azul, gris y negro: ninguna arista une dos vértices del mismo color.", facts: () => [['colors', M.CHROMATIC]] },
};
