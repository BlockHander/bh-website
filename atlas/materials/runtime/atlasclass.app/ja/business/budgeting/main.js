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
      case 'taxes': { const t = M.TAXES[M.taxesAt(c('taxes')).k]; return `${t.name}：${t.on}に対して
${t.who}`; }
      case 'fica': return `従業員${pc(M.FICA_EMP, 2)} + 雇用主${pc(M.FICA_EMP, 2)}
自営業者${pc(M.FICA_SELF)}`;
      case 'brackets': { const x = M.brX(c('brackets')); return `課税所得${usd0(x)}   税${usd0(M.taxOn(x))}
限界${pc(M.marginal(x), 0)}   平均${pc(M.avgRate(x))}`; }
      case 'credits': { const e = M.crAt(c('credits')); return e.half ? `税額控除：税${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR_CRED * e.k)}
= ${usd0(M.taxOn(M.CR.x) - M.CR_CRED * e.k)}` : `所得控除：課税所得${usd0(M.CR.x - M.CR.amt * e.d)}
税${usd0(M.taxOn(M.CR.x - M.CR.amt * e.d))}`; }
      case 'stub': return `総支給額${usd(M.GROSS)} − 税引前${usd(M.VOLUNTARY)} − 税${usd(M.MANDATORY)}
手取り${usd(M.NET)}`;
      case 'budget': return `月の手取り${usd(M.MONTH_NET)}
必要な支出${usd0(M.NEEDS)}   欲しいもの${usd0(M.WANTS)}   貯蓄${usd(M.SAVE)}`;
      case 'pool': { const p = M.poolAt(c('pool')), on = 1 - p.off; return `プール${usd0((M.POOL_IN * p.pay - M.POOL_OUT * p.claim) * on)}
期待損失：ドライバー1人あたり${usd0(M.EXP_LOSS)}、保険料${usd0(M.POOL.premium)}`; }
      case 'policies': { const p = M.POLICIES[M.polAt(c('policies')).k]; return `${p.name}：${M.RISKS.filter((_, j) => p.covers[j]).map(r => r[0]).join(', ')}を補償
${p.note}`; }
      case 'deduct': { const L = M.dedL(c('deduct')); return `医療費${usd0(L)}
免責額が低い${usd0(M.planCost(M.PLANS[0], L))}   高い${usd0(M.planCost(M.PLANS[1], L))}`; }
      case 'fraud': return `${M.LOAN.days}日間で${usd0(M.LOAN.amt)}を借りる
ペイデイ手数料${usd0(M.LOANS[2].fee)} = 年${pc(M.PAYDAY_APR, 0)}`;
      case 'house': { const r = M.mortRate(c('house')); return `${usd0(M.LOAN_AMT)}、金利${pc(r, 2)}
30年${usd0(M.payment(M.LOAN_AMT, r, 30))}   15年${usd0(M.payment(M.LOAN_AMT, r, 15))}（月額）`; }
      case 'retire': return `月の収入${usd0(M.RET_TOTAL)}
支出${usd0(M.RET_NEED)}`;
      case 'assets': { const a = M.ASSETS[M.assetAt(c('assets')).k]; return `${a.name}：${a.insured ? 'insured' : `リスク±${a.risk}ポイント`}
期待収益${a.ret}%（例）`; }
      case 'compound': { const a = M.cmpAge(c('compound')); return `age ${Math.floor(a)}\n${M.SAVERS.map(sv => `${sv.name} ${usd0(M.balance(sv, a))}`).join('   ')}`; }
      case 'drag': { const t = M.dragT(c('drag')); return `${t.toFixed(0)}年目：名目${usd0(M.growNom(t))}
手数料後${usd0(M.growFee(t))}   実質${usd0(M.growReal(t))}`; }
      case 'mix': { const t = M.mixT(c('mix')); return `${t.toFixed(1)}年目
株式${usd0(M.valAt(0, t))}   債券${usd0(M.valAt(1, t))}   組み合わせ${usd0(M.valAt(2, t))}`; }
    }
    return '';
  },
});
