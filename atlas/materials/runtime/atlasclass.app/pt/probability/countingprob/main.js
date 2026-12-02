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
A até agora ${M.hitsA(k)} de ${k + 1} lançamentos`; }
      case 'tree': return `${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} combinações
combinação ${M.leafIdx(M.clk(s, 'tree')) + 1}`;
      case 'pascal': { const k = M.pascalK(M.clk(s, 'pascal')); return `C(8, ${k}) = ${M.choose(8, k)}
a linha 8 soma 2⁸ = 256`; }
      case 'birthday': { const n = M.bdayN(M.clk(s, 'birthday')); return `n = ${n}   pares ${M.PAIRS(n)}
P(aniversário em comum) = ${f(M.pMatch(n), 3)}`; }
      case 'match': { const k = M.permIdx(M.clk(s, 'match')); return `embaralhamentos com coincidência ${M.anySoFar(k)} de ${k + 1}
exato ${f(M.pAnyMatch(6), 3)}   limite 1 − 1/e = ${f(M.LIMIT, 3)}`; }
      case 'stars': { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return `(${w.join(', ')})   ${M.code(w)}
C(10, 3) = ${M.WAYS} maneiras`; }
    }
    return '';
  },
});
