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
const vx = (id, t) => `정점 ${t.v}`;
const edgeName = G => k => { const e = G.E.find(([u, v]) => 'e' + u + v === k); return e ? `간선 ${e[0]}${G.directed ? '→' : '–'}${e[1]}${e[2] !== undefined ? ` (가중치 ${e[2]})` : ''}` : "변"; };

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - 3.75, 1.5], {
    cvGraph: { title: "가중치 그래프", sub: `${M.SRC}에서 시작한 다익스트라 알고리즘: 확정된 정점은 파랑` },
  }, { main: 'cvGraph', tileName: vx, edgeName: edgeName(M.G1) });

  const rp = W.stage('repr', [ST.repr - 7.5, 2.0], {
    rpGraph: { title: "그래프", sub: `정점 ${M.G1.names.length}개, 가중치 간선 ${M.G1.E.length}개` },
    rpMat: { title: "그 인접 행렬", sub: "행 u, 열 v: 간선 u–v의 가중치" },
  }, { main: 'rpGraph', group: id => id[0] === 'm' ? 'rpMat' : 'rpGraph', tileName: (id, t) => id[0] === 'm' ? `행렬 칸 ${id[1]}, ${id[2]}` : `정점 ${t.v}`, edgeName: edgeName(M.G1) });
  rp.show(M.G1.names.flatMap((v, i) => [
    { cls: 'val grey', html: v, at: () => rp.W(M.MX + i, -1.4, 0.1) },
    { cls: 'val grey', html: v, at: () => rp.W(M.MX - 0.9, i - 0.5, 0.1) },
  ]));

  W.stage('bfs', [ST.bfs - 4, 0.6], {
    bfGraph: { title: "가중치 없는 그래프", sub: "0에서 시작하는 너비 우선: 간선 수로 잰 거리" },
    bfQueue: { title: "큐", sub: "선입선출" },
  }, { main: 'bfGraph', group: id => id[0] === 'q' ? 'bfQueue' : 'bfGraph', tileName: (id, t) => id[0] === 'q' ? `큐에 있는 정점 ${t.v}` : `정점 ${t.v}`, edgeName: edgeName(M.G2),
    rows: [{ n: 8, c0: 0, r: M.Q_ROW, name: "큐", asm: 'bfQueue', idx: false }], code: [{ k: 'm', lines: M.BFS, c: -0.6, r: M.Q_ROW + 1.6 }] });

  W.stage('dfs', [ST.dfs - 2.5, 1.4], {
    dfGraph: { title: "방향 그래프", sub: "깊이 우선: 발견/종료 시각" },
  }, { main: 'dfGraph', tileName: vx, edgeName: edgeName(M.G3), code: [{ k: 'm', lines: M.DFS, c: -0.6, r: 4.4 }] });

  const tp = W.stage('topo', [ST.topo - 3.9, 0.8], {
    tpGraph: { title: "과목과 선수 과목", sub: "화살표 u → v: u를 v보다 먼저 이수" },
    tpOut: { title: "위상 순서", sub: "모든 과목이 선수 과목 뒤에 옴" },
  }, { main: 'tpGraph', group: id => id[0] === 'o' ? 'tpOut' : 'tpGraph', tileName: (id, t) => M.COURSE[t.v] || t.v, edgeName: edgeName(M.G4) });
  tp.show([{ cls: 'code', html: 'order', at: () => tp.W(-1.3, M.TOPO_ROW, 0.1) }]);

  const dj = W.stage('dijkstra', [ST.dijkstra - 3.75, 1.2], {
    djGraph: { title: "가중치 그래프", sub: `${M.SRC}에서의 최단 경로: 트리는 파랑` },
    djTab: { title: "거리 표", sub: "지금까지 찾은 최선의 거리" },
  }, { main: 'djGraph', group: id => id[0] === 'd' ? 'djTab' : 'djGraph', tileName: (id, t) => id[0] === 'd' ? `dist[${id[1]}]` : `정점 ${t.v}`, edgeName: edgeName(M.G1),
    code: [{ k: 'm', lines: M.DIJKSTRA, c: -0.6, r: 6.8 }] });
  dj.show([...M.G1.names.map((v, k) => ({ cls: 'val grey', html: v, at: () => dj.W(k * 1.25, 4.4, 0.1) })), { cls: 'code', html: 'dist', at: () => dj.W(-1.2, 5.2, 0.1) }]);

  W.stage('bellman', [ST.bellman - 3, 1.4], {
    bmGraph: { title: "음수 간선", sub: "B → A의 비용은 −3" },
  }, { main: 'bmGraph', tileName: vx, edgeName: edgeName(M.G5), code: [{ k: 'm', lines: M.BELLMAN, c: -0.6, r: 4.4 }] });

  W.stage('mst', [ST.mst - 3.75, 1.4], {
    msGraph: { title: "크러스컬 알고리즘", sub: "가장 가벼운 간선부터, 사이클을 닫지 않는 한" },
  }, { main: 'msGraph', tileName: vx, edgeName: edgeName(M.G1), code: [{ k: 'm', lines: M.KRUSKAL, c: -0.6, r: 4.6 }] });

  return W.done();
}
