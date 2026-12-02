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
      case 'drop': { const n = M.landed(M.dropT(M.clk(s, 'drop'))); return n < M.N ? `${n} dari ${M.N} siswa
terbaru: ${n ? M.TIMES[n - 1] : '—'} menit` : `${M.N} siswa   rata-rata ${M.MEAN.toFixed(1)} menit   median ${F.med} menit
SD ${M.SD.toFixed(1)} menit   IQR ${M.IQR} menit`; }
      case 'cat': return `${M.MODES.map(m => `${m} ${M.COUNT[m]}`).join(' · ')}   n = ${M.N}
relatif: ${M.MODES.map(m => M.REL[m].toFixed(3)).join(' · ')}`;
      case 'shapes': return M.SHAPES.map(x => `${x.name}: rata-rata ${x.mean.toFixed(1)}, median ${x.median}`).join('\n');
      case 'centre': { const x = M.nineAt(M.clk(s, 'centre')); return `terbesar ${Math.round(x[M.NINE_TOP])} menit
rata-rata ${M.mean(x).toFixed(1)}   median ${M.median(x)}`; }
      case 'spread': { const k = M.devShown(M.clk(s, 'spread') % M.SPREAD.period), ss = M.DEV.slice(0, k).reduce((a, d) => a + d * d, 0); return `simpangan ${k} dari ${M.NINE.length}   Σ(x − x̄)² ${ss.toFixed(1)}
s = √(${M.SS.toFixed(1)}/${M.NINE.length - 1}) = ${M.NINE_SD.toFixed(2)} menit`; }
      case 'units': { const U = M.unitsAt(M.clk(s, 'units')); return `× ${U.k.toFixed(2)}  + ${U.a.toFixed(1)}
rata-rata ${M.mean(U.vals).toFixed(2)}   SD ${M.sd(U.vals).toFixed(2)}`; }
      case 'box': return `min ${F.min}  Q1 ${F.q1}  median ${F.med}  Q3 ${F.q3}  maks ${F.max}
IQR ${M.IQR}   pagar ${M.FENCE.lo} dan ${M.FENCE.hi}`;
      case 'compare': return `bus: median ${M.BUS5.med}, IQR ${M.BUS5.q3 - M.BUS5.q1}
mobil: median ${M.CAR5.med}, IQR ${M.CAR5.q3 - M.CAR5.q1}, pencilan ${M.CAR_OUT.join(', ')}`;
      case 'normal': { const k = M.bandK(M.clk(s, 'normal')); return `dalam ${k} SD: model ${(100 * M.RULE[k - 1]).toFixed(1)}%
${M.HEIGHT.n} tinggi badan ${(100 * M.WITHIN[k - 1]).toFixed(1)}%`; }
      case 'ncalc': { const x = M.calcX(M.clk(s, 'ncalc')); return `x ${x.toFixed(1)} cm   z ${M.zOf(x).toFixed(2)}
P(X < x) = ${M.normCdf(x, M.HEIGHT.mu, M.HEIGHT.sigma).toFixed(3)}`; }
      case 'check': return `tinggi badan: lurus, normal masuk akal
waktu tempuh: melengkung, condong ke kanan`;
    }
    return '';
  },
});
