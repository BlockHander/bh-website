// Chapter 5: joint distributions, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'grid': { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return `L = ${i}   P(L = ${i}) = ${13 - 2 * i}/36
E(H | L = ${i}) = ${f(M.E_H_GIVEN_L[i - 1], 3)}`; }
      case 'cloud': { const r = M.rhoAt(M.clk(s, 'cloud')); return `ρ = ${f(r)}   r muestral = ${f(M.corrOf(r), 3)}
Var(X + Y) = ${f(2 + 2 * r)}`; }
      case 'conv': { const t = M.tAt(M.clk(s, 'conv')); return `t = ${f(t)}
P(U₁ + U₂ ≤ t) = ${f(M.triCdf(t), 3)}`; }
      case 'adam': { const k = M.trialAt(M.clk(s, 'adam')); return `ensayos ${k}   promedio de Y ${f(M.meanY(k), 3)}
E(Y) = 1.75   Var(Y) = ${f(M.VAR_Y, 3)}`; }
    }
    return '';
  },
});
