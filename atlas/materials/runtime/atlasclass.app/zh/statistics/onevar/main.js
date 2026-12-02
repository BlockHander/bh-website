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
      case 'drop': { const n = M.landed(M.dropT(M.clk(s, 'drop'))); return n < M.N ? `${M.N} 名学生中的 ${n} 名
最新:${n ? M.TIMES[n - 1] : '—'} 分钟` : `${M.N} 名学生   均值 ${M.MEAN.toFixed(1)} 分钟   中位数 ${F.med} 分钟
SD ${M.SD.toFixed(1)} 分钟   IQR ${M.IQR} 分钟`; }
      case 'cat': return `${M.MODES.map(m => `${m} ${M.COUNT[m]}`).join(' · ')}   n = ${M.N}
相对频率:${M.MODES.map(m => M.REL[m].toFixed(3)).join(' · ')}`;
      case 'shapes': return M.SHAPES.map(x => `${x.name}:均值 ${x.mean.toFixed(1)},中位数 ${x.median}`).join('\n');
      case 'centre': { const x = M.nineAt(M.clk(s, 'centre')); return `最大值 ${Math.round(x[M.NINE_TOP])} 分钟
均值 ${M.mean(x).toFixed(1)}   中位数 ${M.median(x)}`; }
      case 'spread': { const k = M.devShown(M.clk(s, 'spread') % M.SPREAD.period), ss = M.DEV.slice(0, k).reduce((a, d) => a + d * d, 0); return `离差 ${k}/${M.NINE.length}   Σ(x − x̄)² ${ss.toFixed(1)}
s = √(${M.SS.toFixed(1)}/${M.NINE.length - 1}) = ${M.NINE_SD.toFixed(2)} 分钟`; }
      case 'units': { const U = M.unitsAt(M.clk(s, 'units')); return `× ${U.k.toFixed(2)}  + ${U.a.toFixed(1)}
均值 ${M.mean(U.vals).toFixed(2)}   SD ${M.sd(U.vals).toFixed(2)}`; }
      case 'box': return `最小值 ${F.min}  Q1 ${F.q1}  中位数 ${F.med}  Q3 ${F.q3}  最大值 ${F.max}
IQR ${M.IQR}   围栏 ${M.FENCE.lo} 和 ${M.FENCE.hi}`;
      case 'compare': return `公交:中位数 ${M.BUS5.med},IQR ${M.BUS5.q3 - M.BUS5.q1}
汽车:中位数 ${M.CAR5.med},IQR ${M.CAR5.q3 - M.CAR5.q1},离群值 ${M.CAR_OUT.join(', ')}`;
      case 'normal': { const k = M.bandK(M.clk(s, 'normal')); return `在 ${k} 个 SD 之内:模型 ${(100 * M.RULE[k - 1]).toFixed(1)}%
${M.HEIGHT.n} 个身高数据 ${(100 * M.WITHIN[k - 1]).toFixed(1)}%`; }
      case 'ncalc': { const x = M.calcX(M.clk(s, 'ncalc')); return `x ${x.toFixed(1)} cm   z ${M.zOf(x).toFixed(2)}
P(X < x) = ${M.normCdf(x, M.HEIGHT.mu, M.HEIGHT.sigma).toFixed(3)}`; }
      case 'check': return `身高:呈直线,用正态分布是合理的
通勤时间:呈曲线,右偏`;
    }
    return '';
  },
});
