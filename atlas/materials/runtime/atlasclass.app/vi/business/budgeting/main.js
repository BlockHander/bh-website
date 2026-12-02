// Chapter 6 of AP Business with Personal Finance: personal goals, budgeting, and investing (Unit 5), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const usd = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd0 = v => '$' + Math.round(v).toLocaleString('en-US');
const pc = (v, n = 1) => `${+(v * 100).toFixed(n)}%`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = k => M.clk(s, k);
    switch (page.scene) {
      case 'taxes': { const t = M.TAXES[M.taxesAt(c('taxes')).k]; return `${t.name}: trên ${t.on}
${t.who}`; }
      case 'fica': return `người làm công ${pc(M.FICA_EMP, 2)} + người sử dụng lao động ${pc(M.FICA_EMP, 2)}
tự làm chủ ${pc(M.FICA_SELF)}`;
      case 'brackets': { const x = M.brX(c('brackets')); return `thu nhập chịu thuế ${usd0(x)}   thuế ${usd0(M.taxOn(x))}
biên ${pc(M.marginal(x), 0)}   trung bình ${pc(M.avgRate(x))}`; }
      case 'credits': { const e = M.crAt(c('credits')); return e.half ? `tín dụng thuế: thuế ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR_CRED * e.k)}
= ${usd0(M.taxOn(M.CR.x) - M.CR_CRED * e.k)}` : `khấu trừ: thu nhập chịu thuế ${usd0(M.CR.x - M.CR.amt * e.d)}
thuế ${usd0(M.taxOn(M.CR.x - M.CR.amt * e.d))}`; }
      case 'stub': return `gộp ${usd(M.GROSS)} − trước thuế ${usd(M.VOLUNTARY)} − thuế ${usd(M.MANDATORY)}
thực nhận ${usd(M.NET)}`;
      case 'budget': return `thực nhận ${usd(M.MONTH_NET)} một tháng
thiết yếu ${usd0(M.NEEDS)}   mong muốn ${usd0(M.WANTS)}   tiết kiệm ${usd(M.SAVE)}`;
      case 'pool': { const p = M.poolAt(c('pool')), on = 1 - p.off; return `nhóm ${usd0((M.POOL_IN * p.pay - M.POOL_OUT * p.claim) * on)}
tổn thất kỳ vọng ${usd0(M.EXP_LOSS)} mỗi tài xế; phí bảo hiểm ${usd0(M.POOL.premium)}`; }
      case 'policies': { const p = M.POLICIES[M.polAt(c('policies')).k]; return `${p.name}: bao phủ ${M.RISKS.filter((_, j) => p.covers[j]).map(r => r[0]).join(', ')}
${p.note}`; }
      case 'deduct': { const L = M.dedL(c('deduct')); return `hóa đơn ${usd0(L)}
khấu trừ thấp ${usd0(M.planCost(M.PLANS[0], L))}   cao ${usd0(M.planCost(M.PLANS[1], L))}`; }
      case 'fraud': return `vay ${usd0(M.LOAN.amt)} trong ${M.LOAN.days} ngày
phí ngày lương ${usd0(M.LOANS[2].fee)} = ${pc(M.PAYDAY_APR, 0)} một năm`;
      case 'house': { const r = M.mortRate(c('house')); return `${usd0(M.LOAN_AMT)} ở mức ${pc(r, 2)}
30 năm ${usd0(M.payment(M.LOAN_AMT, r, 30))}   15 năm ${usd0(M.payment(M.LOAN_AMT, r, 15))} một tháng`; }
      case 'retire': return `thu nhập ${usd0(M.RET_TOTAL)} một tháng
chi tiêu ${usd0(M.RET_NEED)}`;
      case 'assets': { const a = M.ASSETS[M.assetAt(c('assets')).k]; return `${a.name}: ${a.insured ? 'insured' : `rủi ro ±${a.risk} điểm`}
lợi suất kỳ vọng ${a.ret}% (minh họa)`; }
      case 'compound': { const a = M.cmpAge(c('compound')); return `age ${Math.floor(a)}\n${M.SAVERS.map(sv => `${sv.name} ${usd0(M.balance(sv, a))}`).join('   ')}`; }
      case 'drag': { const t = M.dragT(c('drag')); return `năm ${t.toFixed(0)}: danh nghĩa ${usd0(M.growNom(t))}
sau phí ${usd0(M.growFee(t))}   thực ${usd0(M.growReal(t))}`; }
      case 'mix': { const t = M.mixT(c('mix')); return `năm ${t.toFixed(1)}
cổ phiếu ${usd0(M.valAt(0, t))}   trái phiếu ${usd0(M.valAt(1, t))}   danh mục ${usd0(M.valAt(2, t))}`; }
    }
    return '';
  },
});
