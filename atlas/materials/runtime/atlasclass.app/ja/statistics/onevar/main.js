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
      case 'drop': { const n = M.landed(M.dropT(M.clk(s, 'drop'))); return n < M.N ? `${M.N} 人中 ${n} 人
最新：${n ? M.TIMES[n - 1] : '—'} 分` : `${M.N} 人   平均 ${M.MEAN.toFixed(1)} 分   中央値 ${F.med} 分
SD ${M.SD.toFixed(1)} 分   IQR ${M.IQR} 分`; }
      case 'cat': return `${M.MODES.map(m => `${m} ${M.COUNT[m]}`).join(' · ')}   n = ${M.N}
相対度数：${M.MODES.map(m => M.REL[m].toFixed(3)).join(' · ')}`;
      case 'shapes': return M.SHAPES.map(x => `${x.name}：平均 ${x.mean.toFixed(1)}、中央値 ${x.median}`).join('\n');
      case 'centre': { const x = M.nineAt(M.clk(s, 'centre')); return `最大 ${Math.round(x[M.NINE_TOP])} 分
平均 ${M.mean(x).toFixed(1)}   中央値 ${M.median(x)}`; }
      case 'spread': { const k = M.devShown(M.clk(s, 'spread') % M.SPREAD.period), ss = M.DEV.slice(0, k).reduce((a, d) => a + d * d, 0); return `偏差 ${k} / ${M.NINE.length}   Σ(x − x̄)² ${ss.toFixed(1)}
s = √(${M.SS.toFixed(1)}/${M.NINE.length - 1}) = ${M.NINE_SD.toFixed(2)} 分`; }
      case 'units': { const U = M.unitsAt(M.clk(s, 'units')); return `× ${U.k.toFixed(2)}  + ${U.a.toFixed(1)}
平均 ${M.mean(U.vals).toFixed(2)}   SD ${M.sd(U.vals).toFixed(2)}`; }
      case 'box': return `最小 ${F.min}  Q1 ${F.q1}  中央値 ${F.med}  Q3 ${F.q3}  最大 ${F.max}
IQR ${M.IQR}   フェンス ${M.FENCE.lo} と ${M.FENCE.hi}`;
      case 'compare': return `バス：中央値 ${M.BUS5.med}、IQR ${M.BUS5.q3 - M.BUS5.q1}
車：中央値 ${M.CAR5.med}、IQR ${M.CAR5.q3 - M.CAR5.q1}、外れ値 ${M.CAR_OUT.join(', ')}`;
      case 'normal': { const k = M.bandK(M.clk(s, 'normal')); return `${k} SD 以内：モデル ${(100 * M.RULE[k - 1]).toFixed(1)}%
${M.HEIGHT.n} 人の身長 ${(100 * M.WITHIN[k - 1]).toFixed(1)}%`; }
      case 'ncalc': { const x = M.calcX(M.clk(s, 'ncalc')); return `x ${x.toFixed(1)} cm   z ${M.zOf(x).toFixed(2)}
P(X < x) = ${M.normCdf(x, M.HEIGHT.mu, M.HEIGHT.sigma).toFixed(3)}`; }
      case 'check': return `身長：直線的、正規分布でよい
通学時間：曲線的、右に歪んでいる`;
    }
    return '';
  },
});
