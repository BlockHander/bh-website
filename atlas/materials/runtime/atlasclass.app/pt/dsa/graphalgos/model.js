// Graph algorithms: every program the pages quote (Python) and the figure runs, as its source and a JS run of the same
// steps through ../film.js. Every number the text, the readout and the plates quote is computed here. A graph is
// vertices (discs, at fixed places) and edges (rods, or arrows when directed, with their weights at the middle).
import { film, P, N, clock, frac, smooth } from '../film.js';
export { frac, smooth };

// a graph: V { name: [c, r] }, E [[u, v, w]], directed or not
const mk = (V, E, directed = false) => ({ V, E, directed, names: Object.keys(V) });
export const adj = G => { const A = Object.fromEntries(G.names.map(v => [v, []])); for (const [u, v, w] of G.E) { A[u].push([v, w]); if (!G.directed) A[v].push([u, w]); } for (const v of G.names) A[v].sort((a, b) => a[0] < b[0] ? -1 : 1); return A; };
const eid = (u, v) => 'e' + [u, v].join('');
// the edge's id whichever way round it is stored
const edgeOf = (G, u, v) => G.E.find(([a, b]) => (a === u && b === v) || (!G.directed && a === v && b === u));
const idOf = (G, u, v) => { const e = edgeOf(G, u, v); return eid(e[0], e[1]); };
function draw(f, G, { weights = true, hue = 'paper' } = {}) {
  for (const v of G.names) f.set('v' + v, { c: G.V[v][0], r: G.V[v][1], v, shape: 'node', hue });
  for (const [u, v, w] of G.E) f.edge(eid(u, v), { a: 'v' + u, b: 'v' + v, dir: G.directed, label: weights && w !== undefined ? String(w).replace('-', '−') : '', hue: 'ink' });
}

// ---------- the weighted graph of the opener, 6.1, 6.5 and 6.7 ----------
export const G1 = mk({ A: [0, 1.5], B: [2.5, 0], C: [2.5, 3], D: [5, 0], E: [5, 3], F: [7.5, 1.5] },
  [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'E', 7], ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 3]]);
export const SRC = 'A';

