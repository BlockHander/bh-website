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
      case 'coins': { const k = M.tossIdx(M.clk(s, 'coins')); return `P(A) = ${M.NA}/8   P(B) = ${M.NB}/8   P(A ∪ B) = ${M.NAorB}/8\nA so far ${M.hitsA(k)} of ${k + 1} tosses`; }
      case 'tree': return `${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} outfits\noutfit ${M.leafIdx(M.clk(s, 'tree')) + 1}`;
      case 'pascal': { const k = M.pascalK(M.clk(s, 'pascal')); return `C(8, ${k}) = ${M.choose(8, k)}\nrow 8 sums to 2⁸ = 256`; }
      case 'birthday': { const n = M.bdayN(M.clk(s, 'birthday')); return `n = ${n}   pairs ${M.PAIRS(n)}\nP(shared birthday) = ${f(M.pMatch(n), 3)}`; }
      case 'match': { const k = M.permIdx(M.clk(s, 'match')); return `shuffles with a match ${M.anySoFar(k)} of ${k + 1}\nexact ${f(M.pAnyMatch(6), 3)}   limit 1 − 1/e = ${f(M.LIMIT, 3)}`; }
      case 'stars': { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return `(${w.join(', ')})   ${M.code(w)}\nC(10, 3) = ${M.WAYS} ways`; }
    }
    return '';
  },
});
