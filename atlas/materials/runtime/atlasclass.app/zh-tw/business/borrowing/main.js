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
      case 'open': { const y = at(s, M.OPEN.years); return `第 ${y.toFixed(0)} 年:存入 ${money(M.openIn(y))}
餘額 ${money(M.openBal(y))}`; }
      case 'save': { const m = Math.min(M.PAY.months, Math.floor(at(s, M.PAY.months, 0.03, 0.85) + 1e-6)); return `${money(M.PAY.net)} 淨薪資 − ${money(M.PAY.spend)} 支出 = ${money(M.SAVE)} 儲蓄
${m} 個月後:${money(M.SAVE * m)}`; }
      case 'interest': { const y = at(s, M.SI.years); return `第 ${y.toFixed(0)} 年
單利 ${m2(M.simple(M.SI.P, M.SI.r, y))}   複利 ${m2(M.fv(M.SI.P, M.SI.r, 1, y))}`; }
      case 'apy': { const y = at(s, 24); return `第 ${y.toFixed(0)} 年:${M.DBL.map(r => `${pc(r, 0)} → ${money(1000 * (1 + r) ** y)}`).join('   ')}
6% APR 按月複利 = ${pc(M.APYS[2], 3)} APY`; }
      case 'incent': return `提撥 ${money(M.INC.contrib)}:實領 −${money(M.INC_TAKE)}
儲蓄 +${money(M.INC_TOTAL)}(配比 ${money(M.INC_MATCH)})`;
      case 'barrier': { const y = at(s, M.LIFE.years); return `第 ${y.toFixed(0)} 年:收入 ${money(M.lifeInc(y))}
存下:${money(M.lifeInc(y) - M.lifeA(y))}(支出跟上)或 ${money(M.lifeInc(y) - M.lifeB(y))}(受控制)`; }
      case 'pestel': { const y = at(s, M.INF.years); return `第 ${y.toFixed(0)} 年:餘額 ${money(M.infNom(y))}
相當於今日的 ${money(M.infReal(y))} 的購買力`; }
      case 'plan': { const m = Math.floor(at(s, M.GOAL.months) + 1e-6); return `第 ${m} 月:${money(M.GOAL.amt)} 中的 ${money(M.goalBal(m), 2)}
每月存款 ${m2(M.GOAL_DEP)}`; }
      case 'vehicles': return `一年的利息扣除費用
${money(M.VEH_BIG)} 時:定存單最佳;${money(M.VEH_SMALL)} 時:貨幣市場帳戶虧損`;
      case 'access': { const p = M.SPOTS[M.turn(c, M.SPOTS.length).k]; return `${p.name}\n${p.ins ? "有聯邦保險" : "沒有聯邦保險"}`; }
      case 'lend': return `${money(M.BANK.amt)} 以 ${pc(M.BANK.dep, 0)} 存入,以 ${pc(M.BANK.loan, 0)} 貸出
銀行付 ${money(M.BANK_PAYS)},賺 ${money(M.BANK_EARNS)}`;
      case 'secured': return `有擔保:${M.KINDS.filter(k => k[2]).map(k => pc(k[1], 1)).join(', ')}
無擔保:${M.KINDS.filter(k => !k[2]).map(k => pc(k[1], 1)).join(', ')}`;
      case 'protect': return `APR ${pc(M.LOAN.apr, 2)}   融資費用 ${m2(M.LOAN_INT)}
融資金額 ${m2(M.LOAN.P)}   總計 ${m2(M.LOAN_TOTAL)}`;
      case 'credit': { const sc = 300 + 549 * M.grow(c, 0.04, 0.8); return `分數 ${Math.round(sc)}:APR ${pc(M.rateAt(sc), 0)}
發薪日貸款:APR ${pc(M.PAYDAY_APR, 0)}`; }
      case 'score': { const [n, w] = M.FICO[M.turn(c, M.FICO.length).k]; return `${n}:${pc(w, 0)}
FICO 分數,300–850`; }
      case 'loan': { const r = M.LS.rows[Math.max(0, Math.ceil(at(s, M.LOAN.n)) - 1)]; return `第 ${r.k} 月:${m2(M.LOAN_PAY)} = ${m2(r.int)} 利息 + ${m2(r.prin)} 本金
餘額 ${m2(r.bal)}`; }
      case 'card': return `最低還款額:${M.CARD_MIN.months} 個月,利息 ${m2(M.CARD_MIN.interest)}
每月 ${money(M.CARD.fixed)}:${M.CARD_FIX.months} 個月,${m2(M.CARD_FIX.interest)}`;
      case 'terms': return M.CAR_CASES.map(k => `${k.name}:每月 ${m2(k.pay)}`).join('\n');
    }
    return '';
  },
});
