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
    kicker: 'Chapter 6', title: 'Graphs and trees', sub: 'dots and lines, and what they model',
    body: `
      <p class="lede">In 1736 the city of Königsberg had seven bridges joining two river banks, an island and an eastern piece of land. Could a walk cross every bridge exactly once?</p>
      <p>Leonhard Euler saw that the shape of the city did not matter, only which land touched which bridge. He drew each land mass as a point and each bridge as a line between two points: a <b>graph</b>.</p>
      <p>Then he counted. A walk that enters a land mass must leave it, using two bridges each time it passes through, so every land mass except the start and the end needs an <b>even</b> number of bridges. In Königsberg the counts are ${M.KDEG.join(', ')}: all ${M.KODD} are odd. No such walk exists.</p>
      <p>That argument began graph theory. A graph ${t('G = (V, E)')} is a set of <b>vertices</b> and a set of <b>edges</b>, each joining two vertices. Graphs model road maps, social networks, the links of the web, circuits, molecules and the dependencies between tasks.</p>
      <p>This chapter covers degrees (6.1), Euler paths (6.2), trees (6.3), minimum spanning trees (6.4), shortest paths (6.5), and coloring and planar graphs (6.6).</p>`,
    cam: cam('open'), lit: 'land', look: {}, scene: 'open',
    fig: 'The bridges of Königsberg',
  },
  {
    kicker: '6.1', title: 'Degrees and the handshake lemma', sub: 'every edge has two ends',
    body: `
      <p class="lede">The <b>degree</b> of a vertex, ${t('\\deg(v)')}, is the number of edges that meet it. Two vertices joined by an edge are <b>adjacent</b>.</p>
      <p><b>The handshake lemma.</b> In any graph,</p>
      <div class="eq">${tex('\\sum_{v \\in V} \\deg(v) = 2|E|')}</div>
      <p>since each edge adds 1 to the degree of each of its two ends. In the figure the edges arrive one at a time; the degree total always equals twice the number of edges, ending at ${M.HSUM} = 2 × ${M.HE.length}.</p>
      <p>A consequence: the number of odd-degree vertices is always <b>even</b> (here ${M.HDEG.filter(d => d % 2).length}). So at a party, the number of people who shook an odd number of hands is even.</p>
      <p>Some vocabulary. A <b>path</b> is a sequence of edges joining a sequence of distinct vertices; a <b>cycle</b> is a path that returns to its start. A graph is <b>connected</b> if every two vertices are joined by a path. The <b>complete graph</b> ${t('K_n')} has an edge between every pair: ${t('\\binom{n}{2}')} edges (Chapter 4’s handshakes). A graph is <b>bipartite</b> if its vertices split into two groups with every edge going between them; that happens exactly when it has no odd cycle.</p>
      <p>A computer stores a graph as an <b>adjacency list</b> (each vertex’s neighbors) or an <b>adjacency matrix</b> (a table with a 1 where two vertices are adjacent).</p>`,
    cam: cam('degree'), lit: 'hVerts', look: {}, scene: 'degree',
    fig: 'Degrees add to twice the edges',
  },
  {
    kicker: '6.2', title: 'Euler paths and circuits', sub: 'every edge exactly once',
    body: `
      <p class="lede">An <b>Euler path</b> uses every edge of a graph exactly once. An <b>Euler circuit</b> does that and ends where it started.</p>
      <p><b>Euler’s theorem.</b> A connected graph has an Euler circuit if and only if every vertex has even degree. It has an Euler path (but no circuit) if and only if exactly two vertices have odd degree, and then the path must start at one of them and end at the other.</p>
      <p>The “house” in the figure is a square with both diagonals and a roof. Its degrees are ${M.EDEG.join(', ')}: exactly two odd, the bottom corners. So it can be drawn in one stroke, starting at one bottom corner and ending at the other. The pen traces one such path:</p>
      <p>${M.WALK.map(([v]) => v).join(' → ')}</p>
      <p>The proof is constructive. <b>Hierholzer’s algorithm</b> (1873) walks until it gets stuck, which can only happen at the end vertex, then splices in detours through any unused edges. It runs in time proportional to the number of edges.</p>
      <p>A <b>Hamilton path</b> instead visits every <i>vertex</i> exactly once. It sounds similar, but no simple test like Euler’s is known: deciding whether a graph has one is NP-complete, and finding the shortest Hamilton cycle is the traveling salesperson problem.</p>`,
    cam: cam('euler', { dy: 0.5 }), lit: 'house', look: {}, scene: 'euler',
    fig: 'One stroke',
  },
  {
    kicker: '6.3', title: 'Trees', sub: 'connected, and no cycles',
    body: `
      <p class="lede">A <b>tree</b> is a connected graph with no cycles. Family trees, file systems, the HTML of a web page and the decision trees of Chapter 4 are all trees.</p>
      <p>For a graph with <i>n</i> vertices, these are equivalent:</p>
      <ul>
        <li>it is a tree;</li>
        <li>every two vertices are joined by exactly one path;</li>
        <li>it is connected and has exactly ${t('n - 1')} edges;</li>
        <li>it has no cycles and has exactly ${t('n - 1')} edges.</li>
      </ul>
      <p>The figure’s tree has ${M.TN} vertices and ${M.TE.length} edges. Adding any edge between two of its vertices creates a cycle, because the two were already joined by a path: the red edge 3–4 closes 3 – 1 – 4. Removing any edge disconnects it.</p>
      <p>Why ${t('n - 1')}: a tree with at least two vertices has a <b>leaf</b> (a vertex of degree 1; follow a longest path to its end). Remove the leaf and its edge and what remains is a smaller tree, so induction on <i>n</i> gives the count.</p>
      <p>A <b>rooted tree</b> picks one vertex as the root, which gives every other vertex a parent and turns the tree into a hierarchy. A <b>binary tree</b> lets each vertex have at most two children; one of height <i>h</i> holds at most ${t('2^{h+1} - 1')} vertices, which is why balanced search trees find an item among a million in about 20 steps.</p>`,
    cam: cam('trees'), lit: 'extra', look: {}, scene: 'trees',
    fig: 'A tree, and one edge too many',
  },
  {
    kicker: '6.4', title: 'Spanning trees', sub: 'Kruskal’s algorithm',
    body: `
      <p class="lede">A <b>spanning tree</b> of a connected graph is a tree that uses every vertex and some of the edges. If the edges have <b>weights</b> (costs, lengths), a <b>minimum spanning tree</b> is one of least total weight: the cheapest way to connect everything, as in laying cable between towns.</p>
      <p><b>Kruskal’s algorithm</b> (1956) is greedy: sort the edges from lightest to heaviest, and take each one unless it would close a cycle with the edges already taken. Stop after ${t('n - 1')} edges.</p>
      ${tbl(['edge', 'weight', 'decision'], M.KRUSKAL.map(([k, ok]) => [nm(k), M.WE[k][2], ok ? 'take' : 'skip: closes a cycle']))}
      <p>The tree uses ${M.MST.map(nm).join(', ')}, with total weight ${M.MST_W}. Once five edges are in, every later edge joins two vertices that are already connected, so it is skipped.</p>
      <p>Why greedy works here: for any way of splitting the vertices into two groups, the lightest edge between the groups belongs to some minimum spanning tree (if a tree used a heavier crossing edge, swapping it for the lighter one would cost less). Kruskal only ever takes such an edge. <b>Prim’s algorithm</b> grows one tree from a start vertex instead, always adding the lightest edge leaving it, and reaches the same total.</p>`,
    cam: cam('mst'), lit: 'mstGraph', look: {}, scene: 'mst',
    fig: 'Kruskal’s algorithm',
  },
  {
    kicker: '6.5', title: 'Shortest paths', sub: 'Dijkstra’s algorithm',
    body: `
      <p class="lede">On the same weighted graph, what is the shortest route from A to every other vertex? <b>Dijkstra’s algorithm</b> (1959) answers it for any graph with non-negative weights.</p>
      <p>Keep a tentative distance for each vertex, 0 for A and ∞ for the rest. Repeatedly <b>settle</b> the unsettled vertex with the smallest tentative distance, then update its neighbors: if going through it is shorter, lower their distances.</p>
      ${tbl(['settled', 'distance from A', 'shortest path'], M.DIJK.order.map(v => [W[v], M.DIJK.dist[v], M.pathTo(v).map(j => W[j]).join(' → ')]))}
      <p>Why it is safe to settle the nearest vertex: any other route to it would leave the settled region through a vertex at least as far away, and weights cannot be negative, so that route is no shorter.</p>
      <p>The shortest-path tree is <b>not</b> the minimum spanning tree. It uses A–B (weight 4) to reach B directly, where the spanning tree used B–C (3), which is cheaper for the network but makes B ${M.DIJK.dist[2] + 3} from A instead of ${M.DIJK.dist[1]}. Minimizing the total and minimizing each distance are different goals.</p>
      <p>Map apps, internet routing (the OSPF protocol runs Dijkstra on each router) and game pathfinding all rest on this idea.</p>`,
    cam: cam('dijkstra'), lit: 'dijGraph', look: {}, scene: 'dijkstra',
    fig: 'Dijkstra’s algorithm',
  },
  {
    kicker: '6.6', title: 'Coloring and planar graphs', sub: 'V − E + F = 2',
    body: `
      <p class="lede">A <b>coloring</b> gives each vertex a color so that adjacent vertices differ. The fewest colors that work is the <b>chromatic number</b> ${t('\\chi(G)')}.</p>
      <p>Coloring models conflicts: exams that share a student must go in different time slots, and radio towers that are close must use different frequencies. The chromatic number is the fewest slots or frequencies needed.</p>
      <p>The figure colors a <b>wheel</b>: a rim of 5 vertices in a cycle, and a hub joined to all of them. An odd cycle cannot alternate two colors, so the rim needs 3; the hub touches all of them, so it needs a 4th. ${t(`\\chi = ${M.CHROMATIC}`)}. Coloring one vertex at a time with the first color that fits (the <b>greedy</b> method) happens to find this here, but in general it can use more colors than necessary.</p>
      <p>A graph is <b>planar</b> if it can be drawn with no edges crossing. Then it divides the plane into <b>faces</b> (counting the outside), and for a connected planar graph <b>Euler’s formula</b> holds:</p>
      <div class="eq">${tex('V - E + F = 2')}</div>
      <p>For the wheel: ${M.CV} − ${M.CEN} + ${M.CF} = ${M.CV - M.CEN + M.CF} (five triangles and the outside). A cube’s edges give 8 − 12 + 6 = 2.</p>
      <p>Euler’s formula shows that ${t('K_5')} and ${t('K_{3,3}')} are not planar. And the <b>four color theorem</b> (Appel and Haken, 1976, the first major proof to rely on a computer) says every planar graph can be colored with at most four colors: every map, colored so that neighboring countries differ.</p>`,
    cam: cam('color'), lit: 'colors', look: {}, scene: 'color',
    fig: 'Four colors for a wheel',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bridges: { text: 'The seven bridges, one edge each. Two pairs of bridges join the same land masses.', facts: () => [['bridges', M.BRIDGES.length]] },
  land: { text: 'The four land masses, one vertex each, labeled with their degrees.', facts: () => M.LAND.map((l, i) => [l, M.KDEG[i]]) },
  hEdges: { text: 'The edges, added one at a time. Each adds 1 to two degrees.', facts: s => [['edges', M.reveal(at(s, 'degree'), 'degree', M.HE.length).k]] },
  hVerts: { text: 'The vertices, labeled with their degrees. The odd ones (red) always come in an even number.', facts: () => [['degree sum', M.HSUM], ['edges', M.HE.length]] },
  house: { text: 'The house: a square, both diagonals and a roof. Traced in one stroke.', facts: () => [['edges', M.EE.length], ['path', M.WALK.map(([v]) => v).join('→')]] },
  houseVerts: { text: 'Its vertices. Exactly two have odd degree, so an Euler path runs from one to the other.', facts: () => [['degrees', M.EDEG.join(', ')]] },
  tree: { text: `A tree with ${M.TN} vertices and ${M.TE.length} edges: connected, no cycles, one path between any two vertices.`, facts: () => [['edges', `${M.TN} − 1 = ${M.TE.length}`]] },
  extra: { text: 'One edge more: its ends were already joined by a path, so it closes a cycle.', facts: () => [['cycle', '3 – 1 – 4 – 3']] },
  mstGraph: { text: 'Kruskal’s algorithm: blue edges are taken; a red edge was skipped because it would close a cycle.', facts: s => { const k = M.mstAt(at(s, 'mst')).k; return [['edges considered', k], ['tree weight', M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((t2, [e]) => t2 + M.WE[e][2], 0)]]; } },
  dijGraph: { text: 'Dijkstra’s algorithm from A: blue vertices are settled, with their final distances; blue edges form the shortest-path tree.', facts: s => { const k = M.dijkAt(at(s, 'dijkstra')).k; return M.DIJK.order.slice(0, k).map(v => [W[v], M.DIJK.dist[v]]); } },
  wheel: { text: 'A wheel: a 5-cycle and a hub joined to every rim vertex. It is planar.', facts: () => [['V, E, F', `${M.CV}, ${M.CEN}, ${M.CF}`]] },
  colors: { text: 'A proper coloring with red, blue, gray and black: no edge joins two vertices of the same color.', facts: () => [['colors', M.CHROMATIC]] },
};
