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
      case 'flow': return `इस वर्ष अब तक खर्च $${$n(M.U(s, 'flow') * M.GDP)} billion
GDP = C + I + G + Xn = $${M.GDP} billion`;
      case 'three': return `मूल्य-वर्धन ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}   कुल बिक्री $${M.ALL_SALES}
व्यय ${M.GDP} = आय ${M.INC_SUM}`;
      case 'limits': { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1), it = M.ITEMS[k]; return `${M.ITEMS.length} में से ${k + 1}: ${it[1] ? 'counted' : "गिना नहीं जाता"}
${it[2]}`; }
      case 'labor': { const u = M.U(s, 'labor'), l = u > M.LAB.quit[1] && u < M.LAB.back[0] ? M.AFTER : M.BEFORE; return `बेरोज़गारी दर ${l.lf - M.PEOPLE.emp} ÷ ${l.lf} = ${pc(l.rate)}
भागीदारी ${l.lf} ÷ ${M.PEOPLE.pop} = ${pc(l.lfpr, 0)}`; }
      case 'types': { const t = M.tyT(M.U(s, 'types')); return `वर्ष ${t.toFixed(1)}   बेरोज़गारी ${M.urate(t).toFixed(1)}%
प्राकृतिक ${M.NATURAL.toFixed(1)}%   चक्रीय ${sg(M.cyc(t))}`; }
      case 'cpi': return `CPI ${M.CPI.map(v => v.toFixed(0)).join(' → ')}
स्फीति ${pc(M.INFL[1])}, फिर ${pc(M.INFL[2])}`;
      case 'costs': { const p = M.piAt(M.U(s, 'costs')); return `स्फीति ${p.toFixed(1)}% (प्रत्याशित ${M.LOAN.pe}%)
वास्तविक दर ${M.LOAN.i}% − ${p.toFixed(1)}% = ${m1(M.realRate(p))}%`; }
      case 'real': { const k = M.realAt(M.U(s, 'real')).k; return `वर्ष ${M.YEARS[k]}: मौद्रिक ${M.NOM[k].toFixed(1)}, अपस्फीतिक ${M.DEFL[k]}
वास्तविक = ${M.NOM[k].toFixed(1)} ÷ ${M.DEFL[k]} × 100 = ${M.REAL[k]}`; }
      case 'cycle': { const t = M.cyT(M.U(s, 'cycle')); return `वर्ष ${t.toFixed(1)}: ${M.phaseAt(t)}
अंतराल ${sg(M.gapPct(t))}%   बेरोज़गारी ${M.ucyc(t).toFixed(1)}%`; }
    }
    return '';
  },
});
