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
      case 'flow': return `đã chi từ đầu năm đến nay $${$n(M.U(s, 'flow') * M.GDP)} tỉ
GDP = C + I + G + Xn = $${M.GDP} tỉ`;
      case 'three': return `giá trị gia tăng ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}   tổng doanh thu $${M.ALL_SALES}
chi tiêu ${M.GDP} = thu nhập ${M.INC_SUM}`;
      case 'limits': { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1), it = M.ITEMS[k]; return `${k + 1} trên ${M.ITEMS.length}: ${it[1] ? 'counted' : "không được tính"}
${it[2]}`; }
      case 'labor': { const u = M.U(s, 'labor'), l = u > M.LAB.quit[1] && u < M.LAB.back[0] ? M.AFTER : M.BEFORE; return `tỉ lệ thất nghiệp ${l.lf - M.PEOPLE.emp} ÷ ${l.lf} = ${pc(l.rate)}
tỉ lệ tham gia lực lượng lao động ${l.lf} ÷ ${M.PEOPLE.pop} = ${pc(l.lfpr, 0)}`; }
      case 'types': { const t = M.tyT(M.U(s, 'types')); return `năm ${t.toFixed(1)}   thất nghiệp ${M.urate(t).toFixed(1)}%
tự nhiên ${M.NATURAL.toFixed(1)}%   chu kì ${sg(M.cyc(t))}`; }
      case 'cpi': return `CPI ${M.CPI.map(v => v.toFixed(0)).join(' → ')}
lạm phát ${pc(M.INFL[1])}, sau đó ${pc(M.INFL[2])}`;
      case 'costs': { const p = M.piAt(M.U(s, 'costs')); return `lạm phát ${p.toFixed(1)}% (kì vọng ${M.LOAN.pe}%)
lãi suất thực ${M.LOAN.i}% − ${p.toFixed(1)}% = ${m1(M.realRate(p))}%`; }
      case 'real': { const k = M.realAt(M.U(s, 'real')).k; return `năm ${M.YEARS[k]}: danh nghĩa ${M.NOM[k].toFixed(1)}, chỉ số giảm phát ${M.DEFL[k]}
thực = ${M.NOM[k].toFixed(1)} ÷ ${M.DEFL[k]} × 100 = ${M.REAL[k]}`; }
      case 'cycle': { const t = M.cyT(M.U(s, 'cycle')); return `năm ${t.toFixed(1)}: ${M.phaseAt(t)}
chênh lệch ${sg(M.gapPct(t))}%   thất nghiệp ${M.ucyc(t).toFixed(1)}%`; }
    }
    return '';
  },
});
