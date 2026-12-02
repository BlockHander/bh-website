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
      case 'drop': { const n = M.landed(M.dropT(M.clk(s, 'drop'))); return n < M.N ? `${n} de ${M.N} estudiantes
último: ${n ? M.TIMES[n - 1] : '—'} min` : `${M.N} estudiantes   media ${M.MEAN.toFixed(1)} min   mediana ${F.med} min
DE ${M.SD.toFixed(1)} min   RIC ${M.IQR} min`; }
      case 'cat': return `${M.MODES.map(m => `${m} ${M.COUNT[m]}`).join(' · ')}   n = ${M.N}
relativa: ${M.MODES.map(m => M.REL[m].toFixed(3)).join(' · ')}`;
      case 'shapes': return M.SHAPES.map(x => `${x.name}: media ${x.mean.toFixed(1)}, mediana ${x.median}`).join('\n');
      case 'centre': { const x = M.nineAt(M.clk(s, 'centre')); return `mayor ${Math.round(x[M.NINE_TOP])} min
media ${M.mean(x).toFixed(1)}   mediana ${M.median(x)}`; }
      case 'spread': { const k = M.devShown(M.clk(s, 'spread') % M.SPREAD.period), ss = M.DEV.slice(0, k).reduce((a, d) => a + d * d, 0); return `desviaciones ${k} de ${M.NINE.length}   Σ(x − x̄)² ${ss.toFixed(1)}
s = √(${M.SS.toFixed(1)}/${M.NINE.length - 1}) = ${M.NINE_SD.toFixed(2)} min`; }
      case 'units': { const U = M.unitsAt(M.clk(s, 'units')); return `× ${U.k.toFixed(2)}  + ${U.a.toFixed(1)}
media ${M.mean(U.vals).toFixed(2)}   DE ${M.sd(U.vals).toFixed(2)}`; }
      case 'box': return `mín ${F.min}  Q1 ${F.q1}  mediana ${F.med}  Q3 ${F.q3}  máx ${F.max}
RIC ${M.IQR}   límites ${M.FENCE.lo} y ${M.FENCE.hi}`;
      case 'compare': return `autobús: mediana ${M.BUS5.med}, RIC ${M.BUS5.q3 - M.BUS5.q1}
auto: mediana ${M.CAR5.med}, RIC ${M.CAR5.q3 - M.CAR5.q1}, valor atípico ${M.CAR_OUT.join(', ')}`;
      case 'normal': { const k = M.bandK(M.clk(s, 'normal')); return `a menos de ${k} DE: modelo ${(100 * M.RULE[k - 1]).toFixed(1)}%
las ${M.HEIGHT.n} estaturas ${(100 * M.WITHIN[k - 1]).toFixed(1)}%`; }
      case 'ncalc': { const x = M.calcX(M.clk(s, 'ncalc')); return `x ${x.toFixed(1)} cm   z ${M.zOf(x).toFixed(2)}
P(X < x) = ${M.normCdf(x, M.HEIGHT.mu, M.HEIGHT.sigma).toFixed(3)}`; }
      case 'check': return `estaturas: recta, es razonable usar la normal
tiempos de traslado: curva, sesgada a la derecha`;
    }
    return '';
  },
});