// ---------- Dijkstra (a binary-heap version; ties broken by name) ----------
export const DIJKSTRA = [
  "import heapq",
  "def dijkstra(adj, s):",
  "    dist = {v: float(\"inf\") for v in adj}",
  "    dist[s] = 0",
  "    pq = [(0, s)]",
  "    while pq:",
  "        d, u = heapq.heappop(pq)",
  "        if d > dist[u]:",
  "            continue              # a stale entry",
  "        for v, w in adj[u]:",
  "            if d + w < dist[v]:   # relax the edge",
  "                dist[v] = d + w",
  "                heapq.heappush(pq, (dist[v], v))",
  "    return dist",
];
export function dijkstra(G, s) {
  const A = adj(G), dist = Object.fromEntries(G.names.map(v => [v, Infinity])), prev = {}, done = new Set(), log = [];
  dist[s] = 0;
  while (done.size < G.names.length) {
    const u = G.names.filter(v => !done.has(v) && dist[v] < Infinity).sort((a, b) => dist[a] - dist[b] || (a < b ? -1 : 1))[0];
    if (u === undefined) break;
    done.add(u); const relax = [];
    for (const [v, w] of A[u]) if (!done.has(v) && dist[u] + w < dist[v]) { relax.push([v, dist[v], dist[u] + w]); dist[v] = dist[u] + w; prev[v] = u; }
    log.push({ u, d: dist[u], relax });
  }
  return { dist, prev, order: log.map(l => l.u), log };
}
export const DJ = dijkstra(G1, SRC);
export const pathTo = (prev, v) => { const p = [v]; while (prev[p[0]]) p.unshift(prev[p[0]]); return p; };
const fmtD = d => d === Infinity ? '∞' : String(d);
function dijkstraFilm({ table = false } = {}) {
  const f = film(), dist = Object.fromEntries(G1.names.map(v => [v, Infinity]));
  draw(f, G1);
  const T = () => table ? G1.names.forEach((v, k) => f.set('d' + v, { c: k * 1.25, r: 5.2, v: fmtD(dist[v]), hue: f.get('d' + v)?.hue || 'paper' })) : null;
  const notes = () => table ? [] : G1.names.map(v => N('n' + v, fmtD(dist[v]), G1.V[v][0], G1.V[v][1] + (G1.V[v][1] > 1.5 ? 0.9 : -0.9), "val em vermelho"));
  dist[SRC] = 0; T();
  f.set('v' + SRC, { hue: 'red' }).snap({ ro: `início em ${SRC}: dist ${SRC} = 0`, notes: notes(), line: { m: 3 } });
  for (const step of DJ.log) {
    f.set('v' + step.u, { hue: 'blue' }); if (table) f.set('d' + step.u, { hue: 'blue' });
    if (DJ.prev[step.u]) f.edge(idOf(G1, DJ.prev[step.u], step.u), { hue: 'blue' });
    f.snap({ ro: `fecha ${step.u}: o mais próximo ainda não fechado, a ${step.d}`, notes: notes(), line: { m: 6 } });
    for (const [v, , nd] of step.relax) {
      dist[v] = nd; f.set('v' + v, { hue: 'red' }).edge(idOf(G1, step.u, v), { hue: 'red' }); T(); if (table) f.set('d' + v, { v: nd, hue: 'red' });
      f.snap({ ro: `relaxa ${step.u}–${v}: ${step.d} + ${edgeOf(G1, step.u, v)[2]} = ${nd}`, notes: notes(), line: { m: 11 } });
      f.set('v' + v, { hue: 'paper' }).edge(idOf(G1, step.u, v), { hue: 'ink' }); if (table) f.set('d' + v, { hue: 'paper' });
      for (const [x, y] of Object.entries(DJ.prev)) if (f.get('v' + x).hue === 'blue') f.edge(idOf(G1, y, x), { hue: 'blue' });
    }
  }
  f.snap({ ro: `caminho mínimo até F: ${pathTo(DJ.prev, 'F').join(' → ')}, ${DJ.dist.F}`, notes: notes() }).hold(3);
  return f.F;
}

// ---------- 6.1 representations ----------
export const MATRIX = G1.names.map(u => G1.names.map(v => { const e = edgeOf(G1, u, v); return e ? e[2] : 0; }));
export const ADJ1 = adj(G1);
export const MX = 10;   // the matrix's first column, right of the graph
function reprFilm() {
  const f = film(); draw(f, G1);
  G1.names.forEach((u, i) => G1.names.forEach((v, j) => f.set(`m${u}${v}`, { c: MX + j, r: i - 0.5, v: MATRIX[i][j] || '', hue: MATRIX[i][j] ? 'paper' : 'base' })));
  f.snap({ ro: `${G1.names.length} vértices, ${G1.E.length} arestas` });
  for (const u of G1.names) {
    f.paint('paper', G1.names.map(x => 'v' + x)).set('v' + u, { hue: 'red' });
    G1.names.forEach((x, i) => G1.names.forEach((y, j) => f.set(`m${x}${y}`, { hue: x === u && MATRIX[i][j] ? 'red' : MATRIX[i][j] ? 'paper' : 'base' })));
    for (const [a, b] of G1.E) f.edge(eid(a, b), { hue: a === u || b === u ? 'red' : 'ink' });
    f.snap({ ro: `${u}: ${ADJ1[u].map(([v, w]) => `${v} (${w})`).join(', ')}
grau ${ADJ1[u].length}` });
  }
  f.paint('paper', G1.names.map(x => 'v' + x)); for (const [a, b] of G1.E) f.edge(eid(a, b), { hue: 'ink' });
  G1.names.forEach((x, i) => G1.names.forEach((y, j) => f.set(`m${x}${y}`, { hue: MATRIX[i][j] ? 'paper' : 'base' })));
  f.snap({ ro: `matriz: ${G1.names.length ** 2} células, ${2 * G1.E.length} preenchidas` }).hold(1);
  return f.F;
}

