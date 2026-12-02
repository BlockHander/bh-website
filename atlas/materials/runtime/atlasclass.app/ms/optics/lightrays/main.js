// Chapter 1 of Optics: light and rays, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'index': return `λ₀ ${M.LAM0} nm   λ ${M.lamIn(M.N_GLASS).toFixed(0)} nm
v ${(M.vIn(M.N_GLASS) / 1e8).toFixed(2)} × 10⁸ m/s`;
      case 'fermat': { const x = M.fermatX(t(s, 'fermat')), [a, b] = M.angleRefl(x); return `lintasan ${M.pathRefl(x).toFixed(2)}   paling kecil ${M.FMIN.toFixed(2)}
θi ${a.toFixed(1)}°   θr ${b.toFixed(1)}°`; }
      case 'snell': { const x = M.snellX(t(s, 'snell')), [a, b] = M.anglesAt(x); return `n·lintasan ${M.opl(x).toFixed(3)}   paling kecil ${M.SMIN.toFixed(3)}
n₁ sin θ₁ ${f(M.N1 * M.sind(a), 3)}   n₂ sin θ₂ ${f(M.N2 * M.sind(b), 3)}`; }
      case 'fiber': { const a = M.fiberIn(t(s, 'fiber')); return `θ ${a.toFixed(1)}° (menerima ≤ ${M.ACCEPT.toFixed(1)}°)
pada dinding ${M.wallOf(a).toFixed(1)}° berbanding θc ${M.CRIT_FIBER.toFixed(1)}°`; }
      case 'prism': { const a = M.prismIn(t(s, 'prism')); return `θ ${a.toFixed(1)}°
δ merah ${M.prismPath(M.NRED, a).dev.toFixed(1)}°   δ biru ${M.prismPath(M.NBLUE, a).dev.toFixed(1)}°`; }
    }
    return '';
  },
});
