// Chapter 5: multiple integrals, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const idx = (u, n) => Math.min(Math.floor(u * n), n - 1);

// every scene's state at this moment; each runs its own loop, closing on itself
export function stateOf(clock, reduced) {
  const lp = k => M.loop(clock, M.RUNS[k]), sw = k => reduced ? 0.5 : M.sweep(clock, M.RUNS[k]);
  return {
    boxes: reduced ? 3 : idx(lp('boxes'), M.NS.length),
    iter: 0.05 + 1.9 * sw('iter'),
    polar: reduced ? 2 : idx(lp('polar'), M.WEDGES.length),
    mass: reduced ? 0 : 2 * Math.PI * lp('mass'),
    triple: 0.05 + 1.8 * sw('triple'),
    sph: 2 * Math.PI * (reduced ? 0.1 : lp('sph')),
    jac: reduced ? 5 : idx(lp('jac'), 16),
  };
}

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: stateOf,
  readout(s, page) {
    switch (page.scene) {
      case 'iter': return `x ${f(s.iter)}   A(x) ${f(M.A2(s.iter), 3)}
thể tích ∫A dx = 1.2`;
      case 'polar': { const w = M.WEDGES[s.polar]; return `${w[0] * w[1]} hộp ${f(M.wedgeSum(w), 4)}
chính xác 4π ${f(M.V3, 4)}`; }
      case 'mass': return `khối lượng 10/3 ${f(M.MASS, 3)}
(x̄, ȳ) (0.8, 0.6)`;
      case 'triple': return `z ${f(s.triple)}   lát cắt ${f(M.slice5(s.triple), 3)}
thể tích 4/3 ${f(M.V5, 4)}`;
      case 'sph': return `kem ốc quế ${f(M.V6, 4)}
cả quả cầu đặc 32π/3 ${f(M.BALL, 2)}`;
      case 'jac': return `ô ${s.jac + 1} trên 16   diện tích 1/16
diện tích ảnh 3/16 = |J| × 1/16`;
    }
    const n = M.NS[s.boxes];
    return `${n} × ${n} cột ${f(M.mid(n), 4)}
thể tích 12`;
  },
});
