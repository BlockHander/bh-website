// Chapter 2: economic indicators and the business cycle, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = (x, n = 1) => `${(100 * x).toFixed(n)}%`;
const $n = v => Math.round(v).toLocaleString('en-US');
const m1 = v => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(1);
const sg = v => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['sectors'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'flow': return `spent so far this year $${$n(M.U(s, 'flow') * M.GDP)} billion\nGDP = C + I + G + Xn = $${M.GDP} billion`;
      case 'three': return `value added ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}   all sales $${M.ALL_SALES}\nspending ${M.GDP} = income ${M.INC_SUM}`;
      case 'limits': { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1), it = M.ITEMS[k]; return `${k + 1} of ${M.ITEMS.length}: ${it[1] ? 'counted' : 'not counted'}\n${it[2]}`; }
      case 'labor': { const u = M.U(s, 'labor'), l = u > M.LAB.quit[1] && u < M.LAB.back[0] ? M.AFTER : M.BEFORE; return `unemployment rate ${l.lf - M.PEOPLE.emp} ÷ ${l.lf} = ${pc(l.rate)}\nparticipation ${l.lf} ÷ ${M.PEOPLE.pop} = ${pc(l.lfpr, 0)}`; }
      case 'types': { const t = M.tyT(M.U(s, 'types')); return `year ${t.toFixed(1)}   unemployment ${M.urate(t).toFixed(1)}%\nnatural ${M.NATURAL.toFixed(1)}%   cyclical ${sg(M.cyc(t))}`; }
      case 'cpi': return `CPI ${M.CPI.map(v => v.toFixed(0)).join(' → ')}\ninflation ${pc(M.INFL[1])}, then ${pc(M.INFL[2])}`;
      case 'costs': { const p = M.piAt(M.U(s, 'costs')); return `inflation ${p.toFixed(1)}% (expected ${M.LOAN.pe}%)\nreal rate ${M.LOAN.i}% − ${p.toFixed(1)}% = ${m1(M.realRate(p))}%`; }
      case 'real': { const k = M.realAt(M.U(s, 'real')).k; return `year ${M.YEARS[k]}: nominal ${M.NOM[k].toFixed(1)}, deflator ${M.DEFL[k]}\nreal = ${M.NOM[k].toFixed(1)} ÷ ${M.DEFL[k]} × 100 = ${M.REAL[k]}`; }
      case 'cycle': { const t = M.cyT(M.U(s, 'cycle')); return `year ${t.toFixed(1)}: ${M.phaseAt(t)}\ngap ${sg(M.gapPct(t))}%   unemployment ${M.ucyc(t).toFixed(1)}%`; }
    }
    return '';
  },
});
