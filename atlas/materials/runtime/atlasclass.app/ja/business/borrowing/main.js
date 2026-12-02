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
      case 'open': { const y = at(s, M.OPEN.years); return `${y.toFixed(0)}年目：積立 ${money(M.openIn(y))}
残高 ${money(M.openBal(y))}`; }
      case 'save': { const m = Math.min(M.PAY.months, Math.floor(at(s, M.PAY.months, 0.03, 0.85) + 1e-6)); return `手取り${money(M.PAY.net)} − 支出${money(M.PAY.spend)} = 貯蓄${money(M.SAVE)}
${m}か月後：${money(M.SAVE * m)}`; }
      case 'interest': { const y = at(s, M.SI.years); return `${y.toFixed(0)}年目
単利 ${m2(M.simple(M.SI.P, M.SI.r, y))}   複利 ${m2(M.fv(M.SI.P, M.SI.r, 1, y))}`; }
      case 'apy': { const y = at(s, 24); return `${y.toFixed(0)}年目：${M.DBL.map(r => `${pc(r, 0)} → ${money(1000 * (1 + r) ** y)}`).join('   ')}
APR 6%・毎月複利 = APY ${pc(M.APYS[2], 3)}`; }
      case 'incent': return `${money(M.INC.contrib)}を拠出：手取り −${money(M.INC_TAKE)}
貯蓄 +${money(M.INC_TOTAL)}（マッチング ${money(M.INC_MATCH)}）`;
      case 'barrier': { const y = at(s, M.LIFE.years); return `${y.toFixed(0)}年目：収入 ${money(M.lifeInc(y))}
貯蓄：${money(M.lifeInc(y) - M.lifeA(y))}（歩調を合わせた場合）または ${money(M.lifeInc(y) - M.lifeB(y))}（抑えた場合）`; }
      case 'pestel': { const y = at(s, M.INF.years); return `${y.toFixed(0)}年目：残高 ${money(M.infNom(y))}
今のドルで${money(M.infReal(y))}分の購買力`; }
      case 'plan': { const m = Math.floor(at(s, M.GOAL.months) + 1e-6); return `${m}か月目：${money(M.GOAL.amt)}のうち${money(M.goalBal(m), 2)}
月${m2(M.GOAL_DEP)}を積立`; }
      case 'vehicles': return `1年間の利息から手数料を引いたもの
${money(M.VEH_BIG)}：CDが最良　${money(M.VEH_SMALL)}：マネーマーケットは損`;
      case 'access': { const p = M.SPOTS[M.turn(c, M.SPOTS.length).k]; return `${p.name}\n${p.ins ? "連邦政府の保険つき" : "連邦政府の保険の対象外"}`; }
      case 'lend': return `${pc(M.BANK.dep, 0)}で${money(M.BANK.amt)}を預かり、${pc(M.BANK.loan, 0)}で貸す
銀行は${money(M.BANK_PAYS)}を払い、${money(M.BANK_EARNS)}を得る`;
      case 'secured': return `担保つき：${M.KINDS.filter(k => k[2]).map(k => pc(k[1], 1)).join(', ')}
無担保：${M.KINDS.filter(k => !k[2]).map(k => pc(k[1], 1)).join(', ')}`;
      case 'protect': return `APR ${pc(M.LOAN.apr, 2)}   金融費用 ${m2(M.LOAN_INT)}
融資額 ${m2(M.LOAN.P)}   総額 ${m2(M.LOAN_TOTAL)}`;
      case 'credit': { const sc = 300 + 549 * M.grow(c, 0.04, 0.8); return `スコア ${Math.round(sc)}：APR ${pc(M.rateAt(sc), 0)}
ペイデイローン：APR ${pc(M.PAYDAY_APR, 0)}`; }
      case 'score': { const [n, w] = M.FICO[M.turn(c, M.FICO.length).k]; return `${n}：${pc(w, 0)}
FICOスコア、300–850`; }
      case 'loan': { const r = M.LS.rows[Math.max(0, Math.ceil(at(s, M.LOAN.n)) - 1)]; return `${r.k}か月目：${m2(M.LOAN_PAY)} = 利息${m2(r.int)} + 元本${m2(r.prin)}
残高 ${m2(r.bal)}`; }
      case 'card': return `最低額：${M.CARD_MIN.months}か月、利息${m2(M.CARD_MIN.interest)}
月${money(M.CARD.fixed)}：${M.CARD_FIX.months}か月、${m2(M.CARD_FIX.interest)}`;
      case 'terms': return M.CAR_CASES.map(k => `${k.name}：月${m2(k.pay)}`).join('\n');
    }
    return '';
  },
});
