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
      case 'open': { const y = at(s, M.OPEN.years); return `año ${y.toFixed(0)}: depositado ${money(M.openIn(y))}
saldo ${money(M.openBal(y))}`; }
      case 'save': { const m = Math.min(M.PAY.months, Math.floor(at(s, M.PAY.months, 0.03, 0.85) + 1e-6)); return `${money(M.PAY.net)} de pago neto − ${money(M.PAY.spend)} gastados = ${money(M.SAVE)} ahorrados
después de ${m} meses: ${money(M.SAVE * m)}`; }
      case 'interest': { const y = at(s, M.SI.years); return `año ${y.toFixed(0)}
simple ${m2(M.simple(M.SI.P, M.SI.r, y))}   compuesto ${m2(M.fv(M.SI.P, M.SI.r, 1, y))}`; }
      case 'apy': { const y = at(s, 24); return `año ${y.toFixed(0)}: ${M.DBL.map(r => `${pc(r, 0)} → ${money(1000 * (1 + r) ** y)}`).join('   ')}
6% de APR mensual = ${pc(M.APYS[2], 3)} de APY`; }
      case 'incent': return `aportar ${money(M.INC.contrib)}: pago neto −${money(M.INC_TAKE)}
ahorro +${money(M.INC_TOTAL)} (aporte equivalente ${money(M.INC_MATCH)})`;
      case 'barrier': { const y = at(s, M.LIFE.years); return `año ${y.toFixed(0)}: ingreso ${money(M.lifeInc(y))}
ahorrado: ${money(M.lifeInc(y) - M.lifeA(y))} (sigue el ritmo) o ${money(M.lifeInc(y) - M.lifeB(y))} (limitado)`; }
      case 'pestel': { const y = at(s, M.INF.years); return `año ${y.toFixed(0)}: saldo ${money(M.infNom(y))}
compra ${money(M.infReal(y))} en dólares de hoy`; }
      case 'plan': { const m = Math.floor(at(s, M.GOAL.months) + 1e-6); return `mes ${m}: ${money(M.goalBal(m), 2)} de ${money(M.GOAL.amt)}
depósito de ${m2(M.GOAL_DEP)} al mes`; }
      case 'vehicles': return `los intereses de un año menos comisiones
con ${money(M.VEH_BIG)}: el CD es el mejor; con ${money(M.VEH_SMALL)}: el mercado monetario pierde`;
      case 'access': { const p = M.SPOTS[M.turn(c, M.SPOTS.length).k]; return `${p.name}\n${p.ins ? "asegurado a nivel federal" : "no asegurado a nivel federal"}`; }
      case 'lend': return `${money(M.BANK.amt)} depositados al ${pc(M.BANK.dep, 0)}, prestados al ${pc(M.BANK.loan, 0)}
el banco paga ${money(M.BANK_PAYS)}, gana ${money(M.BANK_EARNS)}`;
      case 'secured': return `garantizado: ${M.KINDS.filter(k => k[2]).map(k => pc(k[1], 1)).join(', ')}
no garantizado: ${M.KINDS.filter(k => !k[2]).map(k => pc(k[1], 1)).join(', ')}`;
      case 'protect': return `APR ${pc(M.LOAN.apr, 2)}   cargo financiero ${m2(M.LOAN_INT)}
monto financiado ${m2(M.LOAN.P)}   total ${m2(M.LOAN_TOTAL)}`;
      case 'credit': { const sc = 300 + 549 * M.grow(c, 0.04, 0.8); return `puntaje ${Math.round(sc)}: APR ${pc(M.rateAt(sc), 0)}
préstamo de día de pago: ${pc(M.PAYDAY_APR, 0)} de APR`; }
      case 'score': { const [n, w] = M.FICO[M.turn(c, M.FICO.length).k]; return `${n}: ${pc(w, 0)}
puntaje FICO, 300–850`; }
      case 'loan': { const r = M.LS.rows[Math.max(0, Math.ceil(at(s, M.LOAN.n)) - 1)]; return `mes ${r.k}: ${m2(M.LOAN_PAY)} = ${m2(r.int)} de interés + ${m2(r.prin)} de principal
saldo ${m2(r.bal)}`; }
      case 'card': return `mínimo: ${M.CARD_MIN.months} meses, ${m2(M.CARD_MIN.interest)} de interés
${money(M.CARD.fixed)} al mes: ${M.CARD_FIX.months} meses, ${m2(M.CARD_FIX.interest)}`;
      case 'terms': return M.CAR_CASES.map(k => `${k.name}: ${m2(k.pay)} al mes`).join('\n');
    }
    return '';
  },
});
