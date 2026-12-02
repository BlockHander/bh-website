// Chapter 1: vectors and the geometry of space, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const v3 = (a, n = 2) => `⟨${a.map(x => f(x, n)).join(', ')}⟩`;

// every scene's state at this moment; each runs its own loop, closing on itself
export function stateOf(clock, reduced) {
  const sw = k => reduced ? 0.5 : M.sweep(clock, M.RUNS[k]), lp = k => reduced ? 0.9 : M.loop(clock, M.RUNS[k]);
  return {
    coords: lp('coords'),
    vectors: reduced ? 1 : sw('vectors'),
    dot: reduced ? M.ANG : 0.2 + (Math.PI - 0.4) * sw('dot'),
    cross: reduced ? M.ANG : 0.3 + (Math.PI - 0.6) * sw('cross'),
    line: reduced ? 1 : M.LT[0] + (M.LT[1] - M.LT[0]) * sw('line'),
    plane: 2 * Math.PI * (reduced ? 0.15 : lp('plane')),
    quadric: reduced ? 0.42 : lp('quadric'),
  };
}

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: stateOf,
  readout(s, page) {
    switch (page.scene) {
      case 'vectors': return `u ⟨2, 1, 2⟩   v ⟨1, 3, 0⟩\nu + v ⟨3, 4, 2⟩`;
      case 'dot': { const v = M.swing(s.dot); return `θ ${f(M.deg(s.dot), 1)}°   u · v ${f(M.dot(M.U, v))}\n|u||v| cos θ ${f(M.LU * M.LW * Math.cos(s.dot))}`; }
      case 'cross': { const v = M.swing(s.cross), c = M.cross(M.U, v); return `θ ${f(M.deg(s.cross), 1)}°   u × v ${v3(c, 1)}\n|u × v| ${f(M.len(c))}`; }
      case 'line': return `t ${f(s.line)}\nr(t) ${v3(M.LINE(s.line))}`;
      case 'plane': return `n ⟨1, 2, 2⟩   n · (r − r₀) 0.00\nx + 2y + 2z = 5`;
      case 'quadric': { const q = M.quadricAt(s.quadric), Q = M.QUADRICS[q.e < 0.5 ? q.k : q.next]; return `${Q.name}\n${Q.eq}`; }
    }
    return `P (3, 2, 4)\n|OP| = √29 ≈ ${f(M.DIST0, 3)}`;
  },
});
