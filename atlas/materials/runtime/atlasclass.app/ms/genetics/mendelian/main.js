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
      case 'mono': return `anak ${M.filled(M.phase(c, M.MONO.run), M.MONO, 4)} daripada 4
1 RR : 2 Rr : 1 rr   3 bulat : 1 berkedut`;
      case 'branch': return "P(A_) = 3/4   P(B_) = 3/4\n9 : 3 : 3 : 1";
      case 'binom': return `n = ${M.BINOM.n}, p = 1/4
P(2 daripada 4) = 54/256 = ${f(M.BINOM_P[2], 3)}`;
      case 'chi': { const u = M.chiU(c) * M.loopScale(M.phase(c, M.CHI.run)), o = M.OBS.map(x => x * u), e = M.EXP.map(x => x * u);
        return `biji benih ${Math.round(M.NTOT * u)} daripada ${M.NTOT}   χ² ${f(u > 0.01 ? M.chi2(o, e) : 0, 3)}
nilai genting ${M.CRIT[3]} (df ${M.DF}, p = 0.05)`; }
      case 'dom': return "merah jambu × merah jambu: 1 merah : 2 merah jambu : 1 putih\nkuning × kuning: 2 kuning : 1 bukan";
      case 'epi': { const m = M.modeAt(c); return `${M.MODES[m].name}\n${M.counts(m).join(' : ')}`; }
      case 'ped': return `P(II-2 pembawa) = 2/3
P(anak terjejas) = ${M.frac(1, 6)}`;
    }
    return '';
  },
});
