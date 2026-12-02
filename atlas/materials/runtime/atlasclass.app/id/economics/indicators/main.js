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
      case 'flow': return `dibelanjakan sejauh ini tahun ini $${$n(M.U(s, 'flow') * M.GDP)} miliar
PDB = C + I + G + Xn = $${M.GDP} miliar`;
      case 'three': return `nilai tambah ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}   seluruh penjualan $${M.ALL_SALES}
pengeluaran ${M.GDP} = pendapatan ${M.INC_SUM}`;
      case 'limits': { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1), it = M.ITEMS[k]; return `${k + 1} dari ${M.ITEMS.length}: ${it[1] ? 'counted' : "tidak dihitung"}
${it[2]}`; }
      case 'labor': { const u = M.U(s, 'labor'), l = u > M.LAB.quit[1] && u < M.LAB.back[0] ? M.AFTER : M.BEFORE; return `tingkat pengangguran ${l.lf - M.PEOPLE.emp} ÷ ${l.lf} = ${pc(l.rate)}
partisipasi ${l.lf} ÷ ${M.PEOPLE.pop} = ${pc(l.lfpr, 0)}`; }
      case 'types': { const t = M.tyT(M.U(s, 'types')); return `tahun ${t.toFixed(1)}   pengangguran ${M.urate(t).toFixed(1)}%
alami ${M.NATURAL.toFixed(1)}%   siklikal ${sg(M.cyc(t))}`; }
      case 'cpi': return `IHK ${M.CPI.map(v => v.toFixed(0)).join(' → ')}
inflasi ${pc(M.INFL[1])}, lalu ${pc(M.INFL[2])}`;
      case 'costs': { const p = M.piAt(M.U(s, 'costs')); return `inflasi ${p.toFixed(1)}% (diharapkan ${M.LOAN.pe}%)
suku bunga riil ${M.LOAN.i}% − ${p.toFixed(1)}% = ${m1(M.realRate(p))}%`; }
      case 'real': { const k = M.realAt(M.U(s, 'real')).k; return `tahun ${M.YEARS[k]}: nominal ${M.NOM[k].toFixed(1)}, deflator ${M.DEFL[k]}
riil = ${M.NOM[k].toFixed(1)} ÷ ${M.DEFL[k]} × 100 = ${M.REAL[k]}`; }
      case 'cycle': { const t = M.cyT(M.U(s, 'cycle')); return `tahun ${t.toFixed(1)}: ${M.phaseAt(t)}
kesenjangan ${sg(M.gapPct(t))}%   pengangguran ${M.ucyc(t).toFixed(1)}%`; }
    }
    return '';
  },
});
