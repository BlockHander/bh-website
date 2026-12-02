// Chapter 7: flux, Stokes and divergence, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);

// every scene's state at this moment; each runs its own loop, closing on itself
export function stateOf(clock, reduced) {
  const sw = k => reduced ? 0.6 : M.sweep(clock, M.RUNS[k]), turn = k => reduced ? 0.8 : 2 * Math.PI * M.frac(clock / M.RUNS[k]);
  return {
    spiral: reduced ? 1.2 : clock % M.RUNS.spiral,
    surfU: 0.25 + 0.55 * sw('surf'), surfT: 4.19 - Math.PI / 12 + (reduced ? 0 : 0.9 * Math.sin(2 * Math.PI * clock / M.RUNS.surf)),
    fluxP: 0.55 + 1.7 * sw('flux'), fluxT: turn('flux'),
    stokes: sw('stokes'), spin: reduced ? 0.4 : clock % (2 * Math.PI),
    div: reduced ? 1.3 : clock % M.RUNS.div,
  };
}

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: stateOf,
  readout(s, page) {
    switch (page.scene) {
      case 'surf': { const u = s.surfU + 0.1; return `u = ${f(u)}   θ = ${f((s.surfT + Math.PI / 12) % (2 * Math.PI))}
|r_u × r_θ| = u√(1 + 4u²) = ${f(u * Math.sqrt(1 + 4 * u * u), 3)}`; }
      case 'flux': return `F · n = 2 pada seluruh sfera
fluks = 2 × 16π = 32π ≈ ${f(M.SPH_FLUX, 3)}`;
      case 'stokes': return `ketinggian penutup ${f(M.RC * s.stokes)}
∬ curl F · n dS = 8π ≈ ${f(M.CAP_FLUX, 3)}`;
      case 'div': return `∭ div F dV = 3 × 32π/3
= 32π ≈ ${f(M.BALL, 3)}`;
    }
    return `div S = 2   curl S = ⟨0, 0, 2⟩`;
  },
});
