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
const vx = (id, t) => `顶点 ${t.v}`;
const edgeName = G => k => { const e = G.E.find(([u, v]) => 'e' + u + v === k); return e ? `边 ${e[0]}${G.directed ? '→' : '–'}${e[1]}${e[2] !== undefined ? `（权重 ${e[2]}）` : ''}` : "边"; };

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - 3.75, 1.5], {
    cvGraph: { title: "一张带权图", sub: `从 ${M.SRC} 出发的 Dijkstra 算法：已确定的顶点为蓝色` },
  }, { main: 'cvGraph', tileName: vx, edgeName: edgeName(M.G1) });

  const rp = W.stage('repr', [ST.repr - 7.5, 2.0], {
    rpGraph: { title: "图像", sub: `${M.G1.names.length} 个顶点，${M.G1.E.length} 条带权边` },
    rpMat: { title: "它的邻接矩阵", sub: "第 u 行、第 v 列：边 u–v 的权重" },
  }, { main: 'rpGraph', group: id => id[0] === 'm' ? 'rpMat' : 'rpGraph', tileName: (id, t) => id[0] === 'm' ? `矩阵单元格 ${id[1]}，${id[2]}` : `顶点 ${t.v}`, edgeName: edgeName(M.G1) });
  rp.show(M.G1.names.flatMap((v, i) => [
    { cls: 'val grey', html: v, at: () => rp.W(M.MX + i, -1.4, 0.1) },
    { cls: 'val grey', html: v, at: () => rp.W(M.MX - 0.9, i - 0.5, 0.1) },
  ]));

  W.stage('bfs', [ST.bfs - 4, 0.6], {
    bfGraph: { title: "一张无权图", sub: "从 0 出发的广度优先：以边数计的距离" },
    bfQueue: { title: "队列", sub: "先进先出" },
  }, { main: 'bfGraph', group: id => id[0] === 'q' ? 'bfQueue' : 'bfGraph', tileName: (id, t) => id[0] === 'q' ? `队列中的顶点 ${t.v}` : `顶点 ${t.v}`, edgeName: edgeName(M.G2),
    rows: [{ n: 8, c0: 0, r: M.Q_ROW, name: "队列", asm: 'bfQueue', idx: false }], code: [{ k: 'm', lines: M.BFS, c: -0.6, r: M.Q_ROW + 1.6 }] });

  W.stage('dfs', [ST.dfs - 2.5, 1.4], {
    dfGraph: { title: "一张有向图", sub: "深度优先：发现/完成时间" },
  }, { main: 'dfGraph', tileName: vx, edgeName: edgeName(M.G3), code: [{ k: 'm', lines: M.DFS, c: -0.6, r: 4.4 }] });

  const tp = W.stage('topo', [ST.topo - 3.9, 0.8], {
    tpGraph: { title: "课程与先修课", sub: "箭头 u → v：先修 u，再修 v" },
    tpOut: { title: "一个拓扑序", sub: "每门课都排在它的先修课之后" },
  }, { main: 'tpGraph', group: id => id[0] === 'o' ? 'tpOut' : 'tpGraph', tileName: (id, t) => M.COURSE[t.v] || t.v, edgeName: edgeName(M.G4) });
  tp.show([{ cls: 'code', html: 'order', at: () => tp.W(-1.3, M.TOPO_ROW, 0.1) }]);

  const dj = W.stage('dijkstra', [ST.dijkstra - 3.75, 1.2], {
    djGraph: { title: "这张带权图", sub: `从 ${M.SRC} 出发的最短路径：树为蓝色` },
    djTab: { title: "距离表", sub: "目前找到的最短距离" },
  }, { main: 'djGraph', group: id => id[0] === 'd' ? 'djTab' : 'djGraph', tileName: (id, t) => id[0] === 'd' ? `dist[${id[1]}]` : `顶点 ${t.v}`, edgeName: edgeName(M.G1),
    code: [{ k: 'm', lines: M.DIJKSTRA, c: -0.6, r: 6.8 }] });
  dj.show([...M.G1.names.map((v, k) => ({ cls: 'val grey', html: v, at: () => dj.W(k * 1.25, 4.4, 0.1) })), { cls: 'code', html: 'dist', at: () => dj.W(-1.2, 5.2, 0.1) }]);

  W.stage('bellman', [ST.bellman - 3, 1.4], {
    bmGraph: { title: "一条负权边", sub: "B → A 的代价为 −3" },
  }, { main: 'bmGraph', tileName: vx, edgeName: edgeName(M.G5), code: [{ k: 'm', lines: M.BELLMAN, c: -0.6, r: 4.4 }] });

  W.stage('mst', [ST.mst - 3.75, 1.4], {
    msGraph: { title: "Kruskal 算法", sub: "最轻的边优先，除非它会形成环" },
  }, { main: 'msGraph', tileName: vx, edgeName: edgeName(M.G1), code: [{ k: 'm', lines: M.KRUSKAL, c: -0.6, r: 4.6 }] });

  return W.done();
}
