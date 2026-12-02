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
      case 'taxes': { const t = M.TAXES[M.taxesAt(c('taxes')).k]; return `${t.name}: ${t.on}에 대해
${t.who}`; }
      case 'fica': return `직원 ${pc(M.FICA_EMP, 2)} + 고용주 ${pc(M.FICA_EMP, 2)}
자영업자 ${pc(M.FICA_SELF)}`;
      case 'brackets': { const x = M.brX(c('brackets')); return `과세소득 ${usd0(x)}   세금 ${usd0(M.taxOn(x))}
한계 ${pc(M.marginal(x), 0)}   평균 ${pc(M.avgRate(x))}`; }
      case 'credits': { const e = M.crAt(c('credits')); return e.half ? `세액공제: 세금 ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR_CRED * e.k)}
= ${usd0(M.taxOn(M.CR.x) - M.CR_CRED * e.k)}` : `소득공제: 과세소득 ${usd0(M.CR.x - M.CR.amt * e.d)}
세금 ${usd0(M.taxOn(M.CR.x - M.CR.amt * e.d))}`; }
      case 'stub': return `총급여 ${usd(M.GROSS)} − 세전 공제 ${usd(M.VOLUNTARY)} − 세금 ${usd(M.MANDATORY)}
실수령액 ${usd(M.NET)}`;
      case 'budget': return `월 실수령액 ${usd(M.MONTH_NET)}
필수 ${usd0(M.NEEDS)}   선택 ${usd0(M.WANTS)}   저축 ${usd(M.SAVE)}`;
      case 'pool': { const p = M.poolAt(c('pool')), on = 1 - p.off; return `풀 ${usd0((M.POOL_IN * p.pay - M.POOL_OUT * p.claim) * on)}
운전자당 기대 손실 ${usd0(M.EXP_LOSS)}, 보험료 ${usd0(M.POOL.premium)}`; }
      case 'policies': { const p = M.POLICIES[M.polAt(c('policies')).k]; return `${p.name}: 보장 ${M.RISKS.filter((_, j) => p.covers[j]).map(r => r[0]).join(', ')}
${p.note}`; }
      case 'deduct': { const L = M.dedL(c('deduct')); return `의료비 ${usd0(L)}
낮은 자기부담금 ${usd0(M.planCost(M.PLANS[0], L))}   높은 자기부담금 ${usd0(M.planCost(M.PLANS[1], L))}`; }
      case 'fraud': return `${usd0(M.LOAN.amt)}을 ${M.LOAN.days}일간 대출
페이데이 수수료 ${usd0(M.LOANS[2].fee)} = 연 ${pc(M.PAYDAY_APR, 0)}`;
      case 'house': { const r = M.mortRate(c('house')); return `${usd0(M.LOAN_AMT)}, ${pc(r, 2)}
30년 ${usd0(M.payment(M.LOAN_AMT, r, 30))}   15년 월 ${usd0(M.payment(M.LOAN_AMT, r, 15))}`; }
      case 'retire': return `월 소득 ${usd0(M.RET_TOTAL)}
지출 ${usd0(M.RET_NEED)}`;
      case 'assets': { const a = M.ASSETS[M.assetAt(c('assets')).k]; return `${a.name}: ${a.insured ? 'insured' : `위험 ±${a.risk}%포인트`}
기대수익률 ${a.ret}% (예시)`; }
      case 'compound': { const a = M.cmpAge(c('compound')); return `age ${Math.floor(a)}\n${M.SAVERS.map(sv => `${sv.name} ${usd0(M.balance(sv, a))}`).join('   ')}`; }
      case 'drag': { const t = M.dragT(c('drag')); return `${t.toFixed(0)}년차: 명목 ${usd0(M.growNom(t))}
수수료 후 ${usd0(M.growFee(t))}   실질 ${usd0(M.growReal(t))}`; }
      case 'mix': { const t = M.mixT(c('mix')); return `${t.toFixed(1)}년차
주식 ${usd0(M.valAt(0, t))}   채권 ${usd0(M.valAt(1, t))}   혼합 ${usd0(M.valAt(2, t))}`; }
    }
    return '';
  },
});
