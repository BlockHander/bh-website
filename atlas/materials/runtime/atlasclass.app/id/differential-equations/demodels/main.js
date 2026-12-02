// Chapter 2: autonomous equations and models, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 7,
  lookKeys: ['tan'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'cover': { const t = M.grow(c, M.T_END); return `t ${f(t, 1)}   y ${M.Y0S.map((_, i) => f(M.sol(i, t), 1)).join(' ')}`; }
      case 'tank': { const t = M.grow(c, M.TANK_T), Q = M.tank(t); return `t ${f(t, 1)} menit   Q ${f(Q)} kg   Q′ ${f(M.tankRate(Q), 3)} kg/menit`; }
      case 'phase': case 'stab': { const y = M.sol(M.PHASE_I, M.grow(c, M.T_END)); return `y ${f(y)}   y′ = f(y) ${f(M.f(y), 3)}`; }
      case 'harvest': { const H = M.harvestH(c), e = M.harvestEq(H); return `H ${f(H, 0)}   P* ${e.length ? e.map(p => f(p, 0)).join(', ') : 'none'}`; }
      case 'drag': { const t = M.grow(c, M.DRAG_T), v = M.drag(t); return `t ${f(t, 1)} s   v ${f(v, 1)} m/s   v′ ${f(M.dragRate(v))} m/s²`; }
    }
    return '';
  },
});
