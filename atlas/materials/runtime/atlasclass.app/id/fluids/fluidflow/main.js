// Chapter 4: flow fields and Bernoulli, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'field': return `u = kx   v = −ky
k ${M.K} s⁻¹ `;
      case 'accel': { const [x, y] = M.path(M.P41.x0, M.P41.y0, M.p41t(u)); return `partikel (${f(x, 2)}, ${f(y, 2)})
V ${f(Math.hypot(...M.vel(x, y)), 2)} m/s   a ${f(Math.hypot(...M.accelAt(x, y)), 2)} m/s² `; }
      case 'continuity': return `Q ${f(M.nozQ() * 1000, 2)} L/s
V₁ ${f(M.NOZ.V1, 1)} → V₂ ${f(M.nozV2(), 1)} m/s `;
      case 'bernoulli': return `p₁ ${f(M.BERN.p1 / 1000, 0)} kPa → p₂ ${f(M.bernP2() / 1000, 1)} kPa
H ${f(M.head(M.BERN.p1, M.BERN.V1, 0), 2)} m di keduanya `;
      case 'pitot': { const V = M.pitotSpeedAt(u); return `V ${f(V, 1)} m/s   ½ρV² ${f(M.dynP(V), 0)} Pa
h ${f(M.manoH(V) * 1000, 1)} mm air `; }
      case 'jet': return `V ${f(M.jetV(), 2)} m/s   Q ${f(M.jetQ() * 1000, 2)} L/s
jangkauan ${f(M.jetRange(), 2)} m `;
      case 'venturi': { const Q = M.venQAt(u); return `Q ${f(Q * 1000, 1)} L/s   Δp ${f(M.venDp(Q) / 1000, 1)} kPa
Δh Hg ${f(M.venHg(M.venDp(Q)) * 1000, 0)} mm `; }
      case 'egl': return `EGL ${M.EGL.H} m   HGL ${f(M.hglPipe(), 2)} m
V_jet ${f(M.eglVexit(), 2)} m/s `;
    }
    return '';
  },
});
