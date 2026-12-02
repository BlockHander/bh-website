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
      case 'open': { const y = at(s, M.OPEN.years); return `${y.toFixed(0)}년 차: 예금 ${money(M.openIn(y))}
잔액 ${money(M.openBal(y))}`; }
      case 'save': { const m = Math.min(M.PAY.months, Math.floor(at(s, M.PAY.months, 0.03, 0.85) + 1e-6)); return `실수령액 ${money(M.PAY.net)} − 지출 ${money(M.PAY.spend)} = 저축 ${money(M.SAVE)}
${m}개월 뒤: ${money(M.SAVE * m)}`; }
      case 'interest': { const y = at(s, M.SI.years); return `${y.toFixed(0)}년 차
단리 ${m2(M.simple(M.SI.P, M.SI.r, y))}   복리 ${m2(M.fv(M.SI.P, M.SI.r, 1, y))}`; }
      case 'apy': { const y = at(s, 24); return `${y.toFixed(0)}년 차: ${M.DBL.map(r => `${pc(r, 0)} → ${money(1000 * (1 + r) ** y)}`).join('   ')}
월 복리 APR 6% = APY ${pc(M.APYS[2], 3)}`; }
      case 'incent': return `납입 ${money(M.INC.contrib)}: 실수령액 −${money(M.INC_TAKE)}
저축 +${money(M.INC_TOTAL)}(매칭 ${money(M.INC_MATCH)})`;
      case 'barrier': { const y = at(s, M.LIFE.years); return `${y.toFixed(0)}년 차: 소득 ${money(M.lifeInc(y))}
저축: ${money(M.lifeInc(y) - M.lifeA(y))}(지출이 따라 오름) 또는 ${money(M.lifeInc(y) - M.lifeB(y))}(묶음)`; }
      case 'pestel': { const y = at(s, M.INF.years); return `${y.toFixed(0)}년 차: 잔액 ${money(M.infNom(y))}
오늘의 달러로 ${money(M.infReal(y))} 어치`; }
      case 'plan': { const m = Math.floor(at(s, M.GOAL.months) + 1e-6); return `${m}개월 차: ${money(M.GOAL.amt)} 중 ${money(M.goalBal(m), 2)}
매달 예금 ${m2(M.GOAL_DEP)}`; }
      case 'vehicles': return `1년 이자에서 수수료를 뺀 값
${money(M.VEH_BIG)}: CD가 최고, ${money(M.VEH_SMALL)}: 머니마켓은 손해`;
      case 'access': { const p = M.SPOTS[M.turn(c, M.SPOTS.length).k]; return `${p.name}\n${p.ins ? "연방 보험 적용" : "연방 보험 미적용"}`; }
      case 'lend': return `${pc(M.BANK.dep, 0)}에 대출해 준 예금 ${money(M.BANK.amt)}, ${pc(M.BANK.loan, 0)}
은행이 주는 이자 ${money(M.BANK_PAYS)}, 버는 이자 ${money(M.BANK_EARNS)}`;
      case 'secured': return `담보: ${M.KINDS.filter(k => k[2]).map(k => pc(k[1], 1)).join(', ')}
무담보: ${M.KINDS.filter(k => !k[2]).map(k => pc(k[1], 1)).join(', ')}`;
      case 'protect': return `APR ${pc(M.LOAN.apr, 2)}   금융 비용 ${m2(M.LOAN_INT)}
대출 원금 ${m2(M.LOAN.P)}   총액 ${m2(M.LOAN_TOTAL)}`;
      case 'credit': { const sc = 300 + 549 * M.grow(c, 0.04, 0.8); return `점수 ${Math.round(sc)}: APR ${pc(M.rateAt(sc), 0)}
페이데이 론: APR ${pc(M.PAYDAY_APR, 0)}`; }
      case 'score': { const [n, w] = M.FICO[M.turn(c, M.FICO.length).k]; return `${n}: ${pc(w, 0)}
FICO 점수, 300–850`; }
      case 'loan': { const r = M.LS.rows[Math.max(0, Math.ceil(at(s, M.LOAN.n)) - 1)]; return `${r.k}개월 차: ${m2(M.LOAN_PAY)} = 이자 ${m2(r.int)} + 원금 ${m2(r.prin)}
잔액 ${m2(r.bal)}`; }
      case 'card': return `최소 상환: ${M.CARD_MIN.months}개월, 이자 ${m2(M.CARD_MIN.interest)}
한 달 ${money(M.CARD.fixed)}: ${M.CARD_FIX.months}개월, ${m2(M.CARD_FIX.interest)}`;
      case 'terms': return M.CAR_CASES.map(k => `${k.name}: 한 달에 ${m2(k.pay)}`).join('\n');
    }
    return '';
  },
});
