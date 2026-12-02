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
      case 'flow': return `今年のここまでの支出 ${$n(M.U(s, 'flow') * M.GDP)}十億ドル
GDP = C + I + G + Xn = ${M.GDP}十億ドル`;
      case 'three': return `付加価値 ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}   売上の合計 $${M.ALL_SALES}
支出 ${M.GDP} = 所得 ${M.INC_SUM}`;
      case 'limits': { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1), it = M.ITEMS[k]; return `${M.ITEMS.length}のうち${k + 1}：${it[1] ? 'counted' : "計上されない"}
${it[2]}`; }
      case 'labor': { const u = M.U(s, 'labor'), l = u > M.LAB.quit[1] && u < M.LAB.back[0] ? M.AFTER : M.BEFORE; return `失業率 ${l.lf - M.PEOPLE.emp} ÷ ${l.lf} = ${pc(l.rate)}
労働力率 ${l.lf} ÷ ${M.PEOPLE.pop} = ${pc(l.lfpr, 0)}`; }
      case 'types': { const t = M.tyT(M.U(s, 'types')); return `${t.toFixed(1)}年   失業率 ${M.urate(t).toFixed(1)}%
自然失業率 ${M.NATURAL.toFixed(1)}%   循環的失業 ${sg(M.cyc(t))}`; }
      case 'cpi': return `CPI ${M.CPI.map(v => v.toFixed(0)).join(' → ')}
インフレ率 ${pc(M.INFL[1])}、その後 ${pc(M.INFL[2])}`;
      case 'costs': { const p = M.piAt(M.U(s, 'costs')); return `インフレ率 ${p.toFixed(1)}%（予想 ${M.LOAN.pe}%）
実質金利 ${M.LOAN.i}% − ${p.toFixed(1)}% = ${m1(M.realRate(p))}%`; }
      case 'real': { const k = M.realAt(M.U(s, 'real')).k; return `${M.YEARS[k]}年：名目 ${M.NOM[k].toFixed(1)}、デフレーター ${M.DEFL[k]}
実質 = ${M.NOM[k].toFixed(1)} ÷ ${M.DEFL[k]} × 100 = ${M.REAL[k]}`; }
      case 'cycle': { const t = M.cyT(M.U(s, 'cycle')); return `${t.toFixed(1)}年：${M.phaseAt(t)}
GDPギャップ ${sg(M.gapPct(t))}%   失業率 ${M.ucyc(t).toFixed(1)}%`; }
    }
    return '';
  },
});
