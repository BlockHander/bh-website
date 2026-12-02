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
      case 'flow': return `今年至今已支出 $${$n(M.U(s, 'flow') * M.GDP)} 十億
GDP = C + I + G + Xn = $${M.GDP} 十億`;
      case 'three': return `附加價值 ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}   總銷售額 $${M.ALL_SALES}
支出 ${M.GDP} = 所得 ${M.INC_SUM}`;
      case 'limits': { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1), it = M.ITEMS[k]; return `${M.ITEMS.length}中的${k + 1}:${it[1] ? 'counted' : "不計入"}
${it[2]}`; }
      case 'labor': { const u = M.U(s, 'labor'), l = u > M.LAB.quit[1] && u < M.LAB.back[0] ? M.AFTER : M.BEFORE; return `失業率 ${l.lf - M.PEOPLE.emp} ÷ ${l.lf} = ${pc(l.rate)}
勞動力參與率 ${l.lf} ÷ ${M.PEOPLE.pop} = ${pc(l.lfpr, 0)}`; }
      case 'types': { const t = M.tyT(M.U(s, 'types')); return `年度 ${t.toFixed(1)}   失業率 ${M.urate(t).toFixed(1)}%
自然失業率 ${M.NATURAL.toFixed(1)}%   循環性失業 ${sg(M.cyc(t))}`; }
      case 'cpi': return `CPI ${M.CPI.map(v => v.toFixed(0)).join(' → ')}
通貨膨脹率 ${pc(M.INFL[1])},接著 ${pc(M.INFL[2])}`;
      case 'costs': { const p = M.piAt(M.U(s, 'costs')); return `通貨膨脹率 ${p.toFixed(1)}%(預期 ${M.LOAN.pe}%)
實質利率 ${M.LOAN.i}% − ${p.toFixed(1)}% = ${m1(M.realRate(p))}%`; }
      case 'real': { const k = M.realAt(M.U(s, 'real')).k; return `年度 ${M.YEARS[k]}:名目 ${M.NOM[k].toFixed(1)},平減指數 ${M.DEFL[k]}
實質 = ${M.NOM[k].toFixed(1)} ÷ ${M.DEFL[k]} × 100 = ${M.REAL[k]}`; }
      case 'cycle': { const t = M.cyT(M.U(s, 'cycle')); return `年度 ${t.toFixed(1)}:${M.phaseAt(t)}
缺口 ${sg(M.gapPct(t))}%   失業率 ${M.ucyc(t).toFixed(1)}%`; }
    }
    return '';
  },
});
