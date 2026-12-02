// Chapter 7: second-order circuits, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const nat = (R, c) => { const t = M.cursor(c, M.T_END); return `R ${f(R, 0)} Ω   t ${f(t, 3)} ms
v ${f(M.vNat(R, t))} V   i ${f(M.iNat(R, t), 1)} mA`; };

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': case 'under': return nat(M.R_UNDER, c);
      case 'over': return nat(M.R_OVER, c);
      case 'critical': return nat(M.R_CRIT, c);
      case 'roots': { const R = M.rSweep(c), k = M.roots(R); return `R ${f(R, 0)} Ω   ${M.kind(R)}
s ${k.im ? `${f(k.re[0] * 1000, 0)} ± j${f(k.im * 1000, 0)}` : `${f(k.re[0] * 1000, 0)}, ${f(k.re[1] * 1000, 0)}`} s⁻¹`; }
      case 'step': { const t = M.cursor(c, M.T_END); return `t ${f(t, 3)} ms
v ${f(M.vStep(t))} V`; }
      case 'energy': { const t = M.cursor(c, M.T_END); return `½Cv² ${f(M.wC(t), 1)} µJ   ½Li² ${f(M.wL(t), 1)} µJ
calor hasta ahora ${f(M.W_TOTAL - M.wC(t) - M.wL(t), 1)} µJ`; }
    }
    return '';
  },
});
