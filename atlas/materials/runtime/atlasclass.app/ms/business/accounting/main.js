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
      case 'cover': return `${M.NAME}, Tahun 2 (hipotesis)
untung bersih ${$(M.Y2.net)}   perubahan tunai ${$(M.CF2.net)}`;
      case 'ledger': { const [A, L, E] = M.LEDGER[M.txNow(c).k]; return `aset ${$(A)}
= liabiliti ${$(L)} + ekuiti ${$(E)}`; }
      case 'depts': return "perakaunan merekod dan melapor\nkewangan menganalisis dan mengesyorkan";
      case 'startup': return `sekali sahaja ${$(M.ONE_TIME)} + awal ${$(M.INITIAL)}
kos permulaan ${$(M.STARTUP_TOTAL)}`;
      case 'costs': { const q = Math.round(M.qAt(c)); return `${q} mug: tetap ${$(M.FIXED)} + berubah ${$(q * M.VC)}
jumlah kos ${$(M.tc(q))}`; }
      case 'breakeven': { const q = Math.round(M.qAt(c)), p = M.tr(q) - M.tc(q); return `${q} mug: hasil ${$(M.tr(q))}, kos ${$(M.tc(q))}
${p < 0 ? 'loss' : 'profit'} ${$(Math.abs(p))}   pulang modal ${M.BE} mug`; }
      case 'capital': return `diperlukan ${$(M.NEED)}
${$(M.OWNER)} + ${$(M.INVESTOR)} + ${$(M.LOAN)} dikumpul`;
      case 'returns': { const m = M.monthAt(c); return `bulan ${m.toFixed(1)}: $${M.priceAt(m).toFixed(2)}
pulangan (${'$' + M.SHARE.div.toFixed(2)} + $${M.SHARE.gain.toFixed(2)}) ÷ $${M.SHARE.buy.toFixed(2)} = ${pc(M.SHARE.ret)}`; }
      case 'pitch': return `${$(M.INVESTOR)} untuk ${pc(M.STAKE, 0)}
penilaian ${$(M.POST)}`;
      case 'income': { const y = M.yearNow(c).k ? M.Y2 : M.Y1; return `Tahun ${M.yearNow(c).k + 1}: hasil ${$(y.rev)}
untung bersih ${$(y.net)} (${pc(y.npm)} daripada hasil)`; }
      case 'margins': return `kasar ${pc(M.Y1.gpm)} → ${pc(M.Y2.gpm)}   operasi ${pc(M.Y1.opm)} → ${pc(M.Y2.opm)}
bersih ${pc(M.Y1.npm)} → ${pc(M.Y2.npm)}`;
      case 'plan': return `Unjuran Tahun 3: hasil ${$(M.Y3.rev)}
untung bersih ${$(M.Y3.net)}`;
      case 'balance': { const b = M.yearNow(c).k ? M.BS2 : M.BS1; return `aset ${$(b.A)}
= liabiliti ${$(b.L)} + ekuiti ${$(b.EQ)}`; }
      case 'wc': { const [n, a, l] = M.WC_CASES[M.turn(c, 3).k]; return `${n}
modal kerja ${$(a)} − ${$(l)} = ${$(a - l)}`; }
      case 'networth': return `aset ${$(M.HH.A)} − liabiliti ${$(M.HH.L)}
nilai bersih ${$(M.HH.NW)}`;
      case 'cash': return `${$(M.CASH1)} + ${$(M.CF2.operating)} − ${$(-M.CF2.investing)} − ${$(-M.CF2.financing)}\n= ${$(M.CASH2)}`;
      case 'bridge': return `untung bersih ${$(M.Y2.net)}
perubahan tunai ${$(M.CF2.net)}`;
      case 'ethics': { const f = M.fakeAt(c); return `untung bersih sebenar ${$(M.Y2.net)}
dilaporkan ${$(M.Y2.net + (M.COOKED.net - M.Y2.net) * f)}`; }
    }
    return '';
  },
});
