// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A graph is vertices
// (paper discs) joined by edges (rods, or arrows when directed) with their weights at the middle; the adjacency matrix,
// the BFS queue, the topological order and Dijkstra's distance table are rows of tiles beside it.
// Color code: red is what the step is about (the vertex being visited, the edge being relaxed or tried, the line
// running); blue the second quantity (the settled vertices and the shortest-path tree, the queue, the spanning tree).
// Dark is what is finished with or ruled out (a dequeued vertex, a back edge, an edge that would close a cycle).
import { stager } from '../algo.js';
import * as M from './model.js';

export const ST = { cover: 0, repr: 40, bfs: 80, dfs: 120, topo: 160, dijkstra: 200, bellman: 240, mst: 280 };
export const ORDER = Object.keys(ST);
const vx = (id, t) => `Simpul ${t.v}`;
const edgeName = G => k => { const e = G.E.find(([u, v]) => 'e' + u + v === k); return e ? `Sisi ${e[0]}${G.directed ? '→' : '–'}${e[1]}${e[2] !== undefined ? ` (bobot ${e[2]})` : ''}` : "Tepi"; };

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - 3.75, 1.5], {
    cvGraph: { title: "Sebuah graf berbobot", sub: `Algoritma Dijkstra dari ${M.SRC}: simpul yang sudah ditetapkan berwarna biru` },
  }, { main: 'cvGraph', tileName: vx, edgeName: edgeName(M.G1) });

  const rp = W.stage('repr', [ST.repr - 7.5, 2.0], {
    rpGraph: { title: "Grafik", sub: `${M.G1.names.length} simpul, ${M.G1.E.length} sisi berbobot` },
    rpMat: { title: "Matriks ketetanggaannya", sub: "baris u, kolom v: bobot sisi u–v" },
  }, { main: 'rpGraph', group: id => id[0] === 'm' ? 'rpMat' : 'rpGraph', tileName: (id, t) => id[0] === 'm' ? `Sel matriks ${id[1]}, ${id[2]}` : `Simpul ${t.v}`, edgeName: edgeName(M.G1) });
  rp.show(M.G1.names.flatMap((v, i) => [
    { cls: 'val grey', html: v, at: () => rp.W(M.MX + i, -1.4, 0.1) },
    { cls: 'val grey', html: v, at: () => rp.W(M.MX - 0.9, i - 0.5, 0.1) },
  ]));

  W.stage('bfs', [ST.bfs - 4, 0.6], {
    bfGraph: { title: "Sebuah graf tak berbobot", sub: "melebar dari 0: jarak dalam jumlah sisi" },
    bfQueue: { title: "Antrean", sub: "masuk pertama, keluar pertama" },
  }, { main: 'bfGraph', group: id => id[0] === 'q' ? 'bfQueue' : 'bfGraph', tileName: (id, t) => id[0] === 'q' ? `Simpul ${t.v} dalam antrean` : `Simpul ${t.v}`, edgeName: edgeName(M.G2),
    rows: [{ n: 8, c0: 0, r: M.Q_ROW, name: "antrean", asm: 'bfQueue', idx: false }], code: [{ k: 'm', lines: M.BFS, c: -0.6, r: M.Q_ROW + 1.6 }] });

  W.stage('dfs', [ST.dfs - 2.5, 1.4], {
    dfGraph: { title: "Sebuah graf berarah", sub: "mendalam: waktu penemuan/selesai" },
  }, { main: 'dfGraph', tileName: vx, edgeName: edgeName(M.G3), code: [{ k: 'm', lines: M.DFS, c: -0.6, r: 4.4 }] });

  const tp = W.stage('topo', [ST.topo - 3.9, 0.8], {
    tpGraph: { title: "Mata kuliah dan prasyaratnya", sub: "panah u → v: ambil u sebelum v" },
    tpOut: { title: "Sebuah urutan topologis", sub: "setiap mata kuliah sesudah prasyaratnya" },
  }, { main: 'tpGraph', group: id => id[0] === 'o' ? 'tpOut' : 'tpGraph', tileName: (id, t) => M.COURSE[t.v] || t.v, edgeName: edgeName(M.G4) });
  tp.show([{ cls: 'code', html: 'order', at: () => tp.W(-1.3, M.TOPO_ROW, 0.1) }]);

  const dj = W.stage('dijkstra', [ST.dijkstra - 3.75, 1.2], {
    djGraph: { title: "Graf berbobot", sub: `lintasan terpendek dari ${M.SRC}: pohonnya berwarna biru` },
    djTab: { title: "Tabel jarak", sub: "jarak terbaik yang ditemukan sejauh ini" },
  }, { main: 'djGraph', group: id => id[0] === 'd' ? 'djTab' : 'djGraph', tileName: (id, t) => id[0] === 'd' ? `dist[${id[1]}]` : `Simpul ${t.v}`, edgeName: edgeName(M.G1),
    code: [{ k: 'm', lines: M.DIJKSTRA, c: -0.6, r: 6.8 }] });
  dj.show([...M.G1.names.map((v, k) => ({ cls: 'val grey', html: v, at: () => dj.W(k * 1.25, 4.4, 0.1) })), { cls: 'code', html: 'dist', at: () => dj.W(-1.2, 5.2, 0.1) }]);

  W.stage('bellman', [ST.bellman - 3, 1.4], {
    bmGraph: { title: "Sebuah sisi negatif", sub: "B → A berbiaya −3" },
  }, { main: 'bmGraph', tileName: vx, edgeName: edgeName(M.G5), code: [{ k: 'm', lines: M.BELLMAN, c: -0.6, r: 4.4 }] });

  W.stage('mst', [ST.mst - 3.75, 1.4], {
    msGraph: { title: "Algoritma Kruskal", sub: "sisi teringan lebih dulu, kecuali ia menutup siklus" },
  }, { main: 'msGraph', tileName: vx, edgeName: edgeName(M.G1), code: [{ k: 'm', lines: M.KRUSKAL, c: -0.6, r: 4.6 }] });

  return W.done();
}
