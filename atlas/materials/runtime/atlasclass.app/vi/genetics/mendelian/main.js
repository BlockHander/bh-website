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
      case 'mono': return `đời con ${M.filled(M.phase(c, M.MONO.run), M.MONO, 4)} trên 4
1 RR : 2 Rr : 1 rr   3 trơn : 1 nhăn`;
      case 'branch': return "P(A_) = 3/4   P(B_) = 3/4\n9 : 3 : 3 : 1";
      case 'binom': return `n = ${M.BINOM.n}, p = 1/4
P(2 trên 4) = 54/256 = ${f(M.BINOM_P[2], 3)}`;
      case 'chi': { const u = M.chiU(c) * M.loopScale(M.phase(c, M.CHI.run)), o = M.OBS.map(x => x * u), e = M.EXP.map(x => x * u);
        return `hạt ${Math.round(M.NTOT * u)} trên ${M.NTOT}   χ² ${f(u > 0.01 ? M.chi2(o, e) : 0, 3)}
giá trị tới hạn ${M.CRIT[3]} (df ${M.DF}, p = 0.05)`; }
      case 'dom': return "hồng × hồng: 1 đỏ : 2 hồng : 1 trắng\nvàng × vàng: 2 vàng : 1 không vàng";
      case 'epi': { const m = M.modeAt(c); return `${M.MODES[m].name}\n${M.counts(m).join(' : ')}`; }
      case 'ped': return `P(II-2 mang gen) = 2/3
P(con bị bệnh) = ${M.frac(1, 6)}`;
    }
    return '';
  },
});
