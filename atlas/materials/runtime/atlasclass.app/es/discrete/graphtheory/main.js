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
      case 'open': return `grados ${M.KDEG.join(', ')}
${M.KODD} impares: no hay recorrido euleriano`;
      case 'degree': { const k = M.reveal(t(s, 'degree'), 'degree', M.HE.length).k; return `${k} aristas
suma de grados ${2 * k}`; }
      case 'euler': return `aristas recorridas ${M.eulerAt(t(s, 'euler')).k} de ${M.EE.length}`;
      case 'trees': { const st = M.treesAt(t(s, 'trees')); return `${M.TN} vértices, ${st.k + (st.extra > 0.5 ? 1 : 0)} aristas
${st.extra > 0.5 ? "un ciclo: no es un árbol" : "un árbol"}`; }
      case 'mst': { const k = M.mstAt(t(s, 'mst')).k; return `peso del árbol ${M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((a, [e]) => a + M.WE[e][2], 0)} (final ${M.MST_W})`; }
      case 'dijkstra': { const k = M.dijkAt(t(s, 'dijkstra')).k, v = M.DIJK.order[k - 1]; return v === undefined ? "desde A" : `${M.WN[v]}: distancia ${M.DIJK.dist[v]}`; }
      case 'color': return `χ = ${M.CHROMATIC}
V − E + F = ${M.CV - M.CEN + M.CF}`;
    }
    return '';
  },
});
