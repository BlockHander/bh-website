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
${k + 1} उछालों में से अब तक A ${M.hitsA(k)}`; }
      case 'tree': return `${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} पोशाकें
पोशाक ${M.leafIdx(M.clk(s, 'tree')) + 1}`;
      case 'pascal': { const k = M.pascalK(M.clk(s, 'pascal')); return `C(8, ${k}) = ${M.choose(8, k)}
पंक्ति 8 का योग 2⁸ = 256`; }
      case 'birthday': { const n = M.bdayN(M.clk(s, 'birthday')); return `n = ${n}   युग्म ${M.PAIRS(n)}
P(साझा जन्मदिन) = ${f(M.pMatch(n), 3)}`; }
      case 'match': { const k = M.permIdx(M.clk(s, 'match')); return `मेल वाले फेंट ${k + 1} में से ${M.anySoFar(k)}
यथार्थ ${f(M.pAnyMatch(6), 3)}   सीमा 1 − 1/e = ${f(M.LIMIT, 3)}`; }
      case 'stars': { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return `(${w.join(', ')})   ${M.code(w)}
C(10, 3) = ${M.WAYS} तरीके`; }
    }
    return '';
  },
});
