// Chapter 4: probability and random variables, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the clock starts with the Galton board mostly filled, so the opening figure already shows its shape
  clock0: 10.5,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'galton': { const c = M.countsAt(M.galT(M.clk(s, 'galton'))), n = c.reduce((a, b) => a + b, 0);
        return `bola yang mendarat ${n} dari ${M.GAL.balls}
di wadah 4–6: ${c[4] + c[5] + c[6]}${n ? ` (${f(100 * (c[4] + c[5] + c[6]) / n, 1)}%)` : ''}   diharapkan ${f(100 * (M.PMF[4] + M.PMF[5] + M.PMF[6]), 1)}%`; }
      case 'runs': return `asli: rangkaian terpanjang ${M.REAL_RUN.len}, ${M.REAL_SW} pergantian
rekaan: rangkaian terpanjang ${M.INV_RUN.len}, ${M.INV_SW} pergantian`;
      case 'lln': { const n = M.llnN(M.clk(s, 'lln')), p = M.PROP[0][n - 1]; return `lemparan ${n}   angka enam ${Math.round(p * n)}
proporsi ${f(p, 3)}   peluang ${f(1 / 6, 3)}`; }
      case 'dice': { const k = M.rollIdx(M.clk(s, 'dice')); return `P(jumlah 7) = 6/36 = ${f(M.P7, 3)}
jumlah 7 sejauh ini ${M.sevensUpTo(k)} dari ${k + 1} lemparan`; }
      case 'venn': { const n = M.dartsN(M.clk(s, 'venn')); return n ? `anak panah ${n}
A atau B ${f(M.hits(n, p => M.inC(p, M.LEFT.A) || M.inC(p, M.LEFT.B)) / n)} (luas ${f(M.P_A_OR_B)})   S atau B ${f(M.hits(n, p => M.inC(p, M.RIGHT.S) || M.inC(p, M.RIGHT.B)) / n)} (luas ${f(M.P_UNION)})` : "dart 0"; }
      case 'table': return `P(mengirim pesan) ${f(M.P_T, 3)}
P(mengirim pesan | 16–24) ${f(M.P_T_GIVEN_Y, 3)}   P(16–24 | mengirim pesan) ${f(M.P_Y_GIVEN_T, 3)}`;
      case 'tree': { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))), n = c.reduce((a, b) => a + b, 0); return `orang ${n}   positif ${c[0] + c[2]}, dengan kondisi tersebut ${c[0]}
P(kondisi | +) = ${f(M.P_D_POS, 3)}`; }
      case 'rv': { const n = M.rvN(M.clk(s, 'rv')); return `rumah tangga terambil ${n}   rata-rata ${f(M.runMean(n), 3)}
μ = ${f(M.MU_X)}   σ = ${f(M.SD_X, 3)}`; }
      case 'linear': { const ph = M.linPhase(M.clk(s, 'linear')); return `${ph.h > 0.5 ? "Y = 3X − 7" : ph.s > 0.5 ? '3X' : 'X'}
rata-rata ${f(M.morph(M.MU_W, ph))}   SD ${f(M.SD_W * (1 + (M.WHEEL.b - 1) * ph.s))}`; }
      case 'sum': { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return `putaran ${x} + lemparan ${y} = ${x + y}
μ ${M.MU_W} + ${M.MU_D} = ${M.MU_T}   σ √(${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)}) = ${f(M.SD_T, 3)}`; }
      case 'geom': { const g = M.geomAt(M.clk(s, 'geom')); return `percobaan ${g.i + 1}: ${g.done ? `X = ${M.GRUNS[g.i]}` : `box ${g.open}`}
μ = 1/p = ${M.MU_GE}   σ = ${f(M.SD_GE, 2)}`; }
    }
    return '';
  },
});
