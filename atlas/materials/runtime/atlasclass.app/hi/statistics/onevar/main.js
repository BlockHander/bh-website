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
      case 'drop': { const n = M.landed(M.dropT(M.clk(s, 'drop'))); return n < M.N ? `${M.N} में से ${n} विद्यार्थी
सबसे ताज़ा: ${n ? M.TIMES[n - 1] : '—'} मिनट` : `${M.N} विद्यार्थी   माध्य ${M.MEAN.toFixed(1)} मिनट   माध्यिका ${F.med} मिनट
SD ${M.SD.toFixed(1)} मिनट   IQR ${M.IQR} मिनट`; }
      case 'cat': return `${M.MODES.map(m => `${m} ${M.COUNT[m]}`).join(' · ')}   n = ${M.N}
सापेक्ष: ${M.MODES.map(m => M.REL[m].toFixed(3)).join(' · ')}`;
      case 'shapes': return M.SHAPES.map(x => `${x.name}: माध्य ${x.mean.toFixed(1)}, माध्यिका ${x.median}`).join('\n');
      case 'centre': { const x = M.nineAt(M.clk(s, 'centre')); return `सबसे बड़ा ${Math.round(x[M.NINE_TOP])} मिनट
माध्य ${M.mean(x).toFixed(1)}   माध्यिका ${M.median(x)}`; }
      case 'spread': { const k = M.devShown(M.clk(s, 'spread') % M.SPREAD.period), ss = M.DEV.slice(0, k).reduce((a, d) => a + d * d, 0); return `विचलन ${k} में से ${M.NINE.length}   Σ(x − x̄)² ${ss.toFixed(1)}
s = √(${M.SS.toFixed(1)}/${M.NINE.length - 1}) = ${M.NINE_SD.toFixed(2)} मिनट`; }
      case 'units': { const U = M.unitsAt(M.clk(s, 'units')); return `× ${U.k.toFixed(2)}  + ${U.a.toFixed(1)}
माध्य ${M.mean(U.vals).toFixed(2)}   SD ${M.sd(U.vals).toFixed(2)}`; }
      case 'box': return `न्यूनतम ${F.min}  Q1 ${F.q1}  माध्यिका ${F.med}  Q3 ${F.q3}  अधिकतम ${F.max}
IQR ${M.IQR}   बाड़ ${M.FENCE.lo} और ${M.FENCE.hi}`;
      case 'compare': return `बस: माध्यिका ${M.BUS5.med}, IQR ${M.BUS5.q3 - M.BUS5.q1}
कार: माध्यिका ${M.CAR5.med}, IQR ${M.CAR5.q3 - M.CAR5.q1}, बाह्य मान ${M.CAR_OUT.join(', ')}`;
      case 'normal': { const k = M.bandK(M.clk(s, 'normal')); return `${k} SD के भीतर: मॉडल ${(100 * M.RULE[k - 1]).toFixed(1)}%
${M.HEIGHT.n} ऊँचाइयाँ ${(100 * M.WITHIN[k - 1]).toFixed(1)}%`; }
      case 'ncalc': { const x = M.calcX(M.clk(s, 'ncalc')); return `x ${x.toFixed(1)} cm   z ${M.zOf(x).toFixed(2)}
P(X < x) = ${M.normCdf(x, M.HEIGHT.mu, M.HEIGHT.sigma).toFixed(3)}`; }
      case 'check': return `ऊँचाइयाँ: सीधी रेखा, प्रसामान्य उचित है
यात्रा-समय: वक्र, दाईं ओर skewed`;
    }
    return '';
  },
});
