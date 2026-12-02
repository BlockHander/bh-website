// Chapter 6: orthogonality and least squares, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const row = r => r.map(x => f(x)).join(' ');

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': case 'lsq': { const [b0, b1] = M.trial(u); return `y = ${f(b0)} + ${f(b1)}x\nsum of squares ${f(M.sse(b0, b1))}   (least ${f(M.SSE)})`; }
      case 'inner': { const v = M.vAt(u); return `v ⟨${row(v)}⟩   u · v = ${f(M.dot(M.U, v))}\nθ = ${f(M.angleDeg(M.U, v), 1)}°`; }
      case 'pline': { const y = M.yAt(u), h = M.proj(y, M.PU), z = M.sub(y, h); return `ŷ ⟨${row(h)}⟩   z ⟨${row(z)}⟩\nz · u = ${f(M.dot(z, M.PU))}`; }
      case 'pplane': { const y = M.wyAt(u), z = M.sub(y, M.WYH); return `ŷ ⟨${row(M.WYH)}⟩   z ⟨${row(z)}⟩\nz · u₁ = ${f(M.dot(z, M.W1))}   z · u₂ = ${f(M.dot(z, M.W2))}`; }
      case 'gram': { const v = M.gramAt(u); return `v₂ ⟨${row(v)}⟩\nv₁ · v₂ = ${f(M.dot(M.X1, v))}`; }
      case 'svd': { const B = M.svdAt(u), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return `‖Av₁‖ ${f(M.norm(p))}   ‖Av₂‖ ${f(M.norm(q))}\nσ₁ = 3√5 ≈ ${f(M.SIG[0])}   σ₂ = √5 ≈ ${f(M.SIG[1])}`; }
    }
    return '';
  },
});
