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
      case 'open': { const y = at(s, M.OPEN.years); return `第 ${y.toFixed(0)} 年：存入 ${money(M.openIn(y))}
余额 ${money(M.openBal(y))}`; }
      case 'save': { const m = Math.min(M.PAY.months, Math.floor(at(s, M.PAY.months, 0.03, 0.85) + 1e-6)); return `${money(M.PAY.net)} 净收入 − ${money(M.PAY.spend)} 花费 = ${money(M.SAVE)} 储蓄
${m} 个月后：${money(M.SAVE * m)}`; }
      case 'interest': { const y = at(s, M.SI.years); return `第 ${y.toFixed(0)} 年
单利 ${m2(M.simple(M.SI.P, M.SI.r, y))}   复利 ${m2(M.fv(M.SI.P, M.SI.r, 1, y))}`; }
      case 'apy': { const y = at(s, 24); return `第 ${y.toFixed(0)} 年：${M.DBL.map(r => `${pc(r, 0)} → ${money(1000 * (1 + r) ** y)}`).join('   ')}
6% APR 按月复利 = ${pc(M.APYS[2], 3)} APY`; }
      case 'incent': return `缴款 ${money(M.INC.contrib)}：实发工资 −${money(M.INC_TAKE)}
储蓄 +${money(M.INC_TOTAL)}（配套 ${money(M.INC_MATCH)}）`;
      case 'barrier': { const y = at(s, M.LIFE.years); return `第 ${y.toFixed(0)} 年：收入 ${money(M.lifeInc(y))}
储蓄：${money(M.lifeInc(y) - M.lifeA(y))}（同步增长）或 ${money(M.lifeInc(y) - M.lifeB(y))}（受控）`; }
      case 'pestel': { const y = at(s, M.INF.years); return `第 ${y.toFixed(0)} 年：余额 ${money(M.infNom(y))}
相当于今天 ${money(M.infReal(y))} 的购买力`; }
      case 'plan': { const m = Math.floor(at(s, M.GOAL.months) + 1e-6); return `第 ${m} 个月：${money(M.GOAL.amt)} 中的 ${money(M.goalBal(m), 2)}
每月存款 ${m2(M.GOAL_DEP)}`; }
      case 'vehicles': return `一年的利息减去费用
${money(M.VEH_BIG)} 时：定期存单最好；${money(M.VEH_SMALL)} 时：货币市场账户吃亏`;
      case 'access': { const p = M.SPOTS[M.turn(c, M.SPOTS.length).k]; return `${p.name}\n${p.ins ? "有联邦保险" : "没有联邦保险"}`; }
      case 'lend': return `存入 ${money(M.BANK.amt)}，利率 ${pc(M.BANK.dep, 0)}，以 ${pc(M.BANK.loan, 0)} 贷出
银行付出 ${money(M.BANK_PAYS)}，赚得 ${money(M.BANK_EARNS)}`;
      case 'secured': return `有担保：${M.KINDS.filter(k => k[2]).map(k => pc(k[1], 1)).join(', ')}
无担保：${M.KINDS.filter(k => !k[2]).map(k => pc(k[1], 1)).join(', ')}`;
      case 'protect': return `APR ${pc(M.LOAN.apr, 2)}   融资费用 ${m2(M.LOAN_INT)}
融资金额 ${m2(M.LOAN.P)}   合计 ${m2(M.LOAN_TOTAL)}`;
      case 'credit': { const sc = 300 + 549 * M.grow(c, 0.04, 0.8); return `分数 ${Math.round(sc)}：APR ${pc(M.rateAt(sc), 0)}
发薪日贷款：APR ${pc(M.PAYDAY_APR, 0)}`; }
      case 'score': { const [n, w] = M.FICO[M.turn(c, M.FICO.length).k]; return `${n}：${pc(w, 0)}
FICO 分数，300–850`; }
      case 'loan': { const r = M.LS.rows[Math.max(0, Math.ceil(at(s, M.LOAN.n)) - 1)]; return `第 ${r.k} 个月：${m2(M.LOAN_PAY)} = ${m2(r.int)} 利息 + ${m2(r.prin)} 本金
余额 ${m2(r.bal)}`; }
      case 'card': return `最低还款额：${M.CARD_MIN.months} 个月，利息 ${m2(M.CARD_MIN.interest)}
每月 ${money(M.CARD.fixed)}：${M.CARD_FIX.months} 个月，${m2(M.CARD_FIX.interest)}`;
      case 'terms': return M.CAR_CASES.map(k => `${k.name}：每月 ${m2(k.pay)}`).join('\n');
    }
    return '';
  },
});
