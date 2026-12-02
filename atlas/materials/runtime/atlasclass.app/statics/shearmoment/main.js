// Chapter 6 of Statics: internal forces and beams, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const vm = (x, v) => `x ${f(x, 2)} m\nV ${f(v.V)} kN   M ${f(v.M)} kN·m`;

startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 3,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'cut': { const x = M.cutX(t(s, 'cut'), M.RUN.cut, M.PB.L); return vm(x, M.pointVM(x)); }
      case 'diagram': { const x = M.cutX(t(s, 'diagram'), M.RUN.diagram, M.PB.L, 0.02); return vm(x, M.pointVM(x)); }
      case 'udl': { const x = M.cutX(t(s, 'udl'), M.RUN.udl, M.UB.L, 0.02); return vm(x, M.udlVM(x)); }
      case 'cantilever': { const x = M.cutX(t(s, 'cantilever'), M.RUN.cantilever, M.CB.L, 0.02); return vm(x, M.cantVM(x)); }
      case 'cable': { const u = M.cableAt(t(s, 'cable')).load; return `T0 ${f(M.CBL.T0 * u, 0)} kN\nTmax ${f(M.CBL.Tmax * u, 0)} kN at the towers`; }
    }
    return '';
  },
});
