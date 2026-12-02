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
      case 'cover': return `${M.NAME}、2年目（仮想）
純利益 ${$(M.Y2.net)}   現金の変化 ${$(M.CF2.net)}`;
      case 'ledger': { const [A, L, E] = M.LEDGER[M.txNow(c).k]; return `資産 ${$(A)}
= 負債 ${$(L)} + 資本 ${$(E)}`; }
      case 'depts': return "会計が記録して報告する\n財務が分析して提言する";
      case 'startup': return `1回限り ${$(M.ONE_TIME)} + 初期 ${$(M.INITIAL)}
開業費用 ${$(M.STARTUP_TOTAL)}`;
      case 'costs': { const q = Math.round(M.qAt(c)); return `マグカップ${q}個：固定費 ${$(M.FIXED)} + 変動費 ${$(q * M.VC)}
総費用 ${$(M.tc(q))}`; }
      case 'breakeven': { const q = Math.round(M.qAt(c)), p = M.tr(q) - M.tc(q); return `マグカップ${q}個：売上高 ${$(M.tr(q))}、費用 ${$(M.tc(q))}
${p < 0 ? 'loss' : 'profit'} ${$(Math.abs(p))}   損益分岐点 ${M.BE}個`; }
      case 'capital': return `必要額 ${$(M.NEED)}
${$(M.OWNER)} + ${$(M.INVESTOR)} + ${$(M.LOAN)} を調達`;
      case 'returns': { const m = M.monthAt(c); return `${m.toFixed(1)}か月目：$${M.priceAt(m).toFixed(2)}
収益率 (${'$' + M.SHARE.div.toFixed(2)} + $${M.SHARE.gain.toFixed(2)}) ÷ $${M.SHARE.buy.toFixed(2)} = ${pc(M.SHARE.ret)}`; }
      case 'pitch': return `${$(M.INVESTOR)}で${pc(M.STAKE, 0)}
評価額 ${$(M.POST)}`;
      case 'income': { const y = M.yearNow(c).k ? M.Y2 : M.Y1; return `${M.yearNow(c).k + 1}年目：売上高 ${$(y.rev)}
純利益 ${$(y.net)}（売上高の${pc(y.npm)}）`; }
      case 'margins': return `売上総 ${pc(M.Y1.gpm)} → ${pc(M.Y2.gpm)}   営業 ${pc(M.Y1.opm)} → ${pc(M.Y2.opm)}
純 ${pc(M.Y1.npm)} → ${pc(M.Y2.npm)}`;
      case 'plan': return `3年目の予測：売上高 ${$(M.Y3.rev)}
純利益 ${$(M.Y3.net)}`;
      case 'balance': { const b = M.yearNow(c).k ? M.BS2 : M.BS1; return `資産 ${$(b.A)}
= 負債 ${$(b.L)} + 資本 ${$(b.EQ)}`; }
      case 'wc': { const [n, a, l] = M.WC_CASES[M.turn(c, 3).k]; return `${n}
運転資本 ${$(a)} − ${$(l)} = ${$(a - l)}`; }
      case 'networth': return `資産 ${$(M.HH.A)} − 負債 ${$(M.HH.L)}
純資産 ${$(M.HH.NW)}`;
      case 'cash': return `${$(M.CASH1)} + ${$(M.CF2.operating)} − ${$(-M.CF2.investing)} − ${$(-M.CF2.financing)}\n= ${$(M.CASH2)}`;
      case 'bridge': return `純利益 ${$(M.Y2.net)}
現金の変化 ${$(M.CF2.net)}`;
      case 'ethics': { const f = M.fakeAt(c); return `本当の純利益 ${$(M.Y2.net)}
報告上 ${$(M.Y2.net + (M.COOKED.net - M.Y2.net) * f)}`; }
    }
    return '';
  },
});
