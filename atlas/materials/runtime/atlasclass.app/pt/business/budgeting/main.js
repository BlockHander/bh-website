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
      case 'taxes': { const t = M.TAXES[M.taxesAt(c('taxes')).k]; return `${t.name}: sobre ${t.on}
${t.who}`; }
      case 'fica': return `empregado ${pc(M.FICA_EMP, 2)} + empregador ${pc(M.FICA_EMP, 2)}
autônomo ${pc(M.FICA_SELF)}`;
      case 'brackets': { const x = M.brX(c('brackets')); return `renda tributável ${usd0(x)}   imposto ${usd0(M.taxOn(x))}
marginal ${pc(M.marginal(x), 0)}   média ${pc(M.avgRate(x))}`; }
      case 'credits': { const e = M.crAt(c('credits')); return e.half ? `crédito: imposto ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR_CRED * e.k)}
= ${usd0(M.taxOn(M.CR.x) - M.CR_CRED * e.k)}` : `dedução: renda tributável ${usd0(M.CR.x - M.CR.amt * e.d)}
imposto ${usd0(M.taxOn(M.CR.x - M.CR.amt * e.d))}`; }
      case 'stub': return `bruto ${usd(M.GROSS)} − antes do imposto ${usd(M.VOLUNTARY)} − impostos ${usd(M.MANDATORY)}
líquido ${usd(M.NET)}`;
      case 'budget': return `líquido ${usd(M.MONTH_NET)} por mês
necessidades ${usd0(M.NEEDS)}   desejos ${usd0(M.WANTS)}   poupança ${usd(M.SAVE)}`;
      case 'pool': { const p = M.poolAt(c('pool')), on = 1 - p.off; return `grupo ${usd0((M.POOL_IN * p.pay - M.POOL_OUT * p.claim) * on)}
perda esperada ${usd0(M.EXP_LOSS)} por motorista; prêmio ${usd0(M.POOL.premium)}`; }
      case 'policies': { const p = M.POLICIES[M.polAt(c('policies')).k]; return `${p.name}: cobre ${M.RISKS.filter((_, j) => p.covers[j]).map(r => r[0]).join(', ')}
${p.note}`; }
      case 'deduct': { const L = M.dedL(c('deduct')); return `contas ${usd0(L)}
franquia baixa ${usd0(M.planCost(M.PLANS[0], L))}   alta ${usd0(M.planCost(M.PLANS[1], L))}`; }
      case 'fraud': return `tomar ${usd0(M.LOAN.amt)} por ${M.LOAN.days} dias
tarifa payday ${usd0(M.LOANS[2].fee)} = ${pc(M.PAYDAY_APR, 0)} ao ano`;
      case 'house': { const r = M.mortRate(c('house')); return `${usd0(M.LOAN_AMT)} a ${pc(r, 2)}
30 anos ${usd0(M.payment(M.LOAN_AMT, r, 30))}   15 anos ${usd0(M.payment(M.LOAN_AMT, r, 15))} por mês`; }
      case 'retire': return `renda ${usd0(M.RET_TOTAL)} por mês
gastos ${usd0(M.RET_NEED)}`;
      case 'assets': { const a = M.ASSETS[M.assetAt(c('assets')).k]; return `${a.name}: ${a.insured ? 'insured' : `risco ±${a.risk} pontos`}
retorno esperado ${a.ret}% (ilustrativo)`; }
      case 'compound': { const a = M.cmpAge(c('compound')); return `age ${Math.floor(a)}\n${M.SAVERS.map(sv => `${sv.name} ${usd0(M.balance(sv, a))}`).join('   ')}`; }
      case 'drag': { const t = M.dragT(c('drag')); return `ano ${t.toFixed(0)}: nominal ${usd0(M.growNom(t))}
depois das tarifas ${usd0(M.growFee(t))}   real ${usd0(M.growReal(t))}`; }
      case 'mix': { const t = M.mixT(c('mix')); return `ano ${t.toFixed(1)}
ações ${usd0(M.valAt(0, t))}   títulos ${usd0(M.valAt(1, t))}   mix ${usd0(M.valAt(2, t))}`; }
    }
    return '';
  },
});
