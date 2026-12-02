// Chapter 3: second-order linear equations, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 7,
  lookKeys: ['forces'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'spring': { const t = M.grow(c, M.SPRING_T); return `t ${f(t, 1)} s   y ${f(M.SPRING.y(t))} m   y′ ${f(M.SPRING.dy(t))} m/s`; }
      case 'real': { const t = M.grow(c, M.REAL_T); return `t ${f(t)}   3e^(−2t) ${f(3 * Math.exp(-2 * t), 3)}   −2e^(−3t) ${f(-2 * Math.exp(-3 * t), 3)}`; }
      case 'complex': { const t = M.grow(c, M.CPX_T); return `t ${f(t)}   y ${f(M.CPX.y(t), 3)}   envolvente ±${f(M.CPX_AMP * Math.exp(-t), 3)}`; }
      case 'repeated': { const b = M.repB(c); return `y = (1 + ${f(b)}t)e^(−2t)   y′(0) ${f(b - 2)}`; }
      case 'basis': { const [a, b] = M.basis(c); return `c₁ ${f(a)}   c₂ ${f(b)}   R ${f(Math.hypot(a, b))}`; }
      case 'damping': { const t = M.grow(c, M.DAMP_T); return `t ${f(t, 1)}   ` + M.DAMP.map(d => `c=${d.c}: ${f(d.y(t))}`).join('   '); }
    }
    return '';
  },
});
