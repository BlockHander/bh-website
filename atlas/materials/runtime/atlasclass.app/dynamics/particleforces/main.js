// Chapter 2: force and acceleration, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': return `ΣF = ${f(M.INC.m * M.A2, 1)} N down the slope\nma = ${M.INC.m} × ${f(M.A2)} N`;
      case 'pull': return `N ${f(M.N1, 1)} N   f ${f(M.F1)} N\na ${f(M.A1)} m/s²`;
      case 'incline': { const t = M.T2 * M.head(u); return `t ${f(t)} s   v ${f(M.A2 * t)} m/s\na ${f(M.A2)} m/s²`; }
      case 'pair': return `a ${f(M.A3, 3)} m/s²\nT ${f(M.T3)} N`;
      case 'drag': { const t = M.dragT(u), v = M.dv(t); return `t ${f(t, 1)} s   v ${f(v, 1)} m/s\nF_D ${f(M.DRAG.c * v * v, 0)} N   W ${f(M.DRAG.m * M.G, 0)} N`; }
      case 'bank': { const v = M.bankV(u), F = M.bankF(v); return `v ${f(v, 1)} m/s\nfriction ${F > 0.05 ? 'down the slope' : F < -0.05 ? 'up the slope' : 'none'}`; }
      case 'collar': { const t = M.colT(u); return `t ${f(t, 3)} s   r ${f(M.colR(t), 3)} m\nF_θ ${f(M.colF(t))} N`; }
      case 'orbit': return `400 km: v ${f(M.V7, 0)} m/s\nT ${f(M.P7 / 60, 1)} min`;
    }
    return '';
  },
});
