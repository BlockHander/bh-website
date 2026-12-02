// Chapter 2: matrices and transformations, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const row = (A, i) => A[i].map(x => f(x)).join(' ');
const mat = A => `[${row(A, 0)}]\n[${row(A, 1)}]`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': return mat(M.chain(u, M.OPEN));
      case 'lin': { const A = M.lerpM(M.I2, M.AL, M.hold(u)); return `${mat(A)}   det ${f(M.det(A))}`; }
      case 'std': { const k = M.hold(u); return `setiap matriks: I → T dan kembali
${f(100 * k, 0)}% dari perjalanan`; }
      case 'prod': return `${M.prodStage(u)}
AB [${row(M.PAB, 0)}][${row(M.PAB, 1)}]  BA [${row(M.PBA, 0)}][${row(M.PBA, 1)}]`;
      case 'inv': { const A = M.invAt(u); return `${mat(A)}   det ${f(M.det(A))}`; }
      case 'imt': { const A = M.imtAt(u); return `${mat(A)}   det ${f(M.det(A))}`; }
      case 'lu': { const A = M.luAt(u); return `${mat(A)}   det ${f(M.det(A))}`; }
      case 'homog': { const d = M.homogDeg(u), [x, y] = M.happ(M.about(d), [3, 1]); return `diputar ${f(d, 1)}° terhadap (2, 1)
(3, 1) → (${f(x)}, ${f(y)})`; }
    }
    return '';
  },
});
