// Chapter 3: personal saving and borrowing (Unit 3, Part 1), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { money, pc } = M, m2 = v => money(v, 2);
const at = (s, n, a = 0.04, b = 0.8) => n * M.grow(M.clk(s), a, b);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s);
    switch (page.scene) {
      case 'open': { const y = at(s, M.OPEN.years); return `năm ${y.toFixed(0)}: đã gửi ${money(M.openIn(y))}
số dư ${money(M.openBal(y))}`; }
      case 'save': { const m = Math.min(M.PAY.months, Math.floor(at(s, M.PAY.months, 0.03, 0.85) + 1e-6)); return `${money(M.PAY.net)} lương thực nhận − ${money(M.PAY.spend)} đã chi = ${money(M.SAVE)} đã tiết kiệm
sau ${m} tháng: ${money(M.SAVE * m)}`; }
      case 'interest': { const y = at(s, M.SI.years); return `năm ${y.toFixed(0)}
lãi đơn ${m2(M.simple(M.SI.P, M.SI.r, y))}   lãi kép ${m2(M.fv(M.SI.P, M.SI.r, 1, y))}`; }
      case 'apy': { const y = at(s, 24); return `năm ${y.toFixed(0)}: ${M.DBL.map(r => `${pc(r, 0)} → ${money(1000 * (1 + r) ** y)}`).join('   ')}
APR 6% ghép hằng tháng = ${pc(M.APYS[2], 3)} APY`; }
      case 'incent': return `đóng góp ${money(M.INC.contrib)}: lương thực lĩnh −${money(M.INC_TAKE)}
tiết kiệm +${money(M.INC_TOTAL)} (tương ứng ${money(M.INC_MATCH)})`;
      case 'barrier': { const y = at(s, M.LIFE.years); return `năm ${y.toFixed(0)}: thu nhập ${money(M.lifeInc(y))}
đã tiết kiệm: ${money(M.lifeInc(y) - M.lifeA(y))} (theo kịp) hoặc ${money(M.lifeInc(y) - M.lifeB(y))} (giữ nguyên)`; }
      case 'pestel': { const y = at(s, M.INF.years); return `năm ${y.toFixed(0)}: số dư ${money(M.infNom(y))}
mua được ${money(M.infReal(y))} theo đô la hôm nay`; }
      case 'plan': { const m = Math.floor(at(s, M.GOAL.months) + 1e-6); return `tháng ${m}: ${money(M.goalBal(m), 2)} trên ${money(M.GOAL.amt)}
gửi ${m2(M.GOAL_DEP)} một tháng`; }
      case 'vehicles': return `lãi một năm trừ phí
trên ${money(M.VEH_BIG)}: CD tốt nhất; trên ${money(M.VEH_SMALL)}: thị trường tiền tệ lỗ`;
      case 'access': { const p = M.SPOTS[M.turn(c, M.SPOTS.length).k]; return `${p.name}\n${p.ins ? "được bảo hiểm liên bang" : "không được bảo hiểm liên bang"}`; }
      case 'lend': return `${money(M.BANK.amt)} được gửi ở mức ${pc(M.BANK.dep, 0)}, cho vay ở mức ${pc(M.BANK.loan, 0)}
ngân hàng trả ${money(M.BANK_PAYS)}, thu ${money(M.BANK_EARNS)}`;
      case 'secured': return `có bảo đảm: ${M.KINDS.filter(k => k[2]).map(k => pc(k[1], 1)).join(', ')}
không có bảo đảm: ${M.KINDS.filter(k => !k[2]).map(k => pc(k[1], 1)).join(', ')}`;
      case 'protect': return `APR ${pc(M.LOAN.apr, 2)}   phí tài chính ${m2(M.LOAN_INT)}
số tiền được tài trợ ${m2(M.LOAN.P)}   tổng ${m2(M.LOAN_TOTAL)}`;
      case 'credit': { const sc = 300 + 549 * M.grow(c, 0.04, 0.8); return `điểm ${Math.round(sc)}: APR ${pc(M.rateAt(sc), 0)}
vay ngắn hạn chờ lương: ${pc(M.PAYDAY_APR, 0)} APR`; }
      case 'score': { const [n, w] = M.FICO[M.turn(c, M.FICO.length).k]; return `${n}: ${pc(w, 0)}
điểm FICO, 300–850`; }
      case 'loan': { const r = M.LS.rows[Math.max(0, Math.ceil(at(s, M.LOAN.n)) - 1)]; return `tháng ${r.k}: ${m2(M.LOAN_PAY)} = ${m2(r.int)} lãi + ${m2(r.prin)} gốc
số dư ${m2(r.bal)}`; }
      case 'card': return `tối thiểu: ${M.CARD_MIN.months} tháng, ${m2(M.CARD_MIN.interest)} lãi
${money(M.CARD.fixed)} một tháng: ${M.CARD_FIX.months} tháng, ${m2(M.CARD_FIX.interest)}`;
      case 'terms': return M.CAR_CASES.map(k => `${k.name}: ${m2(k.pay)} một tháng`).join('\n');
    }
    return '';
  },
});
