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
      case 'flow': return `dibelanjakan setakat ini tahun ini $${$n(M.U(s, 'flow') * M.GDP)} bilion
KDNK = C + I + G + Xn = $${M.GDP} bilion`;
      case 'three': return `nilai ditambah ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}   semua jualan $${M.ALL_SALES}
perbelanjaan ${M.GDP} = pendapatan ${M.INC_SUM}`;
      case 'limits': { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1), it = M.ITEMS[k]; return `${k + 1} daripada ${M.ITEMS.length}: ${it[1] ? 'counted' : "tidak dikira"}
${it[2]}`; }
      case 'labor': { const u = M.U(s, 'labor'), l = u > M.LAB.quit[1] && u < M.LAB.back[0] ? M.AFTER : M.BEFORE; return `kadar pengangguran ${l.lf - M.PEOPLE.emp} ÷ ${l.lf} = ${pc(l.rate)}
penyertaan ${l.lf} ÷ ${M.PEOPLE.pop} = ${pc(l.lfpr, 0)}`; }
      case 'types': { const t = M.tyT(M.U(s, 'types')); return `tahun ${t.toFixed(1)}   pengangguran ${M.urate(t).toFixed(1)}%
semula jadi ${M.NATURAL.toFixed(1)}%   kitaran ${sg(M.cyc(t))}`; }
      case 'cpi': return `CPI ${M.CPI.map(v => v.toFixed(0)).join(' → ')}
inflasi ${pc(M.INFL[1])}, kemudian ${pc(M.INFL[2])}`;
      case 'costs': { const p = M.piAt(M.U(s, 'costs')); return `inflasi ${p.toFixed(1)}% (dijangka ${M.LOAN.pe}%)
kadar benar ${M.LOAN.i}% − ${p.toFixed(1)}% = ${m1(M.realRate(p))}%`; }
      case 'real': { const k = M.realAt(M.U(s, 'real')).k; return `tahun ${M.YEARS[k]}: nominal ${M.NOM[k].toFixed(1)}, deflator ${M.DEFL[k]}
benar = ${M.NOM[k].toFixed(1)} ÷ ${M.DEFL[k]} × 100 = ${M.REAL[k]}`; }
      case 'cycle': { const t = M.cyT(M.U(s, 'cycle')); return `tahun ${t.toFixed(1)}: ${M.phaseAt(t)}
jurang ${sg(M.gapPct(t))}%   pengangguran ${M.ucyc(t).toFixed(1)}%`; }
    }
    return '';
  },
});