// ---------- 6.2 breadth-first search ----------
export const G2 = mk({ 0: [0, 1.5], 1: [2, 0], 2: [2, 3], 3: [4, 0], 4: [4, 3], 5: [6, 0], 6: [6, 3], 7: [8, 1.5] },
  [['0', '1'], ['0', '2'], ['1', '2'], ['1', '3'], ['2', '4'], ['3', '4'], ['3', '5'], ['4', '6'], ['5', '6'], ['5', '7'], ['6', '7']]);
export const BFS = [
  "from collections import deque",
  "def bfs(adj, s):",
  "    dist = {s: 0}",
  "    q = deque([s])",
  "    while q:",
  "        u = q.popleft()",
  "        for v in adj[u]:",
  "            if v not in dist:",
  "                dist[v] = dist[u] + 1",
  '                q.append(v)',
  "    return dist",
];
export function bfs(G, s) { const A = adj(G), dist = { [s]: 0 }, q = [s], order = [], parent = {}; while (q.length) { const u = q.shift(); order.push(u); for (const [v] of A[u]) if (!(v in dist)) { dist[v] = dist[u] + 1; parent[v] = u; q.push(v); } } return { dist, order, parent }; }
export const BF = bfs(G2, '0');
export const Q_ROW = 5.0;
function bfsFilm() {
  const f = film(), A = adj(G2), dist = { 0: 0 }, q = ['0'];
  draw(f, G2, { weights: false });
  const layQ = () => q.forEach((v, k) => f.set('q' + v, { c: k, r: Q_ROW, v, hue: 'blue' }));
  const notes = () => Object.entries(dist).map(([v, d]) => N('d' + v, String(d), G2.V[v][0], G2.V[v][1] + (G2.V[v][1] > 1.5 ? 0.9 : -0.9), 'val blue'));
  f.set('v0', { hue: 'blue' }); layQ();
  f.snap({ ro: "início em 0: distância 0", notes: notes(), line: { m: 3 } });
  while (q.length) {
    const u = q.shift(); f.del('q' + u); layQ();
    f.set('v' + u, { hue: 'red' }).snap({ ro: `desenfileira ${u} (distância ${dist[u]})`, notes: notes(), line: { m: 5 } });
    for (const [v] of A[u]) if (!(v in dist)) {
      dist[v] = dist[u] + 1; q.push(v); layQ();
      f.set('v' + v, { hue: 'blue' }).edge(idOf(G2, u, v), { hue: 'blue' });
      f.snap({ ro: `descobre ${v}: distância ${dist[v]}`, notes: notes(), line: { m: 8 } });
    }
    f.set('v' + u, { hue: 'dark' });
  }
  f.snap({ ro: `todos os vértices alcançados
mais distante: 7, a ${dist[7]} arestas`, notes: notes() }).hold(2);
  return f.F;
}

// ---------- 6.3 depth-first search, with discovery and finish times ----------
export const G3 = mk({ u: [0, 0], v: [2.5, 0], w: [5, 0], x: [0, 2.6], y: [2.5, 2.6], z: [5, 2.6] },
  [['u', 'v'], ['u', 'x'], ['x', 'v'], ['v', 'y'], ['y', 'x'], ['w', 'y'], ['w', 'z']], true);
