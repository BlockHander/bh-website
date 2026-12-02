// Chapter 4: gradients and optimization, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);

// every scene's state at this moment; each runs its own loop, closing on itself
export function stateOf(clock, reduced) {
  const lp = k => M.loop(clock, M.RUNS[k]);
  return {
    dir: reduced ? M.UPHILL + 0.5 : 2 * Math.PI * lp('dir'),
    grad: reduced ? 0.5 : Math.min(lp('grad') * 1.15, 1),
    crit: 2 * Math.PI * (reduced ? 0.1 : lp('crit')),
    abs: 2 * Math.PI * (reduced ? 0.3 : lp('abs')),
    lagr: 2 * Math.PI * (reduced ? 0.1 : lp('lagr')),
  };
}

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: stateOf,
  readout(s, page) {
    switch (page.scene) {
      case 'grad': return `∇f(1, 1) ⟨−0.25, −0.75⟩
|∇f| ${f(M.GN, 3)}`;
      case 'crit': return `반지름 ${M.RING}의 고리
각 ∇f = 0 주위`;
      case 'abs': { const th = s.abs, x = M.HR * Math.cos(th), y = M.HR * Math.sin(th); return `가장자리 (${f(x)}, ${f(y)})
h ${f(M.Hf(x, y))}`; }
      case 'lagr': { const t = s.lagr, x = M.LR * Math.cos(t), y = M.LR * Math.sin(t), a = Math.acos(Math.max(-1, Math.min(1, 2 * x * y / (x * x + y * y)))) * 180 / Math.PI; return `(${f(x)}, ${f(y)})   xy ${f(x * y)}
∇f와 ∇g 사이의 각 ${f(a, 0)}°`; }
    }
    const phi = ((s.dir % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    return `u: ${f(phi * 180 / Math.PI, 0)}°
D_u f ${f(M.DU(s.dir), 3)}`;
  },
});
