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
      case 'open': return `derajat ${M.KDEG.join(', ')}
${M.KODD} ganjil: tidak ada jalan Euler`;
      case 'degree': { const k = M.reveal(t(s, 'degree'), 'degree', M.HE.length).k; return `${k} sisi
jumlah derajat ${2 * k}`; }
      case 'euler': return `sisi tergambar ${M.eulerAt(t(s, 'euler')).k} dari ${M.EE.length}`;
      case 'trees': { const st = M.treesAt(t(s, 'trees')); return `${M.TN} simpul, ${st.k + (st.extra > 0.5 ? 1 : 0)} sisi
${st.extra > 0.5 ? "ada siklus: bukan pohon" : "sebuah pohon"}`; }
      case 'mst': { const k = M.mstAt(t(s, 'mst')).k; return `bobot pohon ${M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((a, [e]) => a + M.WE[e][2], 0)} (akhir ${M.MST_W})`; }
      case 'dijkstra': { const k = M.dijkAt(t(s, 'dijkstra')).k, v = M.DIJK.order[k - 1]; return v === undefined ? "dari A" : `${M.WN[v]}: jarak ${M.DIJK.dist[v]}`; }
      case 'color': return `χ = ${M.CHROMATIC}
V − E + F = ${M.CV - M.CEN + M.CF}`;
    }
    return '';
  },
});
