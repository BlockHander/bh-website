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
const vx = (id, t) => `Đỉnh ${t.v}`;
const edgeName = G => k => { const e = G.E.find(([u, v]) => 'e' + u + v === k); return e ? `Cạnh ${e[0]}${G.directed ? '→' : '–'}${e[1]}${e[2] !== undefined ? ` (trọng số ${e[2]})` : ''}` : "Cạnh"; };

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - 3.75, 1.5], {
    cvGraph: { title: "Một đồ thị có trọng số", sub: `Thuật toán Dijkstra từ ${M.SRC}: các đỉnh đã chốt màu xanh` },
  }, { main: 'cvGraph', tileName: vx, edgeName: edgeName(M.G1) });

  const rp = W.stage('repr', [ST.repr - 7.5, 2.0], {
    rpGraph: { title: "Đồ thị", sub: `${M.G1.names.length} đỉnh, ${M.G1.E.length} cạnh có trọng số` },
    rpMat: { title: "Ma trận kề của nó", sub: "hàng u, cột v: trọng số của cạnh u–v" },
  }, { main: 'rpGraph', group: id => id[0] === 'm' ? 'rpMat' : 'rpGraph', tileName: (id, t) => id[0] === 'm' ? `Ô ma trận ${id[1]}, ${id[2]}` : `Đỉnh ${t.v}`, edgeName: edgeName(M.G1) });
  rp.show(M.G1.names.flatMap((v, i) => [
    { cls: 'val grey', html: v, at: () => rp.W(M.MX + i, -1.4, 0.1) },
    { cls: 'val grey', html: v, at: () => rp.W(M.MX - 0.9, i - 0.5, 0.1) },
  ]));

  W.stage('bfs', [ST.bfs - 4, 0.6], {
    bfGraph: { title: "Một đồ thị không có trọng số", sub: "theo chiều rộng từ 0: khoảng cách tính bằng cạnh" },
    bfQueue: { title: "Hàng đợi", sub: "vào trước, ra trước" },
  }, { main: 'bfGraph', group: id => id[0] === 'q' ? 'bfQueue' : 'bfGraph', tileName: (id, t) => id[0] === 'q' ? `Đỉnh ${t.v} trong hàng đợi` : `Đỉnh ${t.v}`, edgeName: edgeName(M.G2),
    rows: [{ n: 8, c0: 0, r: M.Q_ROW, name: "hàng đợi", asm: 'bfQueue', idx: false }], code: [{ k: 'm', lines: M.BFS, c: -0.6, r: M.Q_ROW + 1.6 }] });

  W.stage('dfs', [ST.dfs - 2.5, 1.4], {
    dfGraph: { title: "Một đồ thị có hướng", sub: "theo chiều sâu: thời điểm khám phá/hoàn tất" },
  }, { main: 'dfGraph', tileName: vx, edgeName: edgeName(M.G3), code: [{ k: 'm', lines: M.DFS, c: -0.6, r: 4.4 }] });

  const tp = W.stage('topo', [ST.topo - 3.9, 0.8], {
    tpGraph: { title: "Các môn học và môn tiên quyết", sub: "một mũi tên u → v: học u trước v" },
    tpOut: { title: "Một thứ tự tô-pô", sub: "mỗi môn đứng sau các môn tiên quyết của nó" },
  }, { main: 'tpGraph', group: id => id[0] === 'o' ? 'tpOut' : 'tpGraph', tileName: (id, t) => M.COURSE[t.v] || t.v, edgeName: edgeName(M.G4) });
  tp.show([{ cls: 'code', html: 'order', at: () => tp.W(-1.3, M.TOPO_ROW, 0.1) }]);

  const dj = W.stage('dijkstra', [ST.dijkstra - 3.75, 1.2], {
    djGraph: { title: "Đồ thị có trọng số", sub: `đường đi ngắn nhất từ ${M.SRC}: cây màu xanh` },
    djTab: { title: "Bảng khoảng cách", sub: "khoảng cách tốt nhất tìm được đến nay" },
  }, { main: 'djGraph', group: id => id[0] === 'd' ? 'djTab' : 'djGraph', tileName: (id, t) => id[0] === 'd' ? `dist[${id[1]}]` : `Đỉnh ${t.v}`, edgeName: edgeName(M.G1),
    code: [{ k: 'm', lines: M.DIJKSTRA, c: -0.6, r: 6.8 }] });
  dj.show([...M.G1.names.map((v, k) => ({ cls: 'val grey', html: v, at: () => dj.W(k * 1.25, 4.4, 0.1) })), { cls: 'code', html: 'dist', at: () => dj.W(-1.2, 5.2, 0.1) }]);

  W.stage('bellman', [ST.bellman - 3, 1.4], {
    bmGraph: { title: "Một cạnh âm", sub: "B → A tốn −3" },
  }, { main: 'bmGraph', tileName: vx, edgeName: edgeName(M.G5), code: [{ k: 'm', lines: M.BELLMAN, c: -0.6, r: 4.4 }] });

  W.stage('mst', [ST.mst - 3.75, 1.4], {
    msGraph: { title: "Thuật toán Kruskal", sub: "cạnh nhẹ nhất trước, trừ khi nó đóng một chu trình" },
  }, { main: 'msGraph', tileName: vx, edgeName: edgeName(M.G1), code: [{ k: 'm', lines: M.KRUSKAL, c: -0.6, r: 4.6 }] });

  return W.done();
}
