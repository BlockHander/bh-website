// Chapter 4 of AP Business with Personal Finance: business finance and accounting (Unit 3, Part 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const $ = v => (v < -0.5 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
const pc = (v, n = 1) => `${(v * 100).toFixed(n)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s);
    switch (page.scene) {
      case 'cover': return `${M.NAME}, 2년 차(가상)
순이익 ${$(M.Y2.net)}   현금 변동 ${$(M.CF2.net)}`;
      case 'ledger': { const [A, L, E] = M.LEDGER[M.txNow(c).k]; return `자산 ${$(A)}
= 부채 ${$(L)} + 자기자본 ${$(E)}`; }
      case 'depts': return "회계는 기록하고 보고하며\n재무는 분석하고 제안한다";
      case 'startup': return `일회성 ${$(M.ONE_TIME)} + 초기 ${$(M.INITIAL)}
창업 비용 ${$(M.STARTUP_TOTAL)}`;
      case 'costs': { const q = Math.round(M.qAt(c)); return `머그잔 ${q}개: 고정 ${$(M.FIXED)} + 변동 ${$(q * M.VC)}
총비용 ${$(M.tc(q))}`; }
      case 'breakeven': { const q = Math.round(M.qAt(c)), p = M.tr(q) - M.tc(q); return `머그잔 ${q}개: 매출 ${$(M.tr(q))}, 비용 ${$(M.tc(q))}
${p < 0 ? 'loss' : 'profit'} ${$(Math.abs(p))}   손익분기 ${M.BE}개`; }
      case 'capital': return `필요액 ${$(M.NEED)}
${$(M.OWNER)} + ${$(M.INVESTOR)} + ${$(M.LOAN)} 조달`;
      case 'returns': { const m = M.monthAt(c); return `${m.toFixed(1)}개월 차: $${M.priceAt(m).toFixed(2)}
수익률 (${'$' + M.SHARE.div.toFixed(2)} + $${M.SHARE.gain.toFixed(2)}) ÷ $${M.SHARE.buy.toFixed(2)} = ${pc(M.SHARE.ret)}`; }
      case 'pitch': return `${pc(M.STAKE, 0)}에 대해 ${$(M.INVESTOR)}
기업가치 ${$(M.POST)}`;
      case 'income': { const y = M.yearNow(c).k ? M.Y2 : M.Y1; return `${M.yearNow(c).k + 1}년 차: 매출 ${$(y.rev)}
순이익 ${$(y.net)}(매출의 ${pc(y.npm)})`; }
      case 'margins': return `매출총 ${pc(M.Y1.gpm)} → ${pc(M.Y2.gpm)}   영업 ${pc(M.Y1.opm)} → ${pc(M.Y2.opm)}
순 ${pc(M.Y1.npm)} → ${pc(M.Y2.npm)}`;
      case 'plan': return `3년 차 예상: 매출 ${$(M.Y3.rev)}
순이익 ${$(M.Y3.net)}`;
      case 'balance': { const b = M.yearNow(c).k ? M.BS2 : M.BS1; return `자산 ${$(b.A)}
= 부채 ${$(b.L)} + 자기자본 ${$(b.EQ)}`; }
      case 'wc': { const [n, a, l] = M.WC_CASES[M.turn(c, 3).k]; return `${n}
운전자본 ${$(a)} − ${$(l)} = ${$(a - l)}`; }
      case 'networth': return `자산 ${$(M.HH.A)} − 부채 ${$(M.HH.L)}
순자산 ${$(M.HH.NW)}`;
      case 'cash': return `${$(M.CASH1)} + ${$(M.CF2.operating)} − ${$(-M.CF2.investing)} − ${$(-M.CF2.financing)}\n= ${$(M.CASH2)}`;
      case 'bridge': return `순이익 ${$(M.Y2.net)}
현금 변동 ${$(M.CF2.net)}`;
      case 'ethics': { const f = M.fakeAt(c); return `실제 순이익 ${$(M.Y2.net)}
보고된 금액 ${$(M.Y2.net + (M.COOKED.net - M.Y2.net) * f)}`; }
    }
    return '';
  },
});
