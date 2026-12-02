// Chapter 4: pumps, turbines and surges, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'dam': return `Q ${f(M.PLANT.Q, 0)} m³/s   H ${M.PLANT.H} m\nP ${f(M.PLANT.P / 1e6, 2)} MW`;
      case 'pelton': return `jet ${f(M.PELTON.v, 1)} m/s\nbuckets ${f(M.PELTON.u, 1)} m/s`;
      case 'curves': { const k = M.valveK(M.T(s, 'curves')), o = M.operating(k); return `k ${f(k, 0)}\nQ ${f(o.Q, 3)} m³/s   H ${f(o.H, 1)} m`; }
      case 'npsh': { const z = M.liftAt(M.T(s, 'npsh')), a = M.npshA(z); return `lift ${f(z, 1)} m   NPSH_A ${f(a)} m\n${a < M.NPSH.req ? 'cavitating' : `margin ${f(a - M.NPSH.req)} m`}`; }
      case 'hammer': { const t = M.T(s, 'hammer') / M.HAMMER.slow, [dH] = M.hammerAt(M.HAMMER.L, t); return `t ${f(t)} s\nat the valve ${dH >= 0 ? '+' : '−'}${f(Math.abs(dH), 0)} m`; }
    }
    return '';
  },
});
