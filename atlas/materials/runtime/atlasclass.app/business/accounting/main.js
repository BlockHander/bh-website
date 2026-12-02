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
      case 'cover': return `${M.NAME}, Year 2 (hypothetical)\nnet profit ${$(M.Y2.net)}   change in cash ${$(M.CF2.net)}`;
      case 'ledger': { const [A, L, E] = M.LEDGER[M.txNow(c).k]; return `assets ${$(A)}\n= liabilities ${$(L)} + equity ${$(E)}`; }
      case 'depts': return 'accounting records and reports\nfinance analyzes and recommends';
      case 'startup': return `one-time ${$(M.ONE_TIME)} + initial ${$(M.INITIAL)}\nstartup costs ${$(M.STARTUP_TOTAL)}`;
      case 'costs': { const q = Math.round(M.qAt(c)); return `${q} mugs: fixed ${$(M.FIXED)} + variable ${$(q * M.VC)}\ntotal costs ${$(M.tc(q))}`; }
      case 'breakeven': { const q = Math.round(M.qAt(c)), p = M.tr(q) - M.tc(q); return `${q} mugs: revenue ${$(M.tr(q))}, costs ${$(M.tc(q))}\n${p < 0 ? 'loss' : 'profit'} ${$(Math.abs(p))}   break-even ${M.BE} mugs`; }
      case 'capital': return `needed ${$(M.NEED)}\n${$(M.OWNER)} + ${$(M.INVESTOR)} + ${$(M.LOAN)} raised`;
      case 'returns': { const m = M.monthAt(c); return `month ${m.toFixed(1)}: $${M.priceAt(m).toFixed(2)}\nreturn (${'$' + M.SHARE.div.toFixed(2)} + $${M.SHARE.gain.toFixed(2)}) ÷ $${M.SHARE.buy.toFixed(2)} = ${pc(M.SHARE.ret)}`; }
      case 'pitch': return `${$(M.INVESTOR)} for ${pc(M.STAKE, 0)}\nvaluation ${$(M.POST)}`;
      case 'income': { const y = M.yearNow(c).k ? M.Y2 : M.Y1; return `Year ${M.yearNow(c).k + 1}: revenue ${$(y.rev)}\nnet profit ${$(y.net)} (${pc(y.npm)} of revenue)`; }
      case 'margins': return `gross ${pc(M.Y1.gpm)} → ${pc(M.Y2.gpm)}   operating ${pc(M.Y1.opm)} → ${pc(M.Y2.opm)}\nnet ${pc(M.Y1.npm)} → ${pc(M.Y2.npm)}`;
      case 'plan': return `Year 3 projected: revenue ${$(M.Y3.rev)}\nnet profit ${$(M.Y3.net)}`;
      case 'balance': { const b = M.yearNow(c).k ? M.BS2 : M.BS1; return `assets ${$(b.A)}\n= liabilities ${$(b.L)} + equity ${$(b.EQ)}`; }
      case 'wc': { const [n, a, l] = M.WC_CASES[M.turn(c, 3).k]; return `${n}\nworking capital ${$(a)} − ${$(l)} = ${$(a - l)}`; }
      case 'networth': return `assets ${$(M.HH.A)} − liabilities ${$(M.HH.L)}\nnet worth ${$(M.HH.NW)}`;
      case 'cash': return `${$(M.CASH1)} + ${$(M.CF2.operating)} − ${$(-M.CF2.investing)} − ${$(-M.CF2.financing)}\n= ${$(M.CASH2)}`;
      case 'bridge': return `net profit ${$(M.Y2.net)}\nchange in cash ${$(M.CF2.net)}`;
      case 'ethics': { const f = M.fakeAt(c); return `true net profit ${$(M.Y2.net)}\nreported ${$(M.Y2.net + (M.COOKED.net - M.Y2.net) * f)}`; }
    }
    return '';
  },
});
