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
      case 'taxes': { const t = M.TAXES[M.taxesAt(c('taxes')).k]; return `${t.name}: on ${t.on}\n${t.who}`; }
      case 'fica': return `employee ${pc(M.FICA_EMP, 2)} + employer ${pc(M.FICA_EMP, 2)}\nself-employed ${pc(M.FICA_SELF)}`;
      case 'brackets': { const x = M.brX(c('brackets')); return `taxable income ${usd0(x)}   tax ${usd0(M.taxOn(x))}\nmarginal ${pc(M.marginal(x), 0)}   average ${pc(M.avgRate(x))}`; }
      case 'credits': { const e = M.crAt(c('credits')); return e.half ? `credit: tax ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR_CRED * e.k)}\n= ${usd0(M.taxOn(M.CR.x) - M.CR_CRED * e.k)}` : `deduction: taxable income ${usd0(M.CR.x - M.CR.amt * e.d)}\ntax ${usd0(M.taxOn(M.CR.x - M.CR.amt * e.d))}`; }
      case 'stub': return `gross ${usd(M.GROSS)} − pretax ${usd(M.VOLUNTARY)} − taxes ${usd(M.MANDATORY)}\nnet ${usd(M.NET)}`;
      case 'budget': return `net ${usd(M.MONTH_NET)} a month\nneeds ${usd0(M.NEEDS)}   wants ${usd0(M.WANTS)}   save ${usd(M.SAVE)}`;
      case 'pool': { const p = M.poolAt(c('pool')), on = 1 - p.off; return `pool ${usd0((M.POOL_IN * p.pay - M.POOL_OUT * p.claim) * on)}\nexpected loss ${usd0(M.EXP_LOSS)} a driver; premium ${usd0(M.POOL.premium)}`; }
      case 'policies': { const p = M.POLICIES[M.polAt(c('policies')).k]; return `${p.name}: covers ${M.RISKS.filter((_, j) => p.covers[j]).map(r => r[0]).join(', ')}\n${p.note}`; }
      case 'deduct': { const L = M.dedL(c('deduct')); return `bills ${usd0(L)}\nlow deductible ${usd0(M.planCost(M.PLANS[0], L))}   high ${usd0(M.planCost(M.PLANS[1], L))}`; }
      case 'fraud': return `borrow ${usd0(M.LOAN.amt)} for ${M.LOAN.days} days\npayday fee ${usd0(M.LOANS[2].fee)} = ${pc(M.PAYDAY_APR, 0)} a year`;
      case 'house': { const r = M.mortRate(c('house')); return `${usd0(M.LOAN_AMT)} at ${pc(r, 2)}\n30 years ${usd0(M.payment(M.LOAN_AMT, r, 30))}   15 years ${usd0(M.payment(M.LOAN_AMT, r, 15))} a month`; }
      case 'retire': return `income ${usd0(M.RET_TOTAL)} a month\nspending ${usd0(M.RET_NEED)}`;
      case 'assets': { const a = M.ASSETS[M.assetAt(c('assets')).k]; return `${a.name}: ${a.insured ? 'insured' : `risk ±${a.risk} points`}\nexpected return ${a.ret}% (illustrative)`; }
      case 'compound': { const a = M.cmpAge(c('compound')); return `age ${Math.floor(a)}\n${M.SAVERS.map(sv => `${sv.name} ${usd0(M.balance(sv, a))}`).join('   ')}`; }
      case 'drag': { const t = M.dragT(c('drag')); return `year ${t.toFixed(0)}: nominal ${usd0(M.growNom(t))}\nafter fees ${usd0(M.growFee(t))}   real ${usd0(M.growReal(t))}`; }
      case 'mix': { const t = M.mixT(c('mix')); return `year ${t.toFixed(1)}\nstocks ${usd0(M.valAt(0, t))}   bonds ${usd0(M.valAt(1, t))}   mix ${usd0(M.valAt(2, t))}`; }
    }
    return '';
  },
});
