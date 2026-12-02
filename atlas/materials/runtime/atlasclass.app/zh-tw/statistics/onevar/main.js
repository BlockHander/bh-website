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
      case 'drop': { const n = M.landed(M.dropT(M.clk(s, 'drop'))); return n < M.N ? `${n} / ${M.N} 位學生
最新:${n ? M.TIMES[n - 1] : '—'} 分鐘` : `${M.N} 位學生   平均數 ${M.MEAN.toFixed(1)} 分鐘   中位數 ${F.med} 分鐘
標準差 ${M.SD.toFixed(1)} 分鐘   IQR ${M.IQR} 分鐘`; }
      case 'cat': return `${M.MODES.map(m => `${m} ${M.COUNT[m]}`).join(' · ')}   n = ${M.N}
相對次數:${M.MODES.map(m => M.REL[m].toFixed(3)).join(' · ')}`;
      case 'shapes': return M.SHAPES.map(x => `${x.name}:平均數 ${x.mean.toFixed(1)},中位數 ${x.median}`).join('\n');
      case 'centre': { const x = M.nineAt(M.clk(s, 'centre')); return `最大值 ${Math.round(x[M.NINE_TOP])} 分鐘
平均數 ${M.mean(x).toFixed(1)}   中位數 ${M.median(x)}`; }
      case 'spread': { const k = M.devShown(M.clk(s, 'spread') % M.SPREAD.period), ss = M.DEV.slice(0, k).reduce((a, d) => a + d * d, 0); return `離差 ${k} / ${M.NINE.length}   Σ(x − x̄)² ${ss.toFixed(1)}
s = √(${M.SS.toFixed(1)}/${M.NINE.length - 1}) = ${M.NINE_SD.toFixed(2)} 分鐘`; }
      case 'units': { const U = M.unitsAt(M.clk(s, 'units')); return `× ${U.k.toFixed(2)}  + ${U.a.toFixed(1)}
平均數 ${M.mean(U.vals).toFixed(2)}   標準差 ${M.sd(U.vals).toFixed(2)}`; }
      case 'box': return `最小值 ${F.min}  Q1 ${F.q1}  中位數 ${F.med}  Q3 ${F.q3}  最大值 ${F.max}
IQR ${M.IQR}   籬笆 ${M.FENCE.lo} 與 ${M.FENCE.hi}`;
      case 'compare': return `公車:中位數 ${M.BUS5.med},IQR ${M.BUS5.q3 - M.BUS5.q1}
汽車:中位數 ${M.CAR5.med},IQR ${M.CAR5.q3 - M.CAR5.q1},離群值 ${M.CAR_OUT.join(', ')}`;
      case 'normal': { const k = M.bandK(M.clk(s, 'normal')); return `在 ${k} 個標準差內:模型 ${(100 * M.RULE[k - 1]).toFixed(1)}%
${M.HEIGHT.n} 筆身高資料 ${(100 * M.WITHIN[k - 1]).toFixed(1)}%`; }
      case 'ncalc': { const x = M.calcX(M.clk(s, 'ncalc')); return `x ${x.toFixed(1)} cm   z ${M.zOf(x).toFixed(2)}
P(X < x) = ${M.normCdf(x, M.HEIGHT.mu, M.HEIGHT.sigma).toFixed(3)}`; }
      case 'check': return `身高:呈直線,可合理視為常態
通勤時間:呈曲線,右偏`;
    }
    return '';
  },
});
