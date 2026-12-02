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
      case 'open': return `bậc ${M.KDEG.join(', ')}
${M.KODD} đỉnh bậc lẻ: không có đường đi Euler`;
      case 'degree': { const k = M.reveal(t(s, 'degree'), 'degree', M.HE.length).k; return `${k} cạnh
tổng bậc ${2 * k}`; }
      case 'euler': return `đã vẽ ${M.eulerAt(t(s, 'euler')).k} trên ${M.EE.length} cạnh`;
      case 'trees': { const st = M.treesAt(t(s, 'trees')); return `${M.TN} đỉnh, ${st.k + (st.extra > 0.5 ? 1 : 0)} cạnh
${st.extra > 0.5 ? "có chu trình: không phải cây" : "một cây"}`; }
      case 'mst': { const k = M.mstAt(t(s, 'mst')).k; return `trọng số cây ${M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((a, [e]) => a + M.WE[e][2], 0)} (cuối cùng ${M.MST_W})`; }
      case 'dijkstra': { const k = M.dijkAt(t(s, 'dijkstra')).k, v = M.DIJK.order[k - 1]; return v === undefined ? "từ A" : `${M.WN[v]}: khoảng cách ${M.DIJK.dist[v]}`; }
      case 'color': return `χ = ${M.CHROMATIC}
V − E + F = ${M.CV - M.CEN + M.CF}`;
    }
    return '';
  },
});
