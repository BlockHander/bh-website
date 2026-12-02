// Chapter 7: nonlinear systems, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (tab, t, a = 'x', b = 'y') => { const p = M.pos(tab, t); return `t ${f(t)}   ${a} ${f(p[0])}   ${b} ${f(p[1])}`; };

startBook({
  no: 7, PAGES, PLATES, equations: false, clock0: 4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'pend': return at(M.PEND_TAB, M.loopT(c, M.PEND_PER), 'θ', 'ω');
      case 'damped': return at(M.D_TAB, M.grow(c, M.D_T), 'θ', 'ω');
      case 'lv': return at(M.LV_TAB, M.loopT(c, M.LV_PER));
      case 'compete': return at(M.C_TAB, M.grow(c, M.C_T));
      case 'cycle': return at(M.VDP_TAB_IN, M.grow(c, M.VDP_T));
    }
    return '';
  },
});
