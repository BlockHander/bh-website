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
      case 'taxes': { const t = M.TAXES[M.taxesAt(c('taxes')).k]; return `${t.name}: en ${t.on}
${t.who}`; }
      case 'fica': return `empleado ${pc(M.FICA_EMP, 2)} + empleador ${pc(M.FICA_EMP, 2)}
trabajador independiente ${pc(M.FICA_SELF)}`;
      case 'brackets': { const x = M.brX(c('brackets')); return `ingreso gravable ${usd0(x)}   impuesto ${usd0(M.taxOn(x))}
marginal ${pc(M.marginal(x), 0)}   promedio ${pc(M.avgRate(x))}`; }
      case 'credits': { const e = M.crAt(c('credits')); return e.half ? `crédito: impuesto ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR_CRED * e.k)}
= ${usd0(M.taxOn(M.CR.x) - M.CR_CRED * e.k)}` : `deducción: ingreso gravable ${usd0(M.CR.x - M.CR.amt * e.d)}
impuesto ${usd0(M.taxOn(M.CR.x - M.CR.amt * e.d))}`; }
      case 'stub': return `bruto ${usd(M.GROSS)} − antes de impuestos ${usd(M.VOLUNTARY)} − impuestos ${usd(M.MANDATORY)}
neto ${usd(M.NET)}`;
      case 'budget': return `neto ${usd(M.MONTH_NET)} al mes
necesidades ${usd0(M.NEEDS)}   deseos ${usd0(M.WANTS)}   ahorro ${usd(M.SAVE)}`;
      case 'pool': { const p = M.poolAt(c('pool')), on = 1 - p.off; return `grupo ${usd0((M.POOL_IN * p.pay - M.POOL_OUT * p.claim) * on)}
pérdida esperada ${usd0(M.EXP_LOSS)} por conductor; prima ${usd0(M.POOL.premium)}`; }
      case 'policies': { const p = M.POLICIES[M.polAt(c('policies')).k]; return `${p.name}: cubre ${M.RISKS.filter((_, j) => p.covers[j]).map(r => r[0]).join(', ')}
${p.note}`; }
      case 'deduct': { const L = M.dedL(c('deduct')); return `facturas ${usd0(L)}
deducible bajo ${usd0(M.planCost(M.PLANS[0], L))}   alto ${usd0(M.planCost(M.PLANS[1], L))}`; }
      case 'fraud': return `pedir prestados ${usd0(M.LOAN.amt)} por ${M.LOAN.days} días
comisión del día de pago ${usd0(M.LOANS[2].fee)} = ${pc(M.PAYDAY_APR, 0)} al año`;
      case 'house': { const r = M.mortRate(c('house')); return `${usd0(M.LOAN_AMT)} al ${pc(r, 2)}
30 años ${usd0(M.payment(M.LOAN_AMT, r, 30))}   15 años ${usd0(M.payment(M.LOAN_AMT, r, 15))} al mes`; }
      case 'retire': return `ingreso ${usd0(M.RET_TOTAL)} al mes
gastos ${usd0(M.RET_NEED)}`;
      case 'assets': { const a = M.ASSETS[M.assetAt(c('assets')).k]; return `${a.name}: ${a.insured ? 'insured' : `riesgo ±${a.risk} puntos`}
rendimiento esperado ${a.ret}% (ilustrativo)`; }
      case 'compound': { const a = M.cmpAge(c('compound')); return `age ${Math.floor(a)}\n${M.SAVERS.map(sv => `${sv.name} ${usd0(M.balance(sv, a))}`).join('   ')}`; }
      case 'drag': { const t = M.dragT(c('drag')); return `año ${t.toFixed(0)}: nominal ${usd0(M.growNom(t))}
después de comisiones ${usd0(M.growFee(t))}   real ${usd0(M.growReal(t))}`; }
      case 'mix': { const t = M.mixT(c('mix')); return `año ${t.toFixed(1)}
acciones ${usd0(M.valAt(0, t))}   bonos ${usd0(M.valAt(1, t))}   mezcla ${usd0(M.valAt(2, t))}`; }
    }
    return '';
  },
});
