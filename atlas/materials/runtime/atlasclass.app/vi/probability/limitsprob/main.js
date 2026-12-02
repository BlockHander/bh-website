// Chapter 6: inequalities and limit theorems, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 6, PAGES, PLATES, equations: false,
  // the clock starts a few sums in, so the opening bars are already near the bell
  clock0: 10,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ineq': { const a = M.aAt(M.clk(s, 'ineq')); return `a = ${f(a)}
P(X ≥ a) = ${f(M.tailE(a), 3)} ≤ 1/a = ${f(M.markov(a), 3)}`; }
      case 'lln': { const n = M.llnN(M.clk(s, 'lln')); return `n = ${n}
trung bình chạy ${f(M.PATHS[0][n - 1], 3)}   μ = 3.5`; }
      case 'mgf': { const t = M.tAt(M.clk(s, 'mgf')); return `t = ${f(t)}   M(t) = ${f(M.mgfE(t), 3)}
M′(t) = ${f(M.dmgfE(t), 3)}   M′(0) = E(X) = 1`; }
      case 'clt': { const n = M.nAt(M.clk(s, 'clt')); return `n = ${n}
trung bình ${f(3.5 * n, 1)}   SD ${f(Math.sqrt(M.D_VAR * n), 2)}`; }
      case 'approx': { const c = M.cutAt(M.clk(s, 'approx')); return `P(X ≥ ${c}) = ${f(M.exactGE(c), 4)}
chuẩn ${f(M.ccGE(c), 4)} có hiệu chỉnh, ${f(M.rawGE(c), 4)} không`; }
    }
    return '';
  },
});
