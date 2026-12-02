// Chapter 2 of Aerodynamics: airfoils and lift, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const d = a => a / M.DEG;

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 4,
  lookKeys: [],
  buildWorld,
  // one clock in seconds; the streams repeat each second, the pitching sweeps every 16 s
  state: (clock, reduced) => ({ c: reduced ? 5 : clock }),
  readout(s, page) {
    switch (page.scene) {
      case 'naca': return `NACA ${M.NACA.name}
α_L0 ${f(d(M.AL0), 2)}°`;
      case 'pressure': return `α ${d(M.JOUK.alpha).toFixed(0)}°   c_l ${f(M.J.cl, 3)}
pico de succión C_p ${f(M.CP_MIN, 2)}`;
      case 'turning': return `α ${d(M.JOUK.alpha).toFixed(0)}°
c_l ${f(M.J.cl, 3)}`;
      case 'cylinder': return `Γ/(VR) ${f(M.CYL.gamma, 2)}
c_l (sobre el diámetro) ${f(M.CYL_CL, 2)}`;
      case 'kutta': return `izquierda: Γ = 0, c_l 0
derecha: Kutta, c_l ${f(M.J.cl, 3)}`;
      case 'liftcurve': { const a = M.liftA(s.c); return `α ${f(d(a), 1)}°
c_l ${f(M.clModel(a), 3)}${a > M.LIFT.aS ? '   stalled' : ''}`; }
      case 'moment': { const a = M.momA(s.c); return `α ${f(d(a), 1)}°   c_l ${f(M.clThin(a), 3)}
x_cp ${f(M.xcp(a), 3)}c   c_m,c/4 ${f(M.CM4, 3)}`; }
    }
    return '';
  },
});
