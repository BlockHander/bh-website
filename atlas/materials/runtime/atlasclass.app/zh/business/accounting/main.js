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
      case 'cover': return `${M.NAME}，第 2 年（假设数据）
净利润 ${$(M.Y2.net)}   现金变化 ${$(M.CF2.net)}`;
      case 'ledger': { const [A, L, E] = M.LEDGER[M.txNow(c).k]; return `资产 ${$(A)}
= 负债 ${$(L)} + 权益 ${$(E)}`; }
      case 'depts': return "会计负责记录和报告\n财务负责分析和建议";
      case 'startup': return `一次性 ${$(M.ONE_TIME)} + 初始 ${$(M.INITIAL)}
启动成本 ${$(M.STARTUP_TOTAL)}`;
      case 'costs': { const q = Math.round(M.qAt(c)); return `${q} 个杯子：固定 ${$(M.FIXED)} + 可变 ${$(q * M.VC)}
总成本 ${$(M.tc(q))}`; }
      case 'breakeven': { const q = Math.round(M.qAt(c)), p = M.tr(q) - M.tc(q); return `${q} 个杯子：收入 ${$(M.tr(q))}，成本 ${$(M.tc(q))}
${p < 0 ? 'loss' : 'profit'} ${$(Math.abs(p))}   盈亏平衡 ${M.BE} 个杯子`; }
      case 'capital': return `需要 ${$(M.NEED)}
已筹集 ${$(M.OWNER)} + ${$(M.INVESTOR)} + ${$(M.LOAN)}`;
      case 'returns': { const m = M.monthAt(c); return `第 ${m.toFixed(1)} 个月：$${M.priceAt(m).toFixed(2)}
收益 (${'$' + M.SHARE.div.toFixed(2)} + $${M.SHARE.gain.toFixed(2)}) ÷ $${M.SHARE.buy.toFixed(2)} = ${pc(M.SHARE.ret)}`; }
      case 'pitch': return `${$(M.INVESTOR)} 换 ${pc(M.STAKE, 0)}
估值 ${$(M.POST)}`;
      case 'income': { const y = M.yearNow(c).k ? M.Y2 : M.Y1; return `第 ${M.yearNow(c).k + 1} 年：收入 ${$(y.rev)}
净利润 ${$(y.net)}（占收入的 ${pc(y.npm)}）`; }
      case 'margins': return `毛利 ${pc(M.Y1.gpm)} → ${pc(M.Y2.gpm)}   营业 ${pc(M.Y1.opm)} → ${pc(M.Y2.opm)}
净利 ${pc(M.Y1.npm)} → ${pc(M.Y2.npm)}`;
      case 'plan': return `第 3 年预测：收入 ${$(M.Y3.rev)}
净利润 ${$(M.Y3.net)}`;
      case 'balance': { const b = M.yearNow(c).k ? M.BS2 : M.BS1; return `资产 ${$(b.A)}
= 负债 ${$(b.L)} + 权益 ${$(b.EQ)}`; }
      case 'wc': { const [n, a, l] = M.WC_CASES[M.turn(c, 3).k]; return `${n}
营运资本 ${$(a)} − ${$(l)} = ${$(a - l)}`; }
      case 'networth': return `资产 ${$(M.HH.A)} − 负债 ${$(M.HH.L)}
净资产 ${$(M.HH.NW)}`;
      case 'cash': return `${$(M.CASH1)} + ${$(M.CF2.operating)} − ${$(-M.CF2.investing)} − ${$(-M.CF2.financing)}\n= ${$(M.CASH2)}`;
      case 'bridge': return `净利润 ${$(M.Y2.net)}
现金变化 ${$(M.CF2.net)}`;
      case 'ethics': { const f = M.fakeAt(c); return `真实净利润 ${$(M.Y2.net)}
报告的 ${$(M.Y2.net + (M.COOKED.net - M.Y2.net) * f)}`; }
    }
    return '';
  },
});
