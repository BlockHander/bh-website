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
      case 'drop': { const n = M.landed(M.dropT(M.clk(s, 'drop'))); return n < M.N ? `학생 ${M.N}명 중 ${n}명
최근: ${n ? M.TIMES[n - 1] : '—'}분` : `학생 ${M.N}명   평균 ${M.MEAN.toFixed(1)}분   중앙값 ${F.med}분
표준편차 ${M.SD.toFixed(1)}분   IQR ${M.IQR}분`; }
      case 'cat': return `${M.MODES.map(m => `${m} ${M.COUNT[m]}`).join(' · ')}   n = ${M.N}
상대도수: ${M.MODES.map(m => M.REL[m].toFixed(3)).join(' · ')}`;
      case 'shapes': return M.SHAPES.map(x => `${x.name}: 평균 ${x.mean.toFixed(1)}, 중앙값 ${x.median}`).join('\n');
      case 'centre': { const x = M.nineAt(M.clk(s, 'centre')); return `최댓값 ${Math.round(x[M.NINE_TOP])}분
평균 ${M.mean(x).toFixed(1)}   중앙값 ${M.median(x)}`; }
      case 'spread': { const k = M.devShown(M.clk(s, 'spread') % M.SPREAD.period), ss = M.DEV.slice(0, k).reduce((a, d) => a + d * d, 0); return `편차 ${M.NINE.length}개 중 ${k}개   Σ(x − x̄)² ${ss.toFixed(1)}
s = √(${M.SS.toFixed(1)}/${M.NINE.length - 1}) = ${M.NINE_SD.toFixed(2)}분`; }
      case 'units': { const U = M.unitsAt(M.clk(s, 'units')); return `× ${U.k.toFixed(2)}  + ${U.a.toFixed(1)}
평균 ${M.mean(U.vals).toFixed(2)}   표준편차 ${M.sd(U.vals).toFixed(2)}`; }
      case 'box': return `최솟값 ${F.min}  Q1 ${F.q1}  중앙값 ${F.med}  Q3 ${F.q3}  최댓값 ${F.max}
IQR ${M.IQR}   울타리 ${M.FENCE.lo}, ${M.FENCE.hi}`;
      case 'compare': return `버스: 중앙값 ${M.BUS5.med}, IQR ${M.BUS5.q3 - M.BUS5.q1}
자동차: 중앙값 ${M.CAR5.med}, IQR ${M.CAR5.q3 - M.CAR5.q1}, 이상치 ${M.CAR_OUT.join(', ')}`;
      case 'normal': { const k = M.bandK(M.clk(s, 'normal')); return `표준편차 ${k} 이내: 모형 ${(100 * M.RULE[k - 1]).toFixed(1)}%
${M.HEIGHT.n}명의 키 ${(100 * M.WITHIN[k - 1]).toFixed(1)}%`; }
      case 'ncalc': { const x = M.calcX(M.clk(s, 'ncalc')); return `x ${x.toFixed(1)} cm   z ${M.zOf(x).toFixed(2)}
P(X < x) = ${M.normCdf(x, M.HEIGHT.mu, M.HEIGHT.sigma).toFixed(3)}`; }
      case 'check': return `키: 직선에 가까워 정규분포로 봐도 무방
통학 시간: 휘어 있으며 오른쪽으로 치우침`;
    }
    return '';
  },
});
