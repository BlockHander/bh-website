// Chapter 1: Mendelian inheritance, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the Punnett square filled, its seeds sorted
  state: (clock, reduced) => ({ c: reduced ? 8.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'mono': return `子 ${M.filled(M.phase(c, M.MONO.run), M.MONO, 4)}/4
1 RR : 2 Rr : 1 rr   3 丸 : 1 しわ`;
      case 'branch': return "P(A_) = 3/4   P(B_) = 3/4\n9 : 3 : 3 : 1";
      case 'binom': return `n = ${M.BINOM.n}, p = 1/4
P(4人中2人) = 54/256 = ${f(M.BINOM_P[2], 3)}`;
      case 'chi': { const u = M.chiU(c) * M.loopScale(M.phase(c, M.CHI.run)), o = M.OBS.map(x => x * u), e = M.EXP.map(x => x * u);
        return `種子 ${Math.round(M.NTOT * u)}/${M.NTOT}   χ² ${f(u > 0.01 ? M.chi2(o, e) : 0, 3)}
臨界値 ${M.CRIT[3]}（df ${M.DF}, p = 0.05）`; }
      case 'dom': return "ピンク × ピンク：1 赤 : 2 ピンク : 1 白\n黄 × 黄：2 黄 : 1 それ以外";
      case 'epi': { const m = M.modeAt(c); return `${M.MODES[m].name}\n${M.counts(m).join(' : ')}`; }
      case 'ped': return `P(II-2が保因者) = 2/3
P(子が発症) = ${M.frac(1, 6)}`;
    }
    return '';
  },
});
