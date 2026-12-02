// Chapter 4 of Aerodynamics: finite wings, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 4,
  lookKeys: [],
  buildWorld,
  // one clock in seconds; the vortex dots repeat every 6 s, the sweeps every 16 s
  state: (clock, reduced) => ({ c: reduced ? 4 : clock }),
  readout(s, page) {
    const F = M.FLIGHT;
    switch (page.scene) {
      case 'vortex': return `dos vórtices de punta
resistencia inducida ${f(F.Di, 0)} N a ${F.V} m/s`;
      case 'downwash': return `C_L ${f(F.CL, 3)}   α_i ${f(F.ai / M.DEG, 2)}°
D_i ${f(F.Di, 0)} N`;
      case 'distribution': return `e elíptica ${f(M.ell.e, 3)}
e rectangular ${f(M.rect.e, 3)}`;
      case 'aspect': { const CL = M.arCL(s.c); return `C_L ${f(CL, 2)}
C_D,i ${f(M.cdi(CL, M.rect.e, M.rect.AR), 4)} frente a ${f(M.cdi(CL, M.glider.e, M.glider.AR), 4)}`; }
      case 'slope': { const a = M.slopeA(s.c), ll = M.SLOPES.find(x => x.AR === 6.25).ll; return `α − α_L0 ${f(a / M.DEG, 1)}°
C_L ${f(ll * a, 3)} (AR 6.25)`; }
    }
    return '';
  },
});
