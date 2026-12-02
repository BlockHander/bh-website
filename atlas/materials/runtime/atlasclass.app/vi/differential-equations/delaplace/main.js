// Chapter 5: the Laplace transform, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 3,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'def': { const sv = M.defS(c); return `s ${f(sv)}   diện tích ${f(M.Fdef(sv), 4)}   1/(s − ½) ${f(M.Fdef(sv), 4)}`; }
      case 'ivp': { const t = M.grow(c, M.IVP_T); return `t ${f(t)}   y ${f(M.yivp(t), 3)}`; }
      case 'step': { const t = M.grow(c, M.STEP_T); return `t ${f(t)}   lực cưỡng bức ${M.gstep(t)}   y ${f(M.ystep(t), 3)}`; }
      case 'impulse': { const t = M.grow(c, M.IMP_T); return `t ${f(t)}   y ${f(M.yimp(t), 3)}`; }
      case 'conv': { const t = M.convT(c); return `t ${f(t)}   y = ∫ h(t − τ)g(τ) dτ = ${f(M.conv(t), 4)}`; }
    }
    return '';
  },
});
