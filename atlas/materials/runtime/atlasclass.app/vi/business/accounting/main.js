// Chapter 4 of AP Business with Personal Finance: business finance and accounting (Unit 3, Part 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const $ = v => (v < -0.5 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
const pc = (v, n = 1) => `${(v * 100).toFixed(n)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s);
    switch (page.scene) {
      case 'cover': return `${M.NAME}, Năm 2 (giả định)
lợi nhuận ròng ${$(M.Y2.net)}   thay đổi tiền mặt ${$(M.CF2.net)}`;
      case 'ledger': { const [A, L, E] = M.LEDGER[M.txNow(c).k]; return `tài sản ${$(A)}
= nợ phải trả ${$(L)} + vốn chủ sở hữu ${$(E)}`; }
      case 'depts': return "kế toán ghi nhận và lập báo cáo\ntài chính phân tích và đề xuất";
      case 'startup': return `một lần ${$(M.ONE_TIME)} + ban đầu ${$(M.INITIAL)}
chi phí khởi sự ${$(M.STARTUP_TOTAL)}`;
      case 'costs': { const q = Math.round(M.qAt(c)); return `${q} chiếc cốc: cố định ${$(M.FIXED)} + biến đổi ${$(q * M.VC)}
tổng chi phí ${$(M.tc(q))}`; }
      case 'breakeven': { const q = Math.round(M.qAt(c)), p = M.tr(q) - M.tc(q); return `${q} chiếc cốc: doanh thu ${$(M.tr(q))}, chi phí ${$(M.tc(q))}
${p < 0 ? 'loss' : 'profit'} ${$(Math.abs(p))}   hòa vốn ${M.BE} chiếc cốc`; }
      case 'capital': return `cần ${$(M.NEED)}
đã huy động ${$(M.OWNER)} + ${$(M.INVESTOR)} + ${$(M.LOAN)}`;
      case 'returns': { const m = M.monthAt(c); return `tháng ${m.toFixed(1)}: $${M.priceAt(m).toFixed(2)}
tỷ suất sinh lời (${'$' + M.SHARE.div.toFixed(2)} + $${M.SHARE.gain.toFixed(2)}) ÷ $${M.SHARE.buy.toFixed(2)} = ${pc(M.SHARE.ret)}`; }
      case 'pitch': return `${$(M.INVESTOR)} cho ${pc(M.STAKE, 0)}
định giá ${$(M.POST)}`;
      case 'income': { const y = M.yearNow(c).k ? M.Y2 : M.Y1; return `Năm ${M.yearNow(c).k + 1}: doanh thu ${$(y.rev)}
lợi nhuận ròng ${$(y.net)} (${pc(y.npm)} doanh thu)`; }
      case 'margins': return `gộp ${pc(M.Y1.gpm)} → ${pc(M.Y2.gpm)}   hoạt động ${pc(M.Y1.opm)} → ${pc(M.Y2.opm)}
ròng ${pc(M.Y1.npm)} → ${pc(M.Y2.npm)}`;
      case 'plan': return `Dự kiến Năm 3: doanh thu ${$(M.Y3.rev)}
lợi nhuận ròng ${$(M.Y3.net)}`;
      case 'balance': { const b = M.yearNow(c).k ? M.BS2 : M.BS1; return `tài sản ${$(b.A)}
= nợ phải trả ${$(b.L)} + vốn chủ sở hữu ${$(b.EQ)}`; }
      case 'wc': { const [n, a, l] = M.WC_CASES[M.turn(c, 3).k]; return `${n}
vốn lưu động ${$(a)} − ${$(l)} = ${$(a - l)}`; }
      case 'networth': return `tài sản ${$(M.HH.A)} − nợ phải trả ${$(M.HH.L)}
giá trị ròng ${$(M.HH.NW)}`;
      case 'cash': return `${$(M.CASH1)} + ${$(M.CF2.operating)} − ${$(-M.CF2.investing)} − ${$(-M.CF2.financing)}\n= ${$(M.CASH2)}`;
      case 'bridge': return `lợi nhuận ròng ${$(M.Y2.net)}
thay đổi tiền mặt ${$(M.CF2.net)}`;
      case 'ethics': { const f = M.fakeAt(c); return `lợi nhuận thật ${$(M.Y2.net)}
đã báo cáo ${$(M.Y2.net + (M.COOKED.net - M.Y2.net) * f)}`; }
    }
    return '';
  },
});
