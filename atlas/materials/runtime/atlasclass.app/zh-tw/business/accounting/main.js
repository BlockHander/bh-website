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
      case 'cover': return `${M.NAME},第 2 年(假設)
淨利 ${$(M.Y2.net)}   現金變動 ${$(M.CF2.net)}`;
      case 'ledger': { const [A, L, E] = M.LEDGER[M.txNow(c).k]; return `資產 ${$(A)}
= 負債 ${$(L)} + 權益 ${$(E)}`; }
      case 'depts': return "會計負責記錄與報告\n財務負責分析與建議";
      case 'startup': return `一次性 ${$(M.ONE_TIME)} + 初期 ${$(M.INITIAL)}
創業成本 ${$(M.STARTUP_TOTAL)}`;
      case 'costs': { const q = Math.round(M.qAt(c)); return `${q} 個馬克杯:固定 ${$(M.FIXED)} + 變動 ${$(q * M.VC)}
總成本 ${$(M.tc(q))}`; }
      case 'breakeven': { const q = Math.round(M.qAt(c)), p = M.tr(q) - M.tc(q); return `${q} 個馬克杯:營收 ${$(M.tr(q))},成本 ${$(M.tc(q))}
${p < 0 ? 'loss' : 'profit'} ${$(Math.abs(p))}   損益兩平 ${M.BE} 個馬克杯`; }
      case 'capital': return `需要 ${$(M.NEED)}
已籌得 ${$(M.OWNER)} + ${$(M.INVESTOR)} + ${$(M.LOAN)}`;
      case 'returns': { const m = M.monthAt(c); return `第 ${m.toFixed(1)} 月:$${M.priceAt(m).toFixed(2)}
報酬 (${'$' + M.SHARE.div.toFixed(2)} + $${M.SHARE.gain.toFixed(2)}) ÷ $${M.SHARE.buy.toFixed(2)} = ${pc(M.SHARE.ret)}`; }
      case 'pitch': return `${$(M.INVESTOR)} 換 ${pc(M.STAKE, 0)}
估值 ${$(M.POST)}`;
      case 'income': { const y = M.yearNow(c).k ? M.Y2 : M.Y1; return `第 ${M.yearNow(c).k + 1} 年:營收 ${$(y.rev)}
淨利 ${$(y.net)}(占營收 ${pc(y.npm)})`; }
      case 'margins': return `毛利 ${pc(M.Y1.gpm)} → ${pc(M.Y2.gpm)}   營業利益 ${pc(M.Y1.opm)} → ${pc(M.Y2.opm)}
淨利 ${pc(M.Y1.npm)} → ${pc(M.Y2.npm)}`;
      case 'plan': return `第 3 年預測:營收 ${$(M.Y3.rev)}
淨利 ${$(M.Y3.net)}`;
      case 'balance': { const b = M.yearNow(c).k ? M.BS2 : M.BS1; return `資產 ${$(b.A)}
= 負債 ${$(b.L)} + 權益 ${$(b.EQ)}`; }
      case 'wc': { const [n, a, l] = M.WC_CASES[M.turn(c, 3).k]; return `${n}
營運資金 ${$(a)} − ${$(l)} = ${$(a - l)}`; }
      case 'networth': return `資產 ${$(M.HH.A)} − 負債 ${$(M.HH.L)}
淨值 ${$(M.HH.NW)}`;
      case 'cash': return `${$(M.CASH1)} + ${$(M.CF2.operating)} − ${$(-M.CF2.investing)} − ${$(-M.CF2.financing)}\n= ${$(M.CASH2)}`;
      case 'bridge': return `淨利 ${$(M.Y2.net)}
現金變動 ${$(M.CF2.net)}`;
      case 'ethics': { const f = M.fakeAt(c); return `真實淨利 ${$(M.Y2.net)}
申報為 ${$(M.Y2.net + (M.COOKED.net - M.Y2.net) * f)}`; }
    }
    return '';
  },
});
