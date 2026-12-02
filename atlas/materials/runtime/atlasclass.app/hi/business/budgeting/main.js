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
      case 'taxes': { const t = M.TAXES[M.taxesAt(c('taxes')).k]; return `${t.name}: ${t.on} पर
${t.who}`; }
      case 'fica': return `कर्मचारी ${pc(M.FICA_EMP, 2)} + नियोक्ता ${pc(M.FICA_EMP, 2)}
स्व-रोज़गार ${pc(M.FICA_SELF)}`;
      case 'brackets': { const x = M.brX(c('brackets')); return `कर-योग्य आय ${usd0(x)}   कर ${usd0(M.taxOn(x))}
सीमांत ${pc(M.marginal(x), 0)}   औसत ${pc(M.avgRate(x))}`; }
      case 'credits': { const e = M.crAt(c('credits')); return e.half ? `क्रेडिट: कर ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR_CRED * e.k)}
= ${usd0(M.taxOn(M.CR.x) - M.CR_CRED * e.k)}` : `कटौती: कर-योग्य आय ${usd0(M.CR.x - M.CR.amt * e.d)}
कर ${usd0(M.taxOn(M.CR.x - M.CR.amt * e.d))}`; }
      case 'stub': return `सकल ${usd(M.GROSS)} − कर-पूर्व ${usd(M.VOLUNTARY)} − कर ${usd(M.MANDATORY)}
शुद्ध ${usd(M.NET)}`;
      case 'budget': return `शुद्ध ${usd(M.MONTH_NET)} प्रति माह
ज़रूरतें ${usd0(M.NEEDS)}   इच्छाएँ ${usd0(M.WANTS)}   बचत ${usd(M.SAVE)}`;
      case 'pool': { const p = M.poolAt(c('pool')), on = 1 - p.off; return `पूल ${usd0((M.POOL_IN * p.pay - M.POOL_OUT * p.claim) * on)}
अपेक्षित नुकसान ${usd0(M.EXP_LOSS)} प्रति चालक; प्रीमियम ${usd0(M.POOL.premium)}`; }
      case 'policies': { const p = M.POLICIES[M.polAt(c('policies')).k]; return `${p.name}: ${M.RISKS.filter((_, j) => p.covers[j]).map(r => r[0]).join(', ')} को कवर करता है
${p.note}`; }
      case 'deduct': { const L = M.dedL(c('deduct')); return `बिल ${usd0(L)}
कम डिडक्टिबल ${usd0(M.planCost(M.PLANS[0], L))}   ऊँचा ${usd0(M.planCost(M.PLANS[1], L))}`; }
      case 'fraud': return `${M.LOAN.days} दिनों के लिए ${usd0(M.LOAN.amt)} उधार
पेडे शुल्क ${usd0(M.LOANS[2].fee)} = ${pc(M.PAYDAY_APR, 0)} प्रति वर्ष`;
      case 'house': { const r = M.mortRate(c('house')); return `${pc(r, 2)} पर ${usd0(M.LOAN_AMT)}
30 वर्ष ${usd0(M.payment(M.LOAN_AMT, r, 30))}   15 वर्ष ${usd0(M.payment(M.LOAN_AMT, r, 15))} प्रति माह`; }
      case 'retire': return `आय ${usd0(M.RET_TOTAL)} प्रति माह
खर्च ${usd0(M.RET_NEED)}`;
      case 'assets': { const a = M.ASSETS[M.assetAt(c('assets')).k]; return `${a.name}: ${a.insured ? 'insured' : `जोखिम ±${a.risk} प्रतिशत अंक`}
अपेक्षित प्रतिफल ${a.ret}% (उदाहरण)`; }
      case 'compound': { const a = M.cmpAge(c('compound')); return `age ${Math.floor(a)}\n${M.SAVERS.map(sv => `${sv.name} ${usd0(M.balance(sv, a))}`).join('   ')}`; }
      case 'drag': { const t = M.dragT(c('drag')); return `वर्ष ${t.toFixed(0)}: नाममात्र ${usd0(M.growNom(t))}
शुल्क के बाद ${usd0(M.growFee(t))}   वास्तविक ${usd0(M.growReal(t))}`; }
      case 'mix': { const t = M.mixT(c('mix')); return `वर्ष ${t.toFixed(1)}
शेयर ${usd0(M.valAt(0, t))}   बॉन्ड ${usd0(M.valAt(1, t))}   मिश्रण ${usd0(M.valAt(2, t))}`; }
    }
    return '';
  },
});
