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
        return `số bóng đã rơi ${n} trên ${M.GAL.balls}
trong các ô 4–6: ${c[4] + c[5] + c[6]}${n ? ` (${f(100 * (c[4] + c[5] + c[6]) / n, 1)}%)` : ''}   kì vọng ${f(100 * (M.PMF[4] + M.PMF[5] + M.PMF[6]), 1)}%`; }
      case 'runs': return `thật: chuỗi dài nhất ${M.REAL_RUN.len}, ${M.REAL_SW} lần đổi mặt
bịa ra: chuỗi dài nhất ${M.INV_RUN.len}, ${M.INV_SW} lần đổi mặt`;
      case 'lln': { const n = M.llnN(M.clk(s, 'lln')), p = M.PROP[0][n - 1]; return `số lần tung ${n}   mặt sáu ${Math.round(p * n)}
tỉ lệ ${f(p, 3)}   xác suất ${f(1 / 6, 3)}`; }
      case 'dice': { const k = M.rollIdx(M.clk(s, 'dice')); return `P(tổng bằng 7) = 6/36 = ${f(M.P7, 3)}
số lần được tổng 7 ${M.sevensUpTo(k)} trên ${k + 1} lần tung`; }
      case 'venn': { const n = M.dartsN(M.clk(s, 'venn')); return n ? `số phi tiêu ${n}
A hoặc B ${f(M.hits(n, p => M.inC(p, M.LEFT.A) || M.inC(p, M.LEFT.B)) / n)} (diện tích ${f(M.P_A_OR_B)})   S hoặc B ${f(M.hits(n, p => M.inC(p, M.RIGHT.S) || M.inC(p, M.RIGHT.B)) / n)} (diện tích ${f(M.P_UNION)})` : "phi tiêu 0"; }
      case 'table': return `P(đã nhắn tin) ${f(M.P_T, 3)}
P(đã nhắn tin | 16–24) ${f(M.P_T_GIVEN_Y, 3)}   P(16–24 | đã nhắn tin) ${f(M.P_Y_GIVEN_T, 3)}`;
      case 'tree': { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))), n = c.reduce((a, b) => a + b, 0); return `số người ${n}   dương tính ${c[0] + c[2]}, có mắc bệnh ${c[0]}
P(mắc bệnh | +) = ${f(M.P_D_POS, 3)}`; }
      case 'rv': { const n = M.rvN(M.clk(s, 'rv')); return `số hộ gia đình được chọn ${n}   trung bình ${f(M.runMean(n), 3)}
μ = ${f(M.MU_X)}   σ = ${f(M.SD_X, 3)}`; }
      case 'linear': { const ph = M.linPhase(M.clk(s, 'linear')); return `${ph.h > 0.5 ? "Y = 3X − 7" : ph.s > 0.5 ? '3X' : 'X'}
trung bình ${f(M.morph(M.MU_W, ph))}   độ lệch chuẩn ${f(M.SD_W * (1 + (M.WHEEL.b - 1) * ph.s))}`; }
      case 'sum': { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return `vòng quay ${x} + tung xúc xắc ${y} = ${x + y}
μ ${M.MU_W} + ${M.MU_D} = ${M.MU_T}   σ √(${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)}) = ${f(M.SD_T, 3)}`; }
      case 'geom': { const g = M.geomAt(M.clk(s, 'geom')); return `lượt ${g.i + 1}: ${g.done ? `X = ${M.GRUNS[g.i]}` : `box ${g.open}`}
μ = 1/p = ${M.MU_GE}   σ = ${f(M.SD_GE, 2)}`; }
    }
    return '';
  },
});
