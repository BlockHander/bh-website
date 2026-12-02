// Chapter 3 of Modern Physics: relativistic energy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the triangle well open, the deuteron formed with its gamma ray out, the pion's products flying
  state: (clock, reduced) => ({ c: reduced ? 6.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'triangle': { const p = M.triP(c), e = Math.hypot(p, 1); return `pc ${p.toFixed(2)} mc²   E ${e.toFixed(2)} mc²\nv ${(p / e).toFixed(3)}c   K ${(e - 1).toFixed(2)} mc²`; }
      case 'momentum': { const b = M.momBeta(c); return `v ${b.toFixed(2)}c   γ ${M.gamma(b).toFixed(3)}\np ${M.pRel(b).toFixed(2)} mc   (Newton ${b.toFixed(2)})`; }
      case 'energy': { const b = M.eneBeta(c); return `v ${b.toFixed(2)}c\nK ${M.kRel(b).toFixed(3)} mc²   (Newton ${M.kCl(b).toFixed(3)})`; }
      case 'binding': return M.bindU(c) < M.BIND.hit ? `p + n: ${(M.MEV.p + M.MEV.n).toFixed(3)} MeV/c²\ncoming together` : `deuteron: ${M.MEV.d} MeV/c²\nγ out: ${M.D_B.toFixed(3)} MeV`;
      case 'decay': return M.decU(c) < M.DEC.hit ? `π⁺ at rest: ${M.MEV.pi} MeV\np = 0` : `μ⁺: p ${M.PI_P.toFixed(1)} MeV/c, K ${M.PI_KMU.toFixed(2)} MeV\nν: p ${M.PI_P.toFixed(1)} MeV/c, E ${M.PI_ENU.toFixed(1)} MeV`;
      default: return '';
    }
  },
});