export const DFS = [
  "def dfs(adj):",
  "    time, start, finish = 0, {}, {}",
  "    def visit(u):",
  "        nonlocal time",
  "        time += 1; start[u] = time",
  "        for v in adj[u]:",
  "            if v not in start:",
  '                visit(v)',
  "        time += 1; finish[u] = time",
  "    for u in adj:",
  "        if u not in start:",
  '            visit(u)',
  "    return start, finish",
];
export function dfs(G) {
  const A = adj(G), start = {}, finish = {}, log = [], kinds = {}; let t = 0;
  const visit = u => { start[u] = ++t; log.push(['start', u, t]); for (const [v] of A[u]) { if (!(v in start)) { kinds[u + v] = 'tree'; visit(v); } else if (!(v in finish)) kinds[u + v] = 'back'; else kinds[u + v] = start[u] < start[v] ? 'forward' : 'cross'; } finish[u] = ++t; log.push(['finish', u, t]); };
  for (const u of G.names) if (!(u in start)) visit(u);
  return { start, finish, log, kinds };
}
export const DF = dfs(G3);
function dfsFilm() {
  const f = film(), st = {}, fin = {};
  draw(f, G3, { weights: false });
  const notes = () => G3.names.filter(v => v in st).map(v => N('t' + v, `${st[v]}/${fin[v] ?? ''}`, G3.V[v][0] - 0.3, G3.V[v][1] + (G3.V[v][1] > 1 ? 0.95 : -0.95), 'val'));
  f.snap({ ro: "todos os vértices não visitados" });
  const A = adj(G3), stack = [];
  for (const [kind, u, t] of DF.log) {
    if (kind === 'start') {
      st[u] = t; f.set('v' + u, { hue: 'red' });
      if (stack.length) f.edge(eid(stack.at(-1), u), { hue: 'red' });
      stack.push(u);
      const back = A[u].filter(([v]) => DF.kinds[u + v] === 'back').map(([v]) => v);
      for (const v of back) f.edge(eid(u, v), { hue: 'dark' });
      f.snap({ ro: `descobre ${u} no instante ${t}${back.length ? `
aresta ${u}→${back[0]} volta a um vértice aberto: um ciclo` : ''}`, notes: notes(), line: { m: 4 } });
    } else {
      fin[u] = t; stack.pop(); f.set('v' + u, { hue: 'blue' });
      f.snap({ ro: `termina ${u} no instante ${t}`, notes: notes(), line: { m: 8 } });
    }
  }
  f.hold(2);
  return f.F;
}

// ---------- 6.4 topological sort (Kahn's algorithm; ties broken alphabetically) ----------
export const G4 = mk({ CS1: [0, 0], DM: [0, 2.8], CS2: [2.6, 0], ALG: [5.2, 1.4], SYS: [5.2, -1.4], OS: [7.8, -1.4], TH: [7.8, 1.4] },
  [['CS1', 'CS2'], ['CS2', 'ALG'], ['DM', 'ALG'], ['CS2', 'SYS'], ['SYS', 'OS'], ['ALG', 'TH']], true);
