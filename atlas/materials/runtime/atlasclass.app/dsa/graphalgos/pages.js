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
    kicker: 'Chapter 6', title: 'Graph algorithms', sub: 'vertices, edges, and the paths between them',
    body: `
      <p class="lede">A <b>graph</b> is a set of <b>vertices</b> joined by <b>edges</b>. Cities and roads, web pages and links, people and friendships, tasks and the order they must run in: anything made of things and connections between them is a graph, and the same few algorithms answer questions about all of them.</p>
      <p>The figure is a <b>weighted</b> graph: each edge has a length. <b>Dijkstra’s algorithm</b> finds the shortest route from ${M.SRC} to every vertex. The direct edge ${M.SRC}–B costs ${w(G1, 'A', 'B')}, but ${M.SRC}–C–B costs ${w(G1, 'A', 'C')} + ${w(G1, 'B', 'C')} = ${D.B}; the shortest route to F is ${path.join(' → ')}, length ${D.F}.</p>
      <p>We write <b>V</b> for the number of vertices and <b>E</b> for the number of edges (here V = ${G1.names.length}, E = ${G1.E.length}). Graph algorithms are measured in both: the best ones run in Θ(V + E), the time it takes just to read the graph.</p>
      <p>This chapter stores graphs (6.1), explores them breadth-first and depth-first (6.2–6.3), orders tasks (6.4), finds shortest paths with and without negative weights (6.5–6.6), and connects everything as cheaply as possible (6.7).</p>`,
    cam: cam([ST.cover - 0.4, -0.2, 0], 25), lit: 'cvGraph', look: { p: 0 }, scene: 'cover',
    fig: 'Shortest paths in a weighted graph',
  },
  {
    kicker: '6.1', title: 'Storing a graph', sub: 'adjacency lists and the adjacency matrix',
    body: `
      <p class="lede">An <b>adjacency list</b> stores, for each vertex, the list of its neighbors. An <b>adjacency matrix</b> is a V × V table whose cell (u, v) holds the edge’s weight, or nothing if there is no edge.</p>
      ${pre(['adj = {', ...G1.names.map(u => `    "${u}": [${M.ADJ1[u].map(([v, x]) => `("${v}", ${x})`).join(', ')}],`), '}'])}
      <p>The figure lights one vertex at a time: its list, its row of the matrix, and its edges. The number of neighbors is the vertex’s <b>degree</b>. Each undirected edge appears in two lists, so the degrees add up to 2E: here ${G1.names.map(deg).join(' + ')} = ${degSum} = 2 × ${G1.E.length}. For the same reason an undirected graph’s matrix is symmetric.</p>
      <table class="data"><tr><th></th><th>adjacency list</th><th>adjacency matrix</th></tr>
        <tr><td>memory</td><td>Θ(V + E)</td><td>Θ(V²)</td></tr>
        <tr><td>is there an edge u–v?</td><td>O(degree of u)</td><td>O(1)</td></tr>
        <tr><td>visit u’s neighbors</td><td>O(degree of u)</td><td>Θ(V)</td></tr></table>
      <p>Most real graphs are <b>sparse</b>: E is far below V². A road map has a few roads per intersection; a social network with a billion people has a few hundred friends each. Lists are the default; a matrix pays off only for <b>dense</b> graphs, or when constant-time edge checks matter.</p>`,
    cam: cam([ST.repr + 0.2, 0.0, 0], 44), lit: 'rpMat', look: { p: 1 }, scene: 'repr',
    fig: 'One graph, stored two ways',
  },
  {
    kicker: '6.2', title: 'Breadth-first search', sub: 'exploring in rings, with a queue',
    body: `
      <p class="lede"><b>Breadth-first search</b> (BFS) visits the start, then all its neighbors, then all of theirs, ring by ring. A <b>queue</b> (2.6) keeps the order: vertices are visited in the order they were discovered.</p>
      ${pre(M.BFS)}
      <p>The figure runs it from 0. Each vertex is <b>discovered</b> (blue, added to the queue) once, the first time an edge reaches it, and its distance is one more than the vertex it was reached from. The blue edges form the <b>BFS tree</b>.</p>
      <p>Because the queue hands out vertices in order of distance, BFS finds <b>shortest paths in an unweighted graph</b>: the fewest edges from the start. Vertex 7 is ${M.BF.dist[7]} edges away, and following the tree back from 7 gives one such path.</p>
      <p>Every vertex enters the queue at most once and every adjacency list is scanned once, so BFS runs in <b>Θ(V + E)</b>. It finds the fewest hops in a network, the degrees of separation between two people, and the fewest moves to solve a puzzle whose positions are vertices.</p>`,
    cam: cam([ST.bfs, -4.4, 0], 34), lit: 'bfGraph', look: { p: 2 }, scene: 'bfs',
    fig: 'Breadth-first search from 0',
  },
  {
    kicker: '6.3', title: 'Depth-first search', sub: 'going deep, then backing up',
    body: `
      <p class="lede"><b>Depth-first search</b> (DFS) follows edges as far as it can, then backs up to the last vertex with an unexplored edge. Recursion keeps the trail, like the call stack in 1.5.</p>
      ${pre(M.DFS)}
      <p>The figure is a <b>directed</b> graph: each edge has an arrow. A clock ticks once when DFS <b>discovers</b> a vertex (red) and once when it <b>finishes</b> it (blue), all its edges explored. Each label is discovery/finish: u ${times('u')}, v ${times('v')}, y ${times('y')}, x ${times('x')}. Nothing more is reachable from u, so DFS restarts at w (${times('w')}).</p>
      <p>The intervals nest like brackets: a vertex discovered while another is open finishes before it. An edge to a vertex still open (discovered, not finished) is a <b>back edge</b>: it leads to an ancestor on the current trail, so it closes a <b>cycle</b>. Here x → v closes v → y → x → v. A directed graph has a cycle exactly when DFS finds a back edge.</p>
      <p>DFS also runs in <b>Θ(V + E)</b>. It finds cycles, the pieces a graph falls into (its <b>connected components</b>), solves mazes, and underlies topological sorting.</p>`,
    cam: cam([ST.dfs, -2.9, 0], 31), lit: 'dfGraph', look: { p: 3 }, scene: 'dfs',
    fig: 'Depth-first search with discovery and finish times',
  },
  {
    kicker: '6.4', title: 'Topological sort', sub: 'an order that respects every arrow',
    body: `
      <p class="lede">A <b>directed acyclic graph</b> (DAG) has arrows but no cycles. A <b>topological order</b> lists its vertices so that every arrow points forward: every course after its prerequisites, every build step after the files it needs.</p>
      ${pre(M.KAHN)}
      <p><b>Kahn’s algorithm</b> counts each vertex’s <b>in-degree</b>, its incoming arrows (prerequisites not yet taken). Any vertex at 0 can go next; taking it removes its arrows, which may bring others to 0. The figure takes ready courses alphabetically: ${M.TOPO.order.join(', ')}.</p>
      <p>Other orders are just as valid (DM could go first); a DAG usually has many. If a cycle exists, its vertices never reach in-degree 0, and the order comes out shorter than the graph: that is how build tools and spreadsheets report a circular dependency.</p>
      <p>Each vertex and each edge is handled once: <b>Θ(V + E)</b>. DFS gives another way: list the vertices in decreasing finish time (6.3), since in a DAG every edge u → v has v finishing before u.</p>`,
    cam: cam([ST.topo + 0.4, -1.6, 0], 33), lit: 'tpOut', look: { p: 4 }, scene: 'topo',
    fig: 'Kahn’s algorithm on a course plan',
  },
  {
    kicker: '6.5', title: 'Dijkstra’s algorithm', sub: 'shortest paths with weights',
    body: `
      <p class="lede">With weights, the fewest edges is not the shortest path. <b>Dijkstra’s algorithm</b> keeps a best-known distance for every vertex (∞ at first) and repeatedly <b>settles</b> the closest unsettled vertex, then <b>relaxes</b> its edges: if going through it is shorter, the neighbor’s distance drops.</p>
      ${pre(M.DIJKSTRA)}
      <p>The figure settles ${M.DJ.order.map(v => `${v} (${D[v]})`).join(', ')}. D first gets 10 through C, then 8 through B; F first gets 14 through D, then 12 through E: the shortest route to F is ${path.join(' → ')}, ${D.F}, using the long edge C–E (${w(G1, 'C', 'E')}).</p>
      <p>Why is the closest unsettled vertex final? Any other route to it would have to leave the settled set through a vertex at least as far away, and with <b>no negative weights</b> the rest of that route cannot make it shorter.</p>
      <p>With a binary heap (4.6) as the priority queue, each vertex is popped once and each edge pushes at most once: <b>O((V + E) log V)</b>. Map routing, network routing (OSPF) and game pathfinding (A*, which adds a distance estimate) are built on it.</p>`,
    cam: cam([ST.dijkstra, -5.4, 0], 40), lit: 'djTab', look: { p: 5 }, scene: 'dijkstra',
    fig: 'Dijkstra’s algorithm with its distance table',
  },
  {
    kicker: '6.6', title: 'Negative weights', sub: 'where Dijkstra fails, and Bellman–Ford',
    body: `
      <p class="lede">A negative weight is a gain, not a cost: a refund on one leg of a trip, energy recovered going downhill. It breaks Dijkstra’s proof.</p>
      <p>In the figure, Dijkstra from S settles A at ${M.DJ5.A} (the edge S → A) before it settles B at ${M.DJ5.B}. The edge B → A costs −3, so S → B → A is ${M.BF5.dist.A}, but A was already final: Dijkstra reports T = ${M.DJ5.T}, while the shortest path S → B → A → T is ${M.BF5.dist.T}.</p>
      ${pre(M.BELLMAN)}
      <p><b>Bellman–Ford</b> settles nothing early. It relaxes <b>every</b> edge, V − 1 times. A shortest path uses at most V − 1 edges, and after round k every path of k edges has been accounted for, so the distances are then exact. Here the second round already gives T = ${M.BF5.dist.T}. Cost: <b>O(VE)</b>, slower than Dijkstra.</p>
      <p>If a cycle’s total weight is negative, going round it again always helps, and no shortest path exists. A final pass catches it: if any edge can still be relaxed, there is a <b>negative cycle</b>. In currency trading, with each exchange rate r stored as the weight −log r, a negative cycle is a loop of trades that ends with more money than it started.</p>`,
    cam: cam([ST.bellman, -3.0, 0], 31), lit: 'bmGraph', look: { p: 6 }, scene: 'bellman',
    fig: 'Bellman–Ford, edge by edge',
  },
  {
    kicker: '6.7', title: 'Minimum spanning trees', sub: 'connecting everything as cheaply as possible',
    body: `
      <p class="lede">A <b>spanning tree</b> connects all V vertices with V − 1 edges and no cycle. A <b>minimum spanning tree</b> (MST) has the least total weight: the cheapest network of cables, pipes or roads that reaches everyone.</p>
      ${pre(M.KRUSKAL)}
      <p><b>Kruskal’s algorithm</b> takes edges from lightest to heaviest and keeps one unless it would close a cycle. The figure takes ${M.MST.tree.map(([u, v, x]) => `${u}–${v} (${x})`).join(', ')} and skips ${firstSkip.u}–${firstSkip.v} (${firstSkip.w}), because A and B are already joined through C. Total: <b>${M.MST.total}</b>.</p>
      <p>Why is greedy safe here? Split the vertices into any two groups: the lightest edge crossing between them belongs to some MST (the <b>cut property</b>), and each edge Kruskal takes is the lightest joining its two pieces.</p>
      <p>A <b>union–find</b> structure tracks which piece each vertex is in; with union by rank and path compression its operations are nearly O(1), so sorting the edges dominates: <b>O(E log E)</b>. Prim’s algorithm grows one tree from a vertex instead, Dijkstra-style.</p>
      <p>The MST is not the shortest-path tree. Dijkstra’s tree from ${M.SRC} (6.5) uses C–E (${w(G1, 'C', 'E')}) and weighs ${sptW}; the MST weighs ${M.MST.total} but its path from ${M.SRC} to F is longer. One minimizes the whole network, the other each trip from one place.</p>`,
    cam: cam([ST.mst, -3.0, 0], 32), lit: 'msGraph', look: { p: 7 }, scene: 'mst',
    fig: 'Kruskal’s minimum spanning tree',
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvGraph: { text: `Six vertices, nine weighted edges. Settled vertices are blue; the red edge is being relaxed.`, facts: nowFacts('cover') },
  rpGraph: { text: 'The graph. The lit vertex’s edges are its adjacency list.', facts: nowFacts('repr') },
  rpMat: { text: 'The adjacency matrix: row u, column v holds the weight of u–v; empty cells are no edge. It is symmetric.', facts: () => [['cells', G1.names.length ** 2], ['filled', 2 * G1.E.length], ['sum of degrees', degSum]] },
  bfGraph: { text: 'BFS from 0: each number is the vertex’s distance in edges; blue edges form the BFS tree.', facts: nowFacts('bfs') },
  bfQueue: { text: 'The queue: discovered vertices wait here and leave from the front.', facts: () => [['visit order', M.BF.order.join(', ')]] },
  dfGraph: { text: 'DFS times, discovery/finish. Red: open; blue: finished; dark: a back edge (a cycle).', facts: () => M.G3.names.map(v => [v, times(v)]) },
  tpGraph: { text: 'Courses and prerequisites. The grey number is each course’s in-degree: prerequisites not yet taken.', facts: nowFacts('topo') },
  tpOut: { text: 'The order Kahn’s algorithm produces.', facts: () => M.TOPO.order.map((v, k) => [k + 1, M.COURSE[v]]) },
  djGraph: { text: 'Settled vertices and the shortest-path tree are blue; the edge being relaxed is red.', facts: nowFacts('dijkstra') },
  djTab: { text: 'The distance table: the best distance from A found so far, final once blue.', facts: () => G1.names.map(v => [v, D[v]]) },
  bmGraph: { text: 'Bellman–Ford relaxes every edge in each round. Red: an edge that just improved a distance.', facts: nowFacts('bellman') },
  msGraph: { text: 'Kruskal’s tree in blue; dark edges would have closed a cycle.', facts: nowFacts('mst') },
};
