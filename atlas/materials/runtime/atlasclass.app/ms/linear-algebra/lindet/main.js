// Chapter 3: determinants, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const row = r => r.map(x => f(x)).join(' ');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': { const A = M.openAt(u); return `isi padu ${f(M.det3(A))}
kubus → kotak A (penentu ${M.D3})`; }
      case 'area': return `segi empat tepat ${M.BOX[0] * M.BOX[1]} − bucu ${M.PIECE_SUM}
= ad − bc = ${M.ARD}`;
      case 'cof': { const A = M.cofAt(u); return `tepi ketiga ⟨${row(M.col(A, 2))}⟩
isi padu ${f(M.det3(A))}`; }
      case 'props': { const A = M.propsAt(u); return `${M.propsStage(u)}
[${row(A[0])}] [${row(A[1])}]   penentu ${f(M.det2(A))}`; }
      case 'prod': { const A = M.prodAt(u); return `[${row(A[0])}] [${row(A[1])}]
luas ${f(M.det2(A))}`; }
      case 'orient': { const A = M.orientAt(u); return `[${row(A[0])}] [${row(A[1])}]
penentu ${f(M.det2(A))}`; }
      case 'cramer': { const v = M.cramerSide(u), a = M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]); return `sisi ⟨${row(v)}⟩   luas ${f(a)}
luas ÷ penentu A = ${f(a / M.CD)}`; }
    }
    return '';
  },
});
