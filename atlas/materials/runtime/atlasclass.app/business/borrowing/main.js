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
      case 'open': { const y = at(s, M.OPEN.years); return `year ${y.toFixed(0)}: deposited ${money(M.openIn(y))}\nbalance ${money(M.openBal(y))}`; }
      case 'save': { const m = Math.min(M.PAY.months, Math.floor(at(s, M.PAY.months, 0.03, 0.85) + 1e-6)); return `${money(M.PAY.net)} net pay − ${money(M.PAY.spend)} spent = ${money(M.SAVE)} saved\nafter ${m} months: ${money(M.SAVE * m)}`; }
      case 'interest': { const y = at(s, M.SI.years); return `year ${y.toFixed(0)}\nsimple ${m2(M.simple(M.SI.P, M.SI.r, y))}   compound ${m2(M.fv(M.SI.P, M.SI.r, 1, y))}`; }
      case 'apy': { const y = at(s, 24); return `year ${y.toFixed(0)}: ${M.DBL.map(r => `${pc(r, 0)} → ${money(1000 * (1 + r) ** y)}`).join('   ')}\n6% APR monthly = ${pc(M.APYS[2], 3)} APY`; }
      case 'incent': return `contribute ${money(M.INC.contrib)}: take-home −${money(M.INC_TAKE)}\nsavings +${money(M.INC_TOTAL)} (match ${money(M.INC_MATCH)})`;
      case 'barrier': { const y = at(s, M.LIFE.years); return `year ${y.toFixed(0)}: income ${money(M.lifeInc(y))}\nsaved: ${money(M.lifeInc(y) - M.lifeA(y))} (keeps pace) or ${money(M.lifeInc(y) - M.lifeB(y))} (held)`; }
      case 'pestel': { const y = at(s, M.INF.years); return `year ${y.toFixed(0)}: balance ${money(M.infNom(y))}\nbuys ${money(M.infReal(y))} in today’s dollars`; }
      case 'plan': { const m = Math.floor(at(s, M.GOAL.months) + 1e-6); return `month ${m}: ${money(M.goalBal(m), 2)} of ${money(M.GOAL.amt)}\ndeposit ${m2(M.GOAL_DEP)} a month`; }
      case 'vehicles': return `a year’s interest less fees\non ${money(M.VEH_BIG)}: CD best; on ${money(M.VEH_SMALL)}: money market loses`;
      case 'access': { const p = M.SPOTS[M.turn(c, M.SPOTS.length).k]; return `${p.name}\n${p.ins ? 'federally insured' : 'not federally insured'}`; }
      case 'lend': return `${money(M.BANK.amt)} deposited at ${pc(M.BANK.dep, 0)}, lent at ${pc(M.BANK.loan, 0)}\nbank pays ${money(M.BANK_PAYS)}, earns ${money(M.BANK_EARNS)}`;
      case 'secured': return `secured: ${M.KINDS.filter(k => k[2]).map(k => pc(k[1], 1)).join(', ')}\nunsecured: ${M.KINDS.filter(k => !k[2]).map(k => pc(k[1], 1)).join(', ')}`;
      case 'protect': return `APR ${pc(M.LOAN.apr, 2)}   finance charge ${m2(M.LOAN_INT)}\namount financed ${m2(M.LOAN.P)}   total ${m2(M.LOAN_TOTAL)}`;
      case 'credit': { const sc = 300 + 549 * M.grow(c, 0.04, 0.8); return `score ${Math.round(sc)}: APR ${pc(M.rateAt(sc), 0)}\npayday loan: ${pc(M.PAYDAY_APR, 0)} APR`; }
      case 'score': { const [n, w] = M.FICO[M.turn(c, M.FICO.length).k]; return `${n}: ${pc(w, 0)}\nFICO score, 300–850`; }
      case 'loan': { const r = M.LS.rows[Math.max(0, Math.ceil(at(s, M.LOAN.n)) - 1)]; return `month ${r.k}: ${m2(M.LOAN_PAY)} = ${m2(r.int)} interest + ${m2(r.prin)} principal\nbalance ${m2(r.bal)}`; }
      case 'card': return `minimum: ${M.CARD_MIN.months} months, ${m2(M.CARD_MIN.interest)} interest\n${money(M.CARD.fixed)} a month: ${M.CARD_FIX.months} months, ${m2(M.CARD_FIX.interest)}`;
      case 'terms': return M.CAR_CASES.map(k => `${k.name}: ${m2(k.pay)} a month`).join('\n');
    }
    return '';
  },
});
