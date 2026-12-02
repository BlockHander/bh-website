// Chapter 1: sample spaces and counting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the clock starts with the birthday curve most of the way up, so the opening figure already shows its shape
  clock0: 9,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'coins': { const k = M.tossIdx(M.clk(s, 'coins')); return `P(A) = ${M.NA}/8   P(B) = ${M.NB}/8   P(A ∪ B) = ${M.NAorB}/8
A setakat ini ${M.hitsA(k)} daripada ${k + 1} lambungan`; }
      case 'tree': return `${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} pasang pakaian
pakaian ${M.leafIdx(M.clk(s, 'tree')) + 1}`;
      case 'pascal': { const k = M.pascalK(M.clk(s, 'pascal')); return `C(8, ${k}) = ${M.choose(8, k)}
baris 8 berjumlah 2⁸ = 256`; }
      case 'birthday': { const n = M.bdayN(M.clk(s, 'birthday')); return `n = ${n}   pasangan ${M.PAIRS(n)}
P(hari lahir sama) = ${f(M.pMatch(n), 3)}`; }
      case 'match': { const k = M.permIdx(M.clk(s, 'match')); return `kocokan dengan padanan ${M.anySoFar(k)} daripada ${k + 1}
tepat ${f(M.pAnyMatch(6), 3)}   had 1 − 1/e = ${f(M.LIMIT, 3)}`; }
      case 'stars': { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return `(${w.join(', ')})   ${M.code(w)}
C(10, 3) = ${M.WAYS} cara`; }
    }
    return '';
  },
});