export const COURSE = { CS1: "Introdução à programação", DM: "Matemática discreta", CS2: "Estruturas de dados", ALG: "Algoritmos", SYS: "Sistemas computacionais", OS: "Sistemas operacionais", TH: "Teoria da computação" };
export const KAHN = [
  "def topo_sort(adj):",
  "    indeg = {u: 0 for u in adj}",
  "    for u in adj:",
  "        for v in adj[u]:",
  "            indeg[v] += 1",
  "    ready = [u for u in adj if indeg[u] == 0]",
  "    order = []",
  "    while ready:",
  "        u = ready.pop(0)",
  '        order.append(u)',
  "        for v in adj[u]:",
  "            indeg[v] -= 1",
  "            if indeg[v] == 0:",
  '                ready.append(v)',
  "    return order   # shorter than adj: a cycle",
];
export function kahn(G) { const A = adj(G), indeg = Object.fromEntries(G.names.map(v => [v, 0])); for (const [, v] of G.E) indeg[v]++; const ready = G.names.filter(v => indeg[v] === 0).sort(), order = [], log = []; while (ready.length) { const u = ready.shift(); order.push(u); const freed = []; for (const [v] of A[u]) if (--indeg[v] === 0) { ready.push(v); freed.push(v); } ready.sort(); log.push({ u, freed }); } return { order, log }; }
export const TOPO = kahn(G4);
export const TOPO_ROW = 5.0;
function topoFilm() {
  const f = film(); draw(f, G4, { weights: false });
  const indeg = Object.fromEntries(G4.names.map(v => [v, G4.E.filter(e => e[1] === v).length]));
  const notes = () => G4.names.filter(v => f.get('v' + v)?.hue !== 'dark').map(v => N('i' + v, `in ${indeg[v]}`, G4.V[v][0] - 0.4, G4.V[v][1] - 0.95, 'val grey'));
  f.snap({ ro: "grau de entrada: pré-requisitos ainda não cursados", notes: notes() });
  TOPO.log.forEach(({ u, freed }, k) => {
    f.set('v' + u, { hue: 'red' }).set('o' + u, { c: k * 1.25, r: TOPO_ROW, v: u, hue: 'red', w: 1.1, from: [G4.V[u][0], G4.V[u][1]] });
    for (const [a, b] of G4.E) if (a === u) { f.edge(eid(a, b), { hue: 'red' }); indeg[b]--; }
    f.snap({ ro: `cursa ${u}: sem pré-requisitos restantes${freed.length ? `
agora prontos: ${freed.join(', ')}` : ''}`, notes: notes(), line: { m: 9 } });
    f.set('v' + u, { hue: 'dark' }).set('o' + u, { hue: 'blue' }); for (const [a, b] of G4.E) if (a === u) f.edge(eid(a, b), { hue: 'dark' });
  });
  f.snap({ ro: `order: ${TOPO.order.join(', ')}` }).hold(2);
  return f.F;
}

// ---------- 6.6 negative weights: Bellman–Ford ----------
export const G5 = mk({ S: [0, 1.4], A: [3, 0], B: [3, 2.8], T: [6, 0] }, [['S', 'A', 4], ['S', 'B', 5], ['A', 'T', 2], ['B', 'A', -3]], true);
export const BELLMAN = [
  "def bellman_ford(vertices, edges, s):",
  "    dist = {v: float(\"inf\") for v in vertices}",
  "    dist[s] = 0",
  "    for _ in range(len(vertices) - 1):",
  "        for u, v, w in edges:",
  "            if dist[u] + w < dist[v]:",
  "                dist[v] = dist[u] + w",
  "    for u, v, w in edges:",
  "        if dist[u] + w < dist[v]:",
  "            raise ValueError(\"negative cycle\")",
  "    return dist",
];
export function bellmanFord(G, s) { const dist = Object.fromEntries(G.names.map(v => [v, Infinity])); dist[s] = 0; const rounds = []; for (let r = 0; r < G.names.length - 1; r++) { const ch = []; for (const [u, v, w] of G.E) if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; ch.push([u, v, dist[v]]); } rounds.push({ ch, dist: { ...dist } }); } const neg = G.E.some(([u, v, w]) => dist[u] + w < dist[v]); return { dist, rounds, neg }; }
// Dijkstra's greedy settling on the same graph, which settles A too early
export function dijkstraDirected(G, s) { const A = adj(G), dist = Object.fromEntries(G.names.map(v => [v, Infinity])), done = new Set(); dist[s] = 0; while (done.size < G.names.length) { const u = G.names.filter(v => !done.has(v)).sort((a, b) => dist[a] - dist[b])[0]; done.add(u); for (const [v, w] of A[u]) if (!done.has(v) && dist[u] + w < dist[v]) dist[v] = dist[u] + w; } return dist; }
export const BF5 = bellmanFord(G5, 'S'), DJ5 = dijkstraDirected(G5, 'S');
function bellmanFilm() {
  const f = film(), dist = Object.fromEntries(G5.names.map(v => [v, Infinity]));
  draw(f, G5); dist.S = 0;
  const notes = () => G5.names.map(v => N('n' + v, fmtD(dist[v]), G5.V[v][0], G5.V[v][1] + (G5.V[v][1] > 1.4 ? 0.9 : -0.9), "val em vermelho"));
  f.set('vS', { hue: 'blue' }).snap({ ro: "dist S = 0, todos os outros ∞", notes: notes(), line: { m: 2 } });
  BF5.rounds.forEach((R, r) => {
    for (const [u, v, w] of G5.E) {
      const better = dist[u] + w < dist[v];
      f.edge(eid(u, v), { hue: better ? 'red' : 'dark' });
      if (better) { dist[v] = dist[u] + w; f.set('v' + v, { hue: 'red' }); }
      f.snap({ ro: better ? `rodada ${r + 1}: ${u}→${v} melhora ${v} para ${dist[v]}` : `rodada ${r + 1}: ${u}→${v}, sem mudança`, notes: notes(), line: { m: better ? 6 : 5 } });
      f.edge(eid(u, v), { hue: 'ink' }); if (better) f.set('v' + v, { hue: 'paper' });
    }
  });
  f.snap({ ro: `T = ${BF5.dist.T} (Dijkstra diria ${DJ5.T})`, notes: notes() }).hold(2);
  return f.F;
}

