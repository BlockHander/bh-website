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
A 目前 ${M.hitsA(k)}/${k + 1} 次抛掷`; }
      case 'tree': return `${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} 套搭配
搭配 ${M.leafIdx(M.clk(s, 'tree')) + 1}`;
      case 'pascal': { const k = M.pascalK(M.clk(s, 'pascal')); return `C(8, ${k}) = ${M.choose(8, k)}
第 8 行之和为 2⁸ = 256`; }
      case 'birthday': { const n = M.bdayN(M.clk(s, 'birthday')); return `n = ${n}   配对数 ${M.PAIRS(n)}
P(shared birthday) = ${f(M.pMatch(n), 3)}`; }
      case 'match': { const k = M.permIdx(M.clk(s, 'match')); return `有匹配的洗牌 ${M.anySoFar(k)}/${k + 1}
精确值 ${f(M.pAnyMatch(6), 3)}   极限 1 − 1/e = ${f(M.LIMIT, 3)}`; }
      case 'stars': { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return `(${w.join(', ')})   ${M.code(w)}
C(10, 3) = ${M.WAYS} 种方法`; }
    }
    return '';
  },
});
