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
      case 'open': { const A = M.openAt(u); return `thể tích ${f(M.det3(A))}
khối lập phương → hình hộp của A (det ${M.D3})`; }
      case 'area': return `hình chữ nhật ${M.BOX[0] * M.BOX[1]} − các góc ${M.PIECE_SUM}
= ad − bc = ${M.ARD}`;
      case 'cof': { const A = M.cofAt(u); return `cạnh thứ ba ⟨${row(M.col(A, 2))}⟩
thể tích ${f(M.det3(A))}`; }
      case 'props': { const A = M.propsAt(u); return `${M.propsStage(u)}
[${row(A[0])}] [${row(A[1])}]   det ${f(M.det2(A))}`; }
      case 'prod': { const A = M.prodAt(u); return `[${row(A[0])}] [${row(A[1])}]
diện tích ${f(M.det2(A))}`; }
      case 'orient': { const A = M.orientAt(u); return `[${row(A[0])}] [${row(A[1])}]
det ${f(M.det2(A))}`; }
      case 'cramer': { const v = M.cramerSide(u), a = M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]); return `cạnh ⟨${row(v)}⟩   diện tích ${f(a)}
diện tích ÷ det A = ${f(a / M.CD)}`; }
    }
    return '';
  },
});
