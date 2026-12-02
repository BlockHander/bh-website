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
        return `已落下的球 ${n} / ${M.GAL.balls}
在第 4–6 格:${c[4] + c[5] + c[6]}${n ? ` (${f(100 * (c[4] + c[5] + c[6]) / n, 1)}%)` : ''}   期望 ${f(100 * (M.PMF[4] + M.PMF[5] + M.PMF[6]), 1)}%`; }
      case 'runs': return `真實:最長連續 ${M.REAL_RUN.len},轉換 ${M.REAL_SW} 次
捏造:最長連續 ${M.INV_RUN.len},轉換 ${M.INV_SW} 次`;
      case 'lln': { const n = M.llnN(M.clk(s, 'lln')), p = M.PROP[0][n - 1]; return `擲骰 ${n}   6 點 ${Math.round(p * n)}
比例 ${f(p, 3)}   機率 ${f(1 / 6, 3)}`; }
      case 'dice': { const k = M.rollIdx(M.clk(s, 'dice')); return `P(點數和為 7) = 6/36 = ${f(M.P7, 3)}
目前 ${k + 1} 次擲骰中有 ${M.sevensUpTo(k)} 次 7`; }
      case 'venn': { const n = M.dartsN(M.clk(s, 'venn')); return n ? `飛鏢 ${n}
A 或 B ${f(M.hits(n, p => M.inC(p, M.LEFT.A) || M.inC(p, M.LEFT.B)) / n)}(面積 ${f(M.P_A_OR_B)})   S 或 B ${f(M.hits(n, p => M.inC(p, M.RIGHT.S) || M.inC(p, M.RIGHT.B)) / n)}(面積 ${f(M.P_UNION)})` : "飛鏢 0"; }
      case 'table': return `P(傳過簡訊) ${f(M.P_T, 3)}
P(傳過簡訊 | 16–24) ${f(M.P_T_GIVEN_Y, 3)}   P(16–24 | 傳過簡訊) ${f(M.P_Y_GIVEN_T, 3)}`;
      case 'tree': { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))), n = c.reduce((a, b) => a + b, 0); return `人數 ${n}   陽性 ${c[0] + c[2]},其中有該狀況者 ${c[0]}
P(有該狀況 | 陽性) = ${f(M.P_D_POS, 3)}`; }
      case 'rv': { const n = M.rvN(M.clk(s, 'rv')); return `已抽取的家戶 ${n}   平均數 ${f(M.runMean(n), 3)}
μ = ${f(M.MU_X)}   σ = ${f(M.SD_X, 3)}`; }
      case 'linear': { const ph = M.linPhase(M.clk(s, 'linear')); return `${ph.h > 0.5 ? "Y = 3X − 7" : ph.s > 0.5 ? '3X' : 'X'}
平均數 ${f(M.morph(M.MU_W, ph))}   標準差 ${f(M.SD_W * (1 + (M.WHEEL.b - 1) * ph.s))}`; }
      case 'sum': { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return `轉盤 ${x} + 骰子 ${y} = ${x + y}
μ ${M.MU_W} + ${M.MU_D} = ${M.MU_T}   σ √(${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)}) = ${f(M.SD_T, 3)}`; }
      case 'geom': { const g = M.geomAt(M.clk(s, 'geom')); return `第 ${g.i + 1} 次:${g.done ? `X = ${M.GRUNS[g.i]}` : `box ${g.open}`}
μ = 1/p = ${M.MU_GE}   σ = ${f(M.SD_GE, 2)}`; }
    }
    return '';
  },
});
