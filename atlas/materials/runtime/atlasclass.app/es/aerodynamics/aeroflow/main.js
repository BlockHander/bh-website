// Chapter 1 of Aerodynamics: air in flight, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 3,
  lookKeys: [],
  buildWorld,
  // one clock in seconds; every scene's loop divides its own run (the streams repeat each second, the sweeps over 16–20 s)
  state: (clock, reduced) => ({ c: reduced ? 6 : clock }),
  readout(s, page) {
    switch (page.scene) {
      case 'wind': return `V∞ ${M.AIRSPEED} m/s
α ${f(M.WIND.alpha * 180 / Math.PI, 0)}°`;
      case 'isa': { const a = M.isa(M.climbH(s.c)); return `h ${f(a.h / 1000, 1)} km   T ${f(a.T, 1)} K
p ${f(a.p / 1000, 1)} kPa   ρ ${f(a.rho, 3)} kg/m³`; }
      case 'pitot': { const v = M.pitotV(s.c), q = M.qAt(v); return `V ${f(v, 1)} m/s   q ${f(q, 0)} Pa
Δh ${f(M.dhWater(q) * 100, 1)} cm de agua`; }
      case 'mach': { const h = M.machH(s.c), a = M.isa(h).a; return `h ${f(h / 1000, 1)} km   a ${f(a, 1)} m/s
V ${M.MACH.V} m/s   M ${f(M.MACH.V / a, 3)}`; }
      case 're': return `Re del ala ${f(M.RE_FULL / 1e6, 2)} × 10⁶
Re del modelo ${f(M.RE_MODEL / 1e6, 3)} × 10⁶`;
    }
    return '';
  },
});
