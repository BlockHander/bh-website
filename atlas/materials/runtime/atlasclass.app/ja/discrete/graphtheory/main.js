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
      case 'open': return `次数 ${M.KDEG.join(', ')}
奇数の頂点 ${M.KODD} 個: オイラー路なし`;
      case 'degree': { const k = M.reveal(t(s, 'degree'), 'degree', M.HE.length).k; return `辺 ${k} 本
次数の和 ${2 * k}`; }
      case 'euler': return `たどった辺 ${M.eulerAt(t(s, 'euler')).k} / ${M.EE.length}`;
      case 'trees': { const st = M.treesAt(t(s, 'trees')); return `頂点 ${M.TN}、辺 ${st.k + (st.extra > 0.5 ? 1 : 0)}
${st.extra > 0.5 ? "閉路があるので木ではない" : "木"}`; }
      case 'mst': { const k = M.mstAt(t(s, 'mst')).k; return `木の重み ${M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((a, [e]) => a + M.WE[e][2], 0)}(最終 ${M.MST_W})`; }
      case 'dijkstra': { const k = M.dijkAt(t(s, 'dijkstra')).k, v = M.DIJK.order[k - 1]; return v === undefined ? "Aから" : `${M.WN[v]}: 距離 ${M.DIJK.dist[v]}`; }
      case 'color': return `χ = ${M.CHROMATIC}
V − E + F = ${M.CV - M.CEN + M.CF}`;
    }
    return '';
  },
});
