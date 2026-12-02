// Chapter 5 of Aerodynamics: faster than sound, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  // one clock in seconds; the Mach sweep repeats every 24 s, the others every 20 s
  state: (clock, reduced) => ({ c: reduced ? 16 : clock }),
  readout(s, page) {
    switch (page.scene) {
      case 'cone': { const Mn = M.coneM(s.c); return Mn > 1 ? `M ${f(Mn, 2)}
ángulo de Mach ${f(M.machAngle(Mn) / M.DEG, 1)}°` : `M ${f(Mn, 2)}
sin cono por debajo de Mach 1`; }
      case 'isentropic': { const Mn = M.isenM(s.c); return `M ${f(Mn, 2)}
T/T₀ ${f(1 / M.T0T(Mn), 3)}   p/p₀ ${f(1 / M.p0p(Mn), 3)}`; }
      case 'normal': { const N = M.NORMAL; return `M ${N.M1} → ${f(N.s.M2, 3)}
p₂/p₁ ${f(N.s.p, 2)}`; }
      case 'nozzle': { const N = M.NOZ; return `M de salida ${f(N.Me, 2)}
${f(N.ue, 0)} m/s, ${f(N.Te, 0)} K`; }
      case 'oblique': { const Mn = M.wedgeM(s.c), o = M.oblique(Mn, M.WEDGE.theta); return `M₁ ${f(Mn, 2)}   β ${f(o.beta / M.DEG, 1)}°
M₂ ${f(o.M2, 2)}`; }
    }
    return '';
  },
});