// ---------- 6.7 minimum spanning tree: Kruskal with union–find ----------
export const KRUSKAL = [
  "def kruskal(vertices, edges):",
  "    parent = {v: v for v in vertices}",
  "    def find(v):",
  "        while parent[v] != v:",
  "            v = parent[v]",
  "        return v",
  "    tree = []",
  "    for w, u, v in sorted(edges):",
  "        ru, rv = find(u), find(v)",
  "        if ru != rv:              # no cycle",
  "            parent[ru] = rv",
  "            tree.append((u, v, w))",
  "    return tree",
];
export function kruskal(G) { const parent = Object.fromEntries(G.names.map(v => [v, v])), find = v => { while (parent[v] !== v) v = parent[v]; return v; }; const tree = [], log = []; for (const [u, v, w] of [...G.E].sort((a, b) => a[2] - b[2] || (a[0] + a[1] < b[0] + b[1] ? -1 : 1))) { const ru = find(u), rv = find(v); const take = ru !== rv; if (take) { parent[ru] = rv; tree.push([u, v, w]); } log.push({ u, v, w, take }); } return { tree, log, total: tree.reduce((s, e) => s + e[2], 0) }; }
export const MST = kruskal(G1);
function kruskalFilm() {
  const f = film(); draw(f, G1);
  f.snap({ ro: "arestas em ordem de peso" });
  let total = 0;
  for (const { u, v, w, take } of MST.log) {
    f.edge(eid(u, v), { hue: 'red' }).snap({ ro: `${u}–${v} (${w})`, line: { m: 8 } });
    if (take) { total += w; f.edge(eid(u, v), { hue: 'blue' }).set('v' + u, { hue: 'blue' }).set('v' + v, { hue: 'blue' }); f.snap({ ro: `${u}–${v} junta dois pedaços: pega
peso da árvore ${total}`, line: { m: 11 } }); }
    else { f.edge(eid(u, v), { hue: 'dark' }); f.snap({ ro: `${u}–${v} fecharia um ciclo: pula`, line: { m: 9 } }); }
  }
  f.snap({ ro: `${MST.tree.length} arestas = n − 1, peso ${MST.total}` }).hold(2);
  return f.F;
}

export const FILMS = { cover: dijkstraFilm(), repr: reprFilm(), bfs: bfsFilm(), dfs: dfsFilm(), topo: topoFilm(), dijkstra: dijkstraFilm({ table: true }), bellman: bellmanFilm(), mst: kruskalFilm() };
export const STEP = { cover: 1.4, repr: 1.8, bfs: 1.3, dfs: 1.3, topo: 1.7, dijkstra: 1.5, bellman: 1.4, mst: 1.4 };
export const STILL = { cover: 18, repr: 3, bfs: 12, dfs: 9, topo: 5, dijkstra: 18, bellman: 8, mst: 12 };
export const at = clock(FILMS, STEP, STILL);
