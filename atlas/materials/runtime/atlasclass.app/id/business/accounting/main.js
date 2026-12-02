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
      case 'cover': return `${M.NAME}, Tahun 2 (hipotetis)
laba bersih ${$(M.Y2.net)}   perubahan kas ${$(M.CF2.net)}`;
      case 'ledger': { const [A, L, E] = M.LEDGER[M.txNow(c).k]; return `aset ${$(A)}
= liabilitas ${$(L)} + ekuitas ${$(E)}`; }
      case 'depts': return "akuntansi mencatat dan melaporkan\nkeuangan menganalisis dan merekomendasikan";
      case 'startup': return `satu kali ${$(M.ONE_TIME)} + awal ${$(M.INITIAL)}
biaya awal usaha ${$(M.STARTUP_TOTAL)}`;
      case 'costs': { const q = Math.round(M.qAt(c)); return `${q} mug: tetap ${$(M.FIXED)} + variabel ${$(q * M.VC)}
biaya total ${$(M.tc(q))}`; }
      case 'breakeven': { const q = Math.round(M.qAt(c)), p = M.tr(q) - M.tc(q); return `${q} mug: pendapatan ${$(M.tr(q))}, biaya ${$(M.tc(q))}
${p < 0 ? 'loss' : 'profit'} ${$(Math.abs(p))}   titik impas ${M.BE} mug`; }
      case 'capital': return `dibutuhkan ${$(M.NEED)}
${$(M.OWNER)} + ${$(M.INVESTOR)} + ${$(M.LOAN)} terkumpul`;
      case 'returns': { const m = M.monthAt(c); return `bulan ${m.toFixed(1)}: $${M.priceAt(m).toFixed(2)}
pengembalian (${'$' + M.SHARE.div.toFixed(2)} + $${M.SHARE.gain.toFixed(2)}) ÷ $${M.SHARE.buy.toFixed(2)} = ${pc(M.SHARE.ret)}`; }
      case 'pitch': return `${$(M.INVESTOR)} untuk ${pc(M.STAKE, 0)}
penilaian ${$(M.POST)}`;
      case 'income': { const y = M.yearNow(c).k ? M.Y2 : M.Y1; return `Tahun ${M.yearNow(c).k + 1}: pendapatan ${$(y.rev)}
laba bersih ${$(y.net)} (${pc(y.npm)} dari pendapatan)`; }
      case 'margins': return `kotor ${pc(M.Y1.gpm)} → ${pc(M.Y2.gpm)}   operasional ${pc(M.Y1.opm)} → ${pc(M.Y2.opm)}
bersih ${pc(M.Y1.npm)} → ${pc(M.Y2.npm)}`;
      case 'plan': return `Proyeksi Tahun 3: pendapatan ${$(M.Y3.rev)}
laba bersih ${$(M.Y3.net)}`;
      case 'balance': { const b = M.yearNow(c).k ? M.BS2 : M.BS1; return `aset ${$(b.A)}
= liabilitas ${$(b.L)} + ekuitas ${$(b.EQ)}`; }
      case 'wc': { const [n, a, l] = M.WC_CASES[M.turn(c, 3).k]; return `${n}
modal kerja ${$(a)} − ${$(l)} = ${$(a - l)}`; }
      case 'networth': return `aset ${$(M.HH.A)} − liabilitas ${$(M.HH.L)}
kekayaan bersih ${$(M.HH.NW)}`;
      case 'cash': return `${$(M.CASH1)} + ${$(M.CF2.operating)} − ${$(-M.CF2.investing)} − ${$(-M.CF2.financing)}\n= ${$(M.CASH2)}`;
      case 'bridge': return `laba bersih ${$(M.Y2.net)}
perubahan kas ${$(M.CF2.net)}`;
      case 'ethics': { const f = M.fakeAt(c); return `laba bersih sebenarnya ${$(M.Y2.net)}
dilaporkan ${$(M.Y2.net + (M.COOKED.net - M.Y2.net) * f)}`; }
    }
    return '';
  },
});
