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
      case 'open': { const y = at(s, M.OPEN.years); return `वर्ष ${y.toFixed(0)}: जमा ${money(M.openIn(y))}
शेष ${money(M.openBal(y))}`; }
      case 'save': { const m = Math.min(M.PAY.months, Math.floor(at(s, M.PAY.months, 0.03, 0.85) + 1e-6)); return `${money(M.PAY.net)} शुद्ध वेतन − ${money(M.PAY.spend)} ख़र्च = ${money(M.SAVE)} बचत
${m} महीनों बाद: ${money(M.SAVE * m)}`; }
      case 'interest': { const y = at(s, M.SI.years); return `वर्ष ${y.toFixed(0)}
साधारण ${m2(M.simple(M.SI.P, M.SI.r, y))}   चक्रवृद्धि ${m2(M.fv(M.SI.P, M.SI.r, 1, y))}`; }
      case 'apy': { const y = at(s, 24); return `वर्ष ${y.toFixed(0)}: ${M.DBL.map(r => `${pc(r, 0)} → ${money(1000 * (1 + r) ** y)}`).join('   ')}
6% APR मासिक = ${pc(M.APYS[2], 3)} APY`; }
      case 'incent': return `योगदान ${money(M.INC.contrib)}: हाथ में आने वाला वेतन −${money(M.INC_TAKE)}
बचत +${money(M.INC_TOTAL)} (मिलान ${money(M.INC_MATCH)})`;
      case 'barrier': { const y = at(s, M.LIFE.years); return `वर्ष ${y.toFixed(0)}: आय ${money(M.lifeInc(y))}
बचाया: ${money(M.lifeInc(y) - M.lifeA(y))} (रफ़्तार के साथ) या ${money(M.lifeInc(y) - M.lifeB(y))} (रोका गया)`; }
      case 'pestel': { const y = at(s, M.INF.years); return `वर्ष ${y.toFixed(0)}: शेष राशि ${money(M.infNom(y))}
आज के डॉलर में ${money(M.infReal(y))} ख़रीदती है`; }
      case 'plan': { const m = Math.floor(at(s, M.GOAL.months) + 1e-6); return `महीना ${m}: ${money(M.GOAL.amt)} में से ${money(M.goalBal(m), 2)}
जमा ${m2(M.GOAL_DEP)} प्रति माह`; }
      case 'vehicles': return `साल भर का ब्याज घटा शुल्क
${money(M.VEH_BIG)} पर: CD सबसे अच्छी; ${money(M.VEH_SMALL)} पर: मनी मार्केट में घाटा`;
      case 'access': { const p = M.SPOTS[M.turn(c, M.SPOTS.length).k]; return `${p.name}\n${p.ins ? "संघीय रूप से बीमाकृत" : "संघीय रूप से बीमाकृत नहीं"}`; }
      case 'lend': return `${pc(M.BANK.dep, 0)} पर ${money(M.BANK.amt)} जमा, ${pc(M.BANK.loan, 0)} पर उधार दिए
बैंक ${money(M.BANK_PAYS)} देता है, ${money(M.BANK_EARNS)} कमाता है`;
      case 'secured': return `सुरक्षित: ${M.KINDS.filter(k => k[2]).map(k => pc(k[1], 1)).join(', ')}
असुरक्षित: ${M.KINDS.filter(k => !k[2]).map(k => pc(k[1], 1)).join(', ')}`;
      case 'protect': return `APR ${pc(M.LOAN.apr, 2)}   वित्त शुल्क ${m2(M.LOAN_INT)}
वित्तपोषित राशि ${m2(M.LOAN.P)}   कुल ${m2(M.LOAN_TOTAL)}`;
      case 'credit': { const sc = 300 + 549 * M.grow(c, 0.04, 0.8); return `स्कोर ${Math.round(sc)}: APR ${pc(M.rateAt(sc), 0)}
पेडे ऋण: ${pc(M.PAYDAY_APR, 0)} APR`; }
      case 'score': { const [n, w] = M.FICO[M.turn(c, M.FICO.length).k]; return `${n}: ${pc(w, 0)}
FICO स्कोर, 300–850`; }
      case 'loan': { const r = M.LS.rows[Math.max(0, Math.ceil(at(s, M.LOAN.n)) - 1)]; return `महीना ${r.k}: ${m2(M.LOAN_PAY)} = ${m2(r.int)} ब्याज + ${m2(r.prin)} मूलधन
शेष ${m2(r.bal)}`; }
      case 'card': return `न्यूनतम: ${M.CARD_MIN.months} महीने, ${m2(M.CARD_MIN.interest)} ब्याज
${money(M.CARD.fixed)} प्रति माह: ${M.CARD_FIX.months} महीने, ${m2(M.CARD_FIX.interest)}`;
      case 'terms': return M.CAR_CASES.map(k => `${k.name}: ${m2(k.pay)} प्रति माह`).join('\n');
    }
    return '';
  },
});
