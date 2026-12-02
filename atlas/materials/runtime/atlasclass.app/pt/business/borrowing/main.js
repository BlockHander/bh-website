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
      case 'open': { const y = at(s, M.OPEN.years); return `ano ${y.toFixed(0)}: depositado ${money(M.openIn(y))}
saldo ${money(M.openBal(y))}`; }
      case 'save': { const m = Math.min(M.PAY.months, Math.floor(at(s, M.PAY.months, 0.03, 0.85) + 1e-6)); return `${money(M.PAY.net)} de pagamento líquido − ${money(M.PAY.spend)} gastos = ${money(M.SAVE)} poupados
após ${m} meses: ${money(M.SAVE * m)}`; }
      case 'interest': { const y = at(s, M.SI.years); return `ano ${y.toFixed(0)}
simples ${m2(M.simple(M.SI.P, M.SI.r, y))}   composto ${m2(M.fv(M.SI.P, M.SI.r, 1, y))}`; }
      case 'apy': { const y = at(s, 24); return `ano ${y.toFixed(0)}: ${M.DBL.map(r => `${pc(r, 0)} → ${money(1000 * (1 + r) ** y)}`).join('   ')}
6% de APR mensal = ${pc(M.APYS[2], 3)} de APY`; }
      case 'incent': return `contribuir ${money(M.INC.contrib)}: salário líquido −${money(M.INC_TAKE)}
poupança +${money(M.INC_TOTAL)} (contrapartida ${money(M.INC_MATCH)})`;
      case 'barrier': { const y = at(s, M.LIFE.years); return `ano ${y.toFixed(0)}: renda ${money(M.lifeInc(y))}
poupado: ${money(M.lifeInc(y) - M.lifeA(y))} (acompanha) ou ${money(M.lifeInc(y) - M.lifeB(y))} (mantido)`; }
      case 'pestel': { const y = at(s, M.INF.years); return `ano ${y.toFixed(0)}: saldo ${money(M.infNom(y))}
compra ${money(M.infReal(y))} em dólares de hoje`; }
      case 'plan': { const m = Math.floor(at(s, M.GOAL.months) + 1e-6); return `mês ${m}: ${money(M.goalBal(m), 2)} de ${money(M.GOAL.amt)}
depósito de ${m2(M.GOAL_DEP)} por mês`; }
      case 'vehicles': return `os juros de um ano menos as tarifas
sobre ${money(M.VEH_BIG)}: o CD é o melhor; sobre ${money(M.VEH_SMALL)}: o mercado monetário perde`;
      case 'access': { const p = M.SPOTS[M.turn(c, M.SPOTS.length).k]; return `${p.name}\n${p.ins ? "segurado pelo governo federal" : "não segurado pelo governo federal"}`; }
      case 'lend': return `${money(M.BANK.amt)} depositados a ${pc(M.BANK.dep, 0)}, emprestados a ${pc(M.BANK.loan, 0)}
o banco paga ${money(M.BANK_PAYS)}, recebe ${money(M.BANK_EARNS)}`;
      case 'secured': return `com garantia: ${M.KINDS.filter(k => k[2]).map(k => pc(k[1], 1)).join(', ')}
sem garantia: ${M.KINDS.filter(k => !k[2]).map(k => pc(k[1], 1)).join(', ')}`;
      case 'protect': return `APR ${pc(M.LOAN.apr, 2)}   encargo financeiro ${m2(M.LOAN_INT)}
valor financiado ${m2(M.LOAN.P)}   total ${m2(M.LOAN_TOTAL)}`;
      case 'credit': { const sc = 300 + 549 * M.grow(c, 0.04, 0.8); return `pontuação ${Math.round(sc)}: APR ${pc(M.rateAt(sc), 0)}
payday loan: ${pc(M.PAYDAY_APR, 0)} de APR`; }
      case 'score': { const [n, w] = M.FICO[M.turn(c, M.FICO.length).k]; return `${n}: ${pc(w, 0)}
pontuação FICO, 300–850`; }
      case 'loan': { const r = M.LS.rows[Math.max(0, Math.ceil(at(s, M.LOAN.n)) - 1)]; return `mês ${r.k}: ${m2(M.LOAN_PAY)} = ${m2(r.int)} de juros + ${m2(r.prin)} de principal
saldo ${m2(r.bal)}`; }
      case 'card': return `mínimo: ${M.CARD_MIN.months} meses, ${m2(M.CARD_MIN.interest)} de juros
${money(M.CARD.fixed)} por mês: ${M.CARD_FIX.months} meses, ${m2(M.CARD_FIX.interest)}`;
      case 'terms': return M.CAR_CASES.map(k => `${k.name}: ${m2(k.pay)} por mês`).join('\n');
    }
    return '';
  },
});
