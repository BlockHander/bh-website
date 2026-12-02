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
        return `공 ${M.GAL.balls}개 중 ${n}개 착지
구간 4–6: ${c[4] + c[5] + c[6]}${n ? ` (${f(100 * (c[4] + c[5] + c[6]) / n, 1)}%)` : ''}   기댓값 ${f(100 * (M.PMF[4] + M.PMF[5] + M.PMF[6]), 1)}%`; }
      case 'runs': return `실제: 최장 연속 ${M.REAL_RUN.len}, 바뀐 횟수 ${M.REAL_SW}
조작: 최장 연속 ${M.INV_RUN.len}, 바뀐 횟수 ${M.INV_SW}`;
      case 'lln': { const n = M.llnN(M.clk(s, 'lln')), p = M.PROP[0][n - 1]; return `던진 횟수 ${n}   6의 눈 ${Math.round(p * n)}
상대도수 ${f(p, 3)}   확률 ${f(1 / 6, 3)}`; }
      case 'dice': { const k = M.rollIdx(M.clk(s, 'dice')); return `P(합이 7) = 6/36 = ${f(M.P7, 3)}
지금까지 7이 나온 횟수 ${M.sevensUpTo(k)} / 던진 횟수 ${k + 1}`; }
      case 'venn': { const n = M.dartsN(M.clk(s, 'venn')); return n ? `다트 ${n}
A 또는 B ${f(M.hits(n, p => M.inC(p, M.LEFT.A) || M.inC(p, M.LEFT.B)) / n)} (넓이 ${f(M.P_A_OR_B)})   S 또는 B ${f(M.hits(n, p => M.inC(p, M.RIGHT.S) || M.inC(p, M.RIGHT.B)) / n)} (넓이 ${f(M.P_UNION)})` : "다트 0"; }
      case 'table': return `P(문자 보냄) ${f(M.P_T, 3)}
P(문자 보냄 | 16–24) ${f(M.P_T_GIVEN_Y, 3)}   P(16–24 | 문자 보냄) ${f(M.P_Y_GIVEN_T, 3)}`;
      case 'tree': { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))), n = c.reduce((a, b) => a + b, 0); return `사람 수 ${n}   양성 ${c[0] + c[2]}, 질병 보유 ${c[0]}
P(질병 | +) = ${f(M.P_D_POS, 3)}`; }
      case 'rv': { const n = M.rvN(M.clk(s, 'rv')); return `뽑은 가구 수 ${n}   평균 ${f(M.runMean(n), 3)}
μ = ${f(M.MU_X)}   σ = ${f(M.SD_X, 3)}`; }
      case 'linear': { const ph = M.linPhase(M.clk(s, 'linear')); return `${ph.h > 0.5 ? "Y = 3X − 7" : ph.s > 0.5 ? '3X' : 'X'}
평균 ${f(M.morph(M.MU_W, ph))}   표준편차 ${f(M.SD_W * (1 + (M.WHEEL.b - 1) * ph.s))}`; }
      case 'sum': { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return `회전판 ${x} + 주사위 ${y} = ${x + y}
μ ${M.MU_W} + ${M.MU_D} = ${M.MU_T}   σ √(${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)}) = ${f(M.SD_T, 3)}`; }
      case 'geom': { const g = M.geomAt(M.clk(s, 'geom')); return `${g.i + 1}번째 시행: ${g.done ? `X = ${M.GRUNS[g.i]}` : `box ${g.open}`}
μ = 1/p = ${M.MU_GE}   σ = ${f(M.SD_GE, 2)}`; }
    }
    return '';
  },
});
