// Chapter 3: orbits and gravity, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: the planet near perihelion, the masses partway apart
  state: (clock, reduced) => ({ c: reduced ? 1.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ellipse': { const p = M.kepler(M.frac(c / M.ELL.run), M.ELL.e), r1 = Math.hypot(p.x, p.y), r2 = Math.hypot(p.x + 2 * M.ELL.e, p.y); return `r₁ = ${F(r1, 2)}a   r₂ = ${F(r2, 2)}a
r₁ + r₂ = ${F(r1 + r2, 2)}a`; }
      case 'areas': { const r = M.rAt(M.frac(c / M.AREA.run), M.AREA.e); return `jarak ${F(r, 2)}a   laju ${F(M.speed(r), 2)} × rata-rata
terhebat ÷ terlambat = ${F(M.SPEED_RATIO(M.AREA.e))}`; }
      case 'third': { const a = M.probeA(c); return `a = ${F(a, 2)} SA   T = a^3/2 = ${F(M.third(a), 2)} tahun`; }
      case 'newton': { const r = M.rNow(c); return `r = ${F(r, 2)} × awal
F = ${F(1 / r ** 2, 3)} × awal`; }
      case 'sats': return `stasiun luar angkasa: ${F(M.ISS_V / 1000, 2)} km/s, ${F(M.ISS_T / 60)} menit per putaran
geostasioner: ${F(M.GEO_V / 1000, 2)} km/s, satu putaran sehari`;
    }
    return '';
  },
});
