// Chapter 4: vector spaces, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const row = r => r.map(x => f(x)).join(' ');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': { const w = M.owts(u), v = M.comb(w, [M.OA, M.OB]); return `s ${f(w[0])}  t ${f(w[1])}   s·a + t·b = ⟨${row(v)}⟩
x₁ − 2x₂ + x₃ = ${f(v[0] - 2 * v[1] + v[2])}`; }
      case 'sub': { const [a, b] = M.subST(u), p = M.scale(a + b, M.LD), q = M.add(M.scale(2, M.LOFF), p); return `hasil tambah pada y = x/2:      y − x/2 = ${f(p[1] - p[0] / 2)}
hasil tambah pada y = x/2 + 1:  y − x/2 = ${f(q[1] - q[0] / 2)}`; }
      case 'nulcol': { const x = M.wander(u), y = M.app(M.NA, x); return `x ⟨${row(x)}⟩   Ax ⟨${row(y)}⟩
Ax: x₃ − x₁ − x₂ = ${f(y[2] - y[0] - y[1])}`; }
      case 'basis': { const B = M.basisAt(u); return `b₁ ⟨${f(B[0][0])} ${f(B[1][0])}⟩   b₂ ⟨${f(B[0][1])} ${f(B[1][1])}⟩
det ${f(B[0][0] * B[1][1] - B[0][1] * B[1][0])}`; }
      case 'coord': { const [a, b] = M.walk(u), p = M.comb([a, b], [M.B1, M.B2]); return `${f(a)}·b₁ + ${f(b)}·b₂ = ⟨${row(p)}⟩
[x]_B = ⟨${M.XC.join(', ')}⟩   x = ⟨${M.XV.join(', ')}⟩`; }
      case 'rank': return `pangkat ${M.RANK} + nulliti ${M.NULLITY} = 3 lajur`;
    }
    return '';
  },
});
