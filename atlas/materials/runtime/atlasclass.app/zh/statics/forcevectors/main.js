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
      case 'eyebolt': { const a = M.eyeAt(t(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return `F ${M.EYE.F} N，方向 ${f(a)}°
Fx ${f(x)} N   Fy ${f(y)} N`; }
      case 'parallelogram': return `F1 ${M.PAR.F1} N，方向 ${M.PAR.a1}°   F2 ${M.PAR.F2} N，方向 ${M.PAR.a2}°
FR ${f(M.PAR.R)} N，方向 ${f(M.PAR.aR)}°`;
      case 'components': return `F ${M.CMP.F} N，沿 3-4-5 斜坡
Fx ${f(M.CMP.Fx, 0)} N   Fy ${f(M.CMP.Fy, 0)} N`;
      case 'sum': return `ΣFx ${f(M.SUMX)} N   ΣFy ${f(M.SUMY)} N
FR ${f(M.SUMR)} N，方向 ${f(M.SUMA)}°`;
      case 'cartesian': return `α ${M.CART.alpha}°   β ${M.CART.beta}°   γ ${f(M.CART.gamma, 0)}°
F = (${f(M.CART.Fx)}, ${f(M.CART.Fy)}, ${f(M.CART.Fz)}) N`;
      case 'cable': return `r_AB = (${M.POLE.r.join(', ')}) m，长 ${f(M.POLE.L, 0)} m
F = (${M.POLE.Fv.map(c => f(c, 0)).join(', ')}) N`;
      case 'dot': return `F · u = 沿管 ${f(M.DOT.par)} N
横向 ${f(M.DOT.perp)} N   θ ${f(M.DOT.theta)}°`;
    }
    return '';
  },
});
