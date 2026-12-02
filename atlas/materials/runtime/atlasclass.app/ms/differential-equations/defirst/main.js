// Chapter 1: first-order equations, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 7,
  lookKeys: [],
  buildWorld,
  // c: seconds into every scene's loop; with reduced motion each scene holds its STILL moment (model.js)
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'cover': { const t = M.fallT(c); return `t ${f(t, 1)} s   v ${M.COVER_V0.map(v0 => f(M.fall(t, v0), 0)).join(' ')} m/s`; }
      case 'fall': { const t = M.fallT(c), v = M.fall(t); return `t ${f(t, 1)} s   v ${f(v, 1)} m/s   dv/dt ${f(M.fallRate(v))} m/s²`; }
      case 'sep': { const x = M.sepX(c), y = M.sepUpper(x); return `x ${f(x)}  y ${f(y)}   x² + y² = ${f(x * x + y * y)}`; }
      case 'linear': { const C = M.linC(c); return `C ${f(C)}   y(0) ${f(0.6 + C)}   y(6) ${f(M.linSol(C)(6))}`; }
      case 'exact': return `C ${f(M.exC(c))}   ψ = x²y + 3x − y`;
      case 'unique': return `a ${f(M.uniA(c))}   y(0) = 0`;
      case 'numeric': { const { k } = M.numPhase(c); const n = ["Euler", "Euler yang diperbaiki", 'RK4', "ketiga-tiganya"][k]; return `${n}   h ${M.NUM_H}   e ${f(M.EXACT_1, 5)}`; }
    }
    return '';
  },
});
