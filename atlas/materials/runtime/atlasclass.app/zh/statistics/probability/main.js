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
      case 'runs': return `真实序列:最长连续 ${M.REAL_RUN.len},切换 ${M.REAL_SW} 次
编造序列:最长连续 ${M.INV_RUN.len},切换 ${M.INV_SW} 次`;
      case 'lln': { const n = M.llnN(M.clk(s, 'lln')), p = M.PROP[0][n - 1]; return `掷骰 ${n} 次   出现 6 点 ${Math.round(p * n)} 次
频率 ${f(p, 3)}   概率 ${f(1 / 6, 3)}`; }
      case 'dice': { const k = M.rollIdx(M.clk(s, 'dice')); return `P(点数之和为 7) = 6/36 = ${f(M.P7, 3)}
目前和为 7 的次数 ${M.sevensUpTo(k)},共掷 ${k + 1} 次`; }
      case 'venn': { const n = M.dartsN(M.clk(s, 'venn')); return n ? `飞镖 ${n}
A 或 B ${f(M.hits(n, p => M.inC(p, M.LEFT.A) || M.inC(p, M.LEFT.B)) / n)}(面积 ${f(M.P_A_OR_B)})   S 或 B ${f(M.hits(n, p => M.inC(p, M.RIGHT.S) || M.inC(p, M.RIGHT.B)) / n)}(面积 ${f(M.P_UNION)})` : "飞镖 0"; }
      case 'table': return `P(发过短信) ${f(M.P_T, 3)}
P(发过短信 | 16–24 岁) ${f(M.P_T_GIVEN_Y, 3)}   P(16–24 岁 | 发过短信) ${f(M.P_Y_GIVEN_T, 3)}`;
      case 'tree': { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))), n = c.reduce((a, b) => a + b, 0); return `人数 ${n}   阳性 ${c[0] + c[2]},其中患病 ${c[0]}
P(患病 | 阳性) = ${f(M.P_D_POS, 3)}`; }
      case 'rv': { const n = M.rvN(M.clk(s, 'rv')); return `已抽取家庭 ${n}   均值 ${f(M.runMean(n), 3)}
μ = ${f(M.MU_X)}   σ = ${f(M.SD_X, 3)}`; }
      case 'linear': { const ph = M.linPhase(M.clk(s, 'linear')); return `${ph.h > 0.5 ? "Y = 3X − 7" : ph.s > 0.5 ? '3X' : 'X'}
均值 ${f(M.morph(M.MU_W, ph))}   标准差 ${f(M.SD_W * (1 + (M.WHEEL.b - 1) * ph.s))}`; }
      case 'sum': { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return `转盘 ${x} + 骰子 ${y} = ${x + y}
μ ${M.MU_W} + ${M.MU_D} = ${M.MU_T}   σ √(${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)}) = ${f(M.SD_T, 3)}`; }
      case 'geom': { const g = M.geomAt(M.clk(s, 'geom')); return `第 ${g.i + 1} 次试验:${g.done ? `X = ${M.GRUNS[g.i]}` : `box ${g.open}`}
μ = 1/p = ${M.MU_GE}   σ = ${f(M.SD_GE, 2)}`; }
    }
    return '';
  },
});
