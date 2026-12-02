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
      case 'flow': return `gastado en lo que va del año $${$n(M.U(s, 'flow') * M.GDP)} mil millones
PIB = C + I + G + Xn = $${M.GDP} mil millones`;
      case 'three': return `valor agregado ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}   ventas totales $${M.ALL_SALES}
gasto ${M.GDP} = ingreso ${M.INC_SUM}`;
      case 'limits': { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1), it = M.ITEMS[k]; return `${k + 1} de ${M.ITEMS.length}: ${it[1] ? 'counted' : "no se cuenta"}
${it[2]}`; }
      case 'labor': { const u = M.U(s, 'labor'), l = u > M.LAB.quit[1] && u < M.LAB.back[0] ? M.AFTER : M.BEFORE; return `tasa de desempleo ${l.lf - M.PEOPLE.emp} ÷ ${l.lf} = ${pc(l.rate)}
participación ${l.lf} ÷ ${M.PEOPLE.pop} = ${pc(l.lfpr, 0)}`; }
      case 'types': { const t = M.tyT(M.U(s, 'types')); return `año ${t.toFixed(1)}   desempleo ${M.urate(t).toFixed(1)}%
natural ${M.NATURAL.toFixed(1)}%   cíclico ${sg(M.cyc(t))}`; }
      case 'cpi': return `IPC ${M.CPI.map(v => v.toFixed(0)).join(' → ')}
inflación ${pc(M.INFL[1])}, luego ${pc(M.INFL[2])}`;
      case 'costs': { const p = M.piAt(M.U(s, 'costs')); return `inflación ${p.toFixed(1)}% (esperada ${M.LOAN.pe}%)
tasa real ${M.LOAN.i}% − ${p.toFixed(1)}% = ${m1(M.realRate(p))}%`; }
      case 'real': { const k = M.realAt(M.U(s, 'real')).k; return `año ${M.YEARS[k]}: nominal ${M.NOM[k].toFixed(1)}, deflactor ${M.DEFL[k]}
real = ${M.NOM[k].toFixed(1)} ÷ ${M.DEFL[k]} × 100 = ${M.REAL[k]}`; }
      case 'cycle': { const t = M.cyT(M.U(s, 'cycle')); return `año ${t.toFixed(1)}: ${M.phaseAt(t)}
brecha ${sg(M.gapPct(t))}%   desempleo ${M.ucyc(t).toFixed(1)}%`; }
    }
    return '';
  },
});
