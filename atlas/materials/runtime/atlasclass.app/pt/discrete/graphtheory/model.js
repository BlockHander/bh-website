// Graphs and trees: every graph the pages describe and the figure draws, and every degree, path, tree and distance
// computed from it here (Euler path by Hierholzer's algorithm, minimum spanning tree by Kruskal's, distances by
// Dijkstra's). Each scene reads one clock (seconds) through T(s, key), its time within its own loop; with reduced
// motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { open: 16, degree: 16, euler: 18, trees: 16, mst: 20, dijkstra: 20, color: 16 };
export const STILL = { open: 14, degree: 14, euler: 16, trees: 13, mst: 18, dijkstra: 18, color: 14 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
// k of n items revealed over [a, b] of the loop, and how far the next one is
export const reveal = (t, key, n, a = 0.04, b = 0.8) => { const g = ss(a, b, t / RUN[key]) * n; return { k: Math.min(n, Math.floor(g + 1e-9)), w: frac(g) }; };
export const degrees = (n, E) => { const d = Array(n).fill(0); for (const [a, b] of E) { d[a]++; d[b]++; } return d; };

// ---------- opener: the seven bridges of Königsberg ----------
// land masses: 0 north bank, 1 south bank, 2 the island (Kneiphof), 3 the eastern land; 7 bridges
export const LAND = ["margem norte", "margem sul", 'island', 'east'];
export const BRIDGES = [[0, 2], [0, 2], [1, 2], [1, 2], [0, 3], [1, 3], [2, 3]];
export const KDEG = degrees(4, BRIDGES);                                  // 3, 3, 5, 3
export const KODD = KDEG.filter(d => d % 2).length;                       // 4

// ---------- 6.1 degrees and the handshake lemma ----------
export const HN = 6;
export const HE = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 3], [1, 4]];
export const degAfter = k => degrees(HN, HE.slice(0, k));
export const HDEG = degAfter(HE.length), HSUM = HDEG.reduce((a, b) => a + b, 0);

// ---------- 6.2 Euler paths: the "house" (a square with both diagonals and a roof) ----------
// 0 bottom left, 1 bottom right, 2 top right, 3 top left, 4 roof peak
export const EN = 5;
export const EE = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3], [3, 4], [2, 4]];
export const EDEG = degrees(EN, EE);
export const EODD = EDEG.map((d, i) => [d, i]).filter(([d]) => d % 2).map(([, i]) => i);
// Hierholzer's algorithm from the first odd vertex: the walk as a list of vertices, and the edges in order
export const eulerWalk = (n, E, start) => {
  const adj = Array.from({ length: n }, () => []), used = Array(E.length).fill(false);
  E.forEach(([a, b], k) => { adj[a].push([b, k]); adj[b].push([a, k]); });
  const stack = [[start, -1]], out = [];
  while (stack.length) {
    const [v] = stack.at(-1), nx = adj[v].find(([, k]) => !used[k]);
    if (nx) { used[nx[1]] = true; stack.push([nx[0], nx[1]]); } else out.push(stack.pop());
  }
  return out.reverse();                                                   // [vertex, edge used to arrive]
};
export const WALK = eulerWalk(EN, EE, EODD[0]);
export const eulerAt = t => reveal(t, 'euler', EE.length, 0.04, 0.85);

// ---------- 6.3 trees ----------
export const TN = 8;
export const TE = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 7]];
export const EXTRA = [3, 4];                                              // adding it closes the cycle 3–1–4
export const treesAt = t => { const u = t / RUN.trees; return { k: Math.min(TE.length, Math.floor(ss(0.04, 0.55, u) * TE.length + 1e-9)), extra: gb(u, 0.65, 0.72, 0.92, 0.97) }; };

// ---------- 6.4 and 6.5: one weighted graph, A … F ----------
export const WN = ['A', 'B', 'C', 'D', 'E', 'F'];
export const WE = [[0, 1, 4], [0, 2, 2], [1, 2, 3], [1, 3, 10], [2, 4, 3], [4, 3, 4], [3, 5, 11], [4, 5, 7], [2, 3, 8]];
// Kruskal: edges by weight; take one unless it closes a cycle (union–find)
export const KRUSKAL = (() => {
  const p = WN.map((_, i) => i), find = x => (p[x] === x ? x : (p[x] = find(p[x])));
  return [...WE.keys()].sort((a, b) => WE[a][2] - WE[b][2]).map(k => { const [a, b] = WE[k], ra = find(a), rb = find(b); if (ra !== rb) p[ra] = rb; return [k, ra !== rb]; });
})();                                                                     // [edge index, taken]
export const MST = KRUSKAL.filter(([, ok]) => ok).map(([k]) => k);
export const MST_W = MST.reduce((s, k) => s + WE[k][2], 0);
export const mstAt = t => reveal(t, 'mst', KRUSKAL.length, 0.04, 0.85);
// Dijkstra from A: the order vertices settle in, each with its distance and the edge it was reached by
export const DIJK = (() => {
  const n = WN.length, dist = Array(n).fill(Infinity), via = Array(n).fill(-1), done = Array(n).fill(false), order = [];
  dist[0] = 0;
  for (let it = 0; it < n; it++) {
    let v = -1; for (let i = 0; i < n; i++) if (!done[i] && (v < 0 || dist[i] < dist[v])) v = i;
    done[v] = true; order.push(v);
    WE.forEach(([a, b, w], k) => { const u = a === v ? b : b === v ? a : -1; if (u >= 0 && !done[u] && dist[v] + w < dist[u]) { dist[u] = dist[v] + w; via[u] = k; } });
  }
  return { dist, via, order };
})();
export const dijkAt = t => reveal(t, 'dijkstra', WN.length, 0.04, 0.85);
export const pathTo = v => { const out = [v]; while (DIJK.via[out[0]] >= 0) { const [a, b] = WE[DIJK.via[out[0]]]; out.unshift(a === out[0] ? b : a); } return out; };

// ---------- 6.6 coloring and planarity: the wheel with 5 spokes ----------
// rim 0 … 4 (a 5-cycle), hub 5
export const CN = 6;
export const CE = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [5, 0], [5, 1], [5, 2], [5, 3], [5, 4]];
// greedy coloring in vertex order: each takes the smallest color no colored neighbor has
export const GREEDY = (() => { const c = Array(CN).fill(-1); for (let v = 0; v < CN; v++) { const used = new Set(CE.filter(e => e.includes(v)).map(([a, b]) => c[a === v ? b : a]).filter(x => x >= 0)); let k = 0; while (used.has(k)) k++; c[v] = k; } return c; })();
export const CHROMATIC = Math.max(...GREEDY) + 1;
export const COLOR_PALS = ['red', 'blue', 'dark', 'ink'];
export const COLOR_NAMES = ['red', 'blue', 'gray', 'black'];
// Euler's formula on the wheel drawn flat: faces are the 5 triangles and the outside
export const CV = CN, CEN = CE.length, CF = 5 + 1;
export const colorAt = t => reveal(t, 'color', CN, 0.04, 0.7);
