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
      case 'flow': return `올해 지금까지의 지출 $${$n(M.U(s, 'flow') * M.GDP)} billion
GDP = C + I + G + Xn = $${M.GDP} billion`;
      case 'three': return `부가가치 ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}   총 판매액 $${M.ALL_SALES}
지출 ${M.GDP} = 소득 ${M.INC_SUM}`;
      case 'limits': { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1), it = M.ITEMS[k]; return `${M.ITEMS.length} 중 ${k + 1}: ${it[1] ? 'counted' : "포함되지 않음"}
${it[2]}`; }
      case 'labor': { const u = M.U(s, 'labor'), l = u > M.LAB.quit[1] && u < M.LAB.back[0] ? M.AFTER : M.BEFORE; return `실업률 ${l.lf - M.PEOPLE.emp} ÷ ${l.lf} = ${pc(l.rate)}
경제활동참가율 ${l.lf} ÷ ${M.PEOPLE.pop} = ${pc(l.lfpr, 0)}`; }
      case 'types': { const t = M.tyT(M.U(s, 'types')); return `${t.toFixed(1)}년   실업률 ${M.urate(t).toFixed(1)}%
자연실업률 ${M.NATURAL.toFixed(1)}%   순환적 ${sg(M.cyc(t))}`; }
      case 'cpi': return `CPI ${M.CPI.map(v => v.toFixed(0)).join(' → ')}
인플레이션 ${pc(M.INFL[1])}, 이어서 ${pc(M.INFL[2])}`;
      case 'costs': { const p = M.piAt(M.U(s, 'costs')); return `인플레이션 ${p.toFixed(1)}% (기대 ${M.LOAN.pe}%)
실질 이자율 ${M.LOAN.i}% − ${p.toFixed(1)}% = ${m1(M.realRate(p))}%`; }
      case 'real': { const k = M.realAt(M.U(s, 'real')).k; return `${M.YEARS[k]}년: 명목 ${M.NOM[k].toFixed(1)}, 디플레이터 ${M.DEFL[k]}
실질 = ${M.NOM[k].toFixed(1)} ÷ ${M.DEFL[k]} × 100 = ${M.REAL[k]}`; }
      case 'cycle': { const t = M.cyT(M.U(s, 'cycle')); return `${t.toFixed(1)}년: ${M.phaseAt(t)}
갭 ${sg(M.gapPct(t))}%   실업률 ${M.ucyc(t).toFixed(1)}%`; }
    }
    return '';
  },
});
