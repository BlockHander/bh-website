// Chapter 3: discrete random variables, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the clock starts with most of the corps-years in, so the opening bars already meet the Poisson marks
  clock0: 9,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'dice': return `lanzamientos ${M.rollN(M.clk(s, 'dice'))}
P(X = 7) = 6/36   F(4) = 6/36`;
      case 'binom': { const p = M.binP(M.clk(s, 'binom')); return `p = ${f(p, 2)}
E(X) = np = ${f(20 * p, 1)}   Var(X) = ${f(20 * p * (1 - p), 2)}`; }
      case 'hyper': return `E(X) = ${f(M.H_MU, 1)}
Var ${f(M.H_VAR, 3)} sin reemplazo, ${f(M.B_VAR, 3)} con reemplazo`;
      case 'nbin': return `r = 3, p = 0.4
E(X) = ${f(M.NB_MU, 1)}   Var(X) = ${f(M.NB_VAR, 2)}`;
      case 'poisson': { const n = M.kickN(M.clk(s, 'poisson')); return `cuerpos-año ${n}
λ = ${M.TOTAL}/${M.CY} = ${f(M.LAMBDA)}`; }
      case 'hats': { const k = M.roundIdx(M.clk(s, 'hats')); return `rondas ${k + 1}   promedio de coincidencias ${f(M.meanSoFar(k), 3)}
E(coincidencias) = 1`; }
      case 'spread': return `μ = 3.5   Var(X) = 35/12 = ${f(M.D_VAR, 3)}
σ = ${f(M.D_SD, 3)}`;
    }
    return '';
  },
});
