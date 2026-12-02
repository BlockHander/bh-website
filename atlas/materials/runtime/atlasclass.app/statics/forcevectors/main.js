// Chapter 1 of Statics: force vectors, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'eyebolt': { const a = M.eyeAt(t(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return `F ${M.EYE.F} N at ${f(a)}°\nFx ${f(x)} N   Fy ${f(y)} N`; }
      case 'parallelogram': return `F1 ${M.PAR.F1} N at ${M.PAR.a1}°   F2 ${M.PAR.F2} N at ${M.PAR.a2}°\nFR ${f(M.PAR.R)} N at ${f(M.PAR.aR)}°`;
      case 'components': return `F ${M.CMP.F} N on a 3-4-5 slope\nFx ${f(M.CMP.Fx, 0)} N   Fy ${f(M.CMP.Fy, 0)} N`;
      case 'sum': return `ΣFx ${f(M.SUMX)} N   ΣFy ${f(M.SUMY)} N\nFR ${f(M.SUMR)} N at ${f(M.SUMA)}°`;
      case 'cartesian': return `α ${M.CART.alpha}°   β ${M.CART.beta}°   γ ${f(M.CART.gamma, 0)}°\nF = (${f(M.CART.Fx)}, ${f(M.CART.Fy)}, ${f(M.CART.Fz)}) N`;
      case 'cable': return `r_AB = (${M.POLE.r.join(', ')}) m, ${f(M.POLE.L, 0)} m long\nF = (${M.POLE.Fv.map(c => f(c, 0)).join(', ')}) N`;
      case 'dot': return `F · u = ${f(M.DOT.par)} N along the pipe\n${f(M.DOT.perp)} N across   θ ${f(M.DOT.theta)}°`;
    }
    return '';
  },
});
