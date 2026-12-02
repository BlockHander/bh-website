// Chapter 1: exploring one-variable data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = M.FIVE;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'drop': { const n = M.landed(M.dropT(M.clk(s, 'drop'))); return n < M.N ? `${n} trên ${M.N} học sinh
mới nhất: ${n ? M.TIMES[n - 1] : '—'} phút` : `${M.N} học sinh   trung bình ${M.MEAN.toFixed(1)} phút   trung vị ${F.med} phút
SD ${M.SD.toFixed(1)} phút   IQR ${M.IQR} phút`; }
      case 'cat': return `${M.MODES.map(m => `${m} ${M.COUNT[m]}`).join(' · ')}   n = ${M.N}
tần suất: ${M.MODES.map(m => M.REL[m].toFixed(3)).join(' · ')}`;
      case 'shapes': return M.SHAPES.map(x => `${x.name}: trung bình ${x.mean.toFixed(1)}, trung vị ${x.median}`).join('\n');
      case 'centre': { const x = M.nineAt(M.clk(s, 'centre')); return `lớn nhất ${Math.round(x[M.NINE_TOP])} phút
trung bình ${M.mean(x).toFixed(1)}   trung vị ${M.median(x)}`; }
      case 'spread': { const k = M.devShown(M.clk(s, 'spread') % M.SPREAD.period), ss = M.DEV.slice(0, k).reduce((a, d) => a + d * d, 0); return `các độ lệch ${k} trên ${M.NINE.length}   Σ(x − x̄)² ${ss.toFixed(1)}
s = √(${M.SS.toFixed(1)}/${M.NINE.length - 1}) = ${M.NINE_SD.toFixed(2)} phút`; }
      case 'units': { const U = M.unitsAt(M.clk(s, 'units')); return `× ${U.k.toFixed(2)}  + ${U.a.toFixed(1)}
trung bình ${M.mean(U.vals).toFixed(2)}   SD ${M.sd(U.vals).toFixed(2)}`; }
      case 'box': return `nhỏ nhất ${F.min}  Q1 ${F.q1}  trung vị ${F.med}  Q3 ${F.q3}  lớn nhất ${F.max}
IQR ${M.IQR}   hàng rào ${M.FENCE.lo} và ${M.FENCE.hi}`;
      case 'compare': return `xe buýt: trung vị ${M.BUS5.med}, IQR ${M.BUS5.q3 - M.BUS5.q1}
ô tô: trung vị ${M.CAR5.med}, IQR ${M.CAR5.q3 - M.CAR5.q1}, giá trị ngoại lai ${M.CAR_OUT.join(', ')}`;
      case 'normal': { const k = M.bandK(M.clk(s, 'normal')); return `trong vòng ${k} SD: mô hình ${(100 * M.RULE[k - 1]).toFixed(1)}%
${M.HEIGHT.n} chiều cao ${(100 * M.WITHIN[k - 1]).toFixed(1)}%`; }
      case 'ncalc': { const x = M.calcX(M.clk(s, 'ncalc')); return `x ${x.toFixed(1)} cm   z ${M.zOf(x).toFixed(2)}
P(X < x) = ${M.normCdf(x, M.HEIGHT.mu, M.HEIGHT.sigma).toFixed(3)}`; }
      case 'check': return `chiều cao: thẳng, dùng phân phối chuẩn là hợp lí
thời gian đi học: cong, lệch phải`;
    }
    return '';
  },
});
