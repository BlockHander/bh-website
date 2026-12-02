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
      case 'taxes': { const t = M.TAXES[M.taxesAt(c('taxes')).k]; return `${t.name}：对 ${t.on}
${t.who}`; }
      case 'fica': return `雇员 ${pc(M.FICA_EMP, 2)} + 雇主 ${pc(M.FICA_EMP, 2)}
自雇者 ${pc(M.FICA_SELF)}`;
      case 'brackets': { const x = M.brX(c('brackets')); return `应税收入 ${usd0(x)}   税 ${usd0(M.taxOn(x))}
边际 ${pc(M.marginal(x), 0)}   平均 ${pc(M.avgRate(x))}`; }
      case 'credits': { const e = M.crAt(c('credits')); return e.half ? `抵免额：税 ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR_CRED * e.k)}
= ${usd0(M.taxOn(M.CR.x) - M.CR_CRED * e.k)}` : `扣除额：应税收入 ${usd0(M.CR.x - M.CR.amt * e.d)}
税 ${usd0(M.taxOn(M.CR.x - M.CR.amt * e.d))}`; }
      case 'stub': return `总收入 ${usd(M.GROSS)} − 税前 ${usd(M.VOLUNTARY)} − 税款 ${usd(M.MANDATORY)}
净收入 ${usd(M.NET)}`;
      case 'budget': return `每月净收入 ${usd(M.MONTH_NET)}
需要 ${usd0(M.NEEDS)}   欲望 ${usd0(M.WANTS)}   储蓄 ${usd(M.SAVE)}`;
      case 'pool': { const p = M.poolAt(c('pool')), on = 1 - p.off; return `保险池 ${usd0((M.POOL_IN * p.pay - M.POOL_OUT * p.claim) * on)}
预期损失每位司机 ${usd0(M.EXP_LOSS)}；保费 ${usd0(M.POOL.premium)}`; }
      case 'policies': { const p = M.POLICIES[M.polAt(c('policies')).k]; return `${p.name}：覆盖 ${M.RISKS.filter((_, j) => p.covers[j]).map(r => r[0]).join(', ')}
${p.note}`; }
      case 'deduct': { const L = M.dedL(c('deduct')); return `账单 ${usd0(L)}
低免赔额 ${usd0(M.planCost(M.PLANS[0], L))}   高免赔额 ${usd0(M.planCost(M.PLANS[1], L))}`; }
      case 'fraud': return `借 ${usd0(M.LOAN.amt)}，${M.LOAN.days} 天
发薪日费用 ${usd0(M.LOANS[2].fee)} = 年利率 ${pc(M.PAYDAY_APR, 0)}`;
      case 'house': { const r = M.mortRate(c('house')); return `${usd0(M.LOAN_AMT)}，利率 ${pc(r, 2)}
30 年 ${usd0(M.payment(M.LOAN_AMT, r, 30))}   15 年每月 ${usd0(M.payment(M.LOAN_AMT, r, 15))}`; }
      case 'retire': return `每月收入 ${usd0(M.RET_TOTAL)}
支出 ${usd0(M.RET_NEED)}`;
      case 'assets': { const a = M.ASSETS[M.assetAt(c('assets')).k]; return `${a.name}：${a.insured ? 'insured' : `风险 ±${a.risk} 个百分点`}
预期回报 ${a.ret}%（示意）`; }
      case 'compound': { const a = M.cmpAge(c('compound')); return `age ${Math.floor(a)}\n${M.SAVERS.map(sv => `${sv.name} ${usd0(M.balance(sv, a))}`).join('   ')}`; }
      case 'drag': { const t = M.dragT(c('drag')); return `第 ${t.toFixed(0)} 年：名义 ${usd0(M.growNom(t))}
扣费后 ${usd0(M.growFee(t))}   实际 ${usd0(M.growReal(t))}`; }
      case 'mix': { const t = M.mixT(c('mix')); return `第 ${t.toFixed(1)} 年
股票 ${usd0(M.valAt(0, t))}   债券 ${usd0(M.valAt(1, t))}   组合 ${usd0(M.valAt(2, t))}`; }
    }
    return '';
  },
});
