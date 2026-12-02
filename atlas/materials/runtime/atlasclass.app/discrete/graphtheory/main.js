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
      case 'open': return `degrees ${M.KDEG.join(', ')}\n${M.KODD} odd: no Euler walk`;
      case 'degree': { const k = M.reveal(t(s, 'degree'), 'degree', M.HE.length).k; return `${k} edges\ndegree sum ${2 * k}`; }
      case 'euler': return `edges traced ${M.eulerAt(t(s, 'euler')).k} of ${M.EE.length}`;
      case 'trees': { const st = M.treesAt(t(s, 'trees')); return `${M.TN} vertices, ${st.k + (st.extra > 0.5 ? 1 : 0)} edges\n${st.extra > 0.5 ? 'a cycle: not a tree' : 'a tree'}`; }
      case 'mst': { const k = M.mstAt(t(s, 'mst')).k; return `tree weight ${M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((a, [e]) => a + M.WE[e][2], 0)} (final ${M.MST_W})`; }
      case 'dijkstra': { const k = M.dijkAt(t(s, 'dijkstra')).k, v = M.DIJK.order[k - 1]; return v === undefined ? 'from A' : `${M.WN[v]}: distance ${M.DIJK.dist[v]}`; }
      case 'color': return `χ = ${M.CHROMATIC}\nV − E + F = ${M.CV - M.CEN + M.CF}`;
    }
    return '';
  },
});
