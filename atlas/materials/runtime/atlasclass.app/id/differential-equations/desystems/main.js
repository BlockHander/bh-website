// Chapter 6: linear systems, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (tab, c, T) => { const t = M.grow(c, T), p = M.pos(tab, t); return `t ${f(t)}   x₁ ${f(p[0])}   x₂ ${f(p[1])}`; };

startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'spiral': return at(M.SP_TAB, c, M.SP_T);
      case 'convert': { const t = M.grow(c, M.CV_T), p = M.pos(M.CV_TAB, t); return `t ${f(t)}   y ${f(p[0])}   y′ ${f(p[1])}`; }
      case 'saddle': return at(M.SA_TAB, c, M.SA_T);
      case 'node': return at(M.NO_TAB, c, M.NO_T);
      case 'trdet': { const [T, D] = M.tdAt(c); return `T ${f(T)}   D ${f(D)}   ${M.kindOf(T, D)}`; }
    }
    return '';
  },
});
