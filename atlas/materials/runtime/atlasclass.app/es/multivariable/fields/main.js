// Chapter 6: vector fields and line integrals, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
// work done so far along the arc and the segment of 6.3, up to the fraction t of each
const arcSoFar = t => 4 * t * Math.PI / 2, segSoFar = t => 4 * t;

// every scene's state at this moment; each runs its own loop, closing on itself
export function stateOf(clock, reduced) {
  const sw = k => reduced ? 0.6 : M.sweep(clock, M.RUNS[k]);
  return {
    field: reduced ? 0.4 : clock % M.RUNS.field,
    scalar: reduced ? 1 : Math.min(1, 1.2 * sw('scalar')),
    work: sw('work'),
    cons: sw('cons'),
    green: reduced ? 0.4 : clock % M.RUNS.green,
  };
}

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: stateOf,
  readout(s, page) {
    switch (page.scene) {
      case 'scalar': { const k = s.scalar, A = M.simpson(t => { const [x, y] = M.QC(t); return M.FENCE(x, y) * M.RQ; }, 0, k * Math.PI / 2, 60); return `cerca construida ${f(100 * k, 0)}%
área hasta ahora ${f(A, 3)} de π + 2`; }
      case 'work': return `arco: trabajo hasta ahora ${f(arcSoFar(s.work), 3)}
recta: trabajo hasta ahora ${f(segSoFar(s.work), 3)}`;
      case 'cons': { const t = s.cons; return M.PATHS.map(p => { const [x, y] = p.r(t); return `${p.key} ${f(M.PHI(x, y))}`; }).join('  ').replace(/(bend.*)$/, '\n$1'); }
      case 'green': return `∬ rot F dA = 2 × 4π
∮ F · dr = 8π ≈ ${f(M.CIRC, 3)}`;
    }
    return `F(x, y) = ⟨−y, x⟩
|F| = distancia al origen`;
  },
});
