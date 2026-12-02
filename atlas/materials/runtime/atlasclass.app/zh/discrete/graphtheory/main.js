// Chapter 6 of Discrete Math: graphs and trees, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 14,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return `度 ${M.KDEG.join(', ')}
${M.KODD} 个为奇数：无欧拉路径`;
      case 'degree': { const k = M.reveal(t(s, 'degree'), 'degree', M.HE.length).k; return `${k} 条边
度之和 ${2 * k}`; }
      case 'euler': return `已画边数 ${M.eulerAt(t(s, 'euler')).k} / ${M.EE.length}`;
      case 'trees': { const st = M.treesAt(t(s, 'trees')); return `${M.TN} 个顶点，${st.k + (st.extra > 0.5 ? 1 : 0)} 条边
${st.extra > 0.5 ? "有圈：不是树" : "一棵树"}`; }
      case 'mst': { const k = M.mstAt(t(s, 'mst')).k; return `树的权 ${M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((a, [e]) => a + M.WE[e][2], 0)}（最终 ${M.MST_W}）`; }
      case 'dijkstra': { const k = M.dijkAt(t(s, 'dijkstra')).k, v = M.DIJK.order[k - 1]; return v === undefined ? "自 A 起" : `${M.WN[v]}：距离 ${M.DIJK.dist[v]}`; }
      case 'color': return `χ = ${M.CHROMATIC}
V − E + F = ${M.CV - M.CEN + M.CF}`;
    }
    return '';
  },
});
