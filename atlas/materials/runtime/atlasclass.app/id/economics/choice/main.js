// Chapter 1: basic economic concepts, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const usd = v => `${v < -0.5 ? '−' : ''}$${Math.abs(v).toFixed(0)}k`;
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['fixed'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'margin': { const n = M.margQ(c), k = Math.min(M.NC, Math.max(1, Math.round(n + 0.4))), h = Math.min(Math.floor(n + 0.05), M.QSTAR);
        return `regu ${k}: MB $${M.MB[k - 1]}k   MC $${M.MC[k - 1]}k
manfaat bersih ${h} regu $${M.NB[h]}k`; }
      case 'scarce': { const n = M.resN(c), x = M.bikesOf(n); return `sumber daya di pabrik sepeda ${Math.floor(n)} dari ${M.RES.n}
sepeda ${f(x)}   roti ${f(M.bread(x))}   (diinginkan ${M.WANT.bikes}, ${M.WANT.bread})`; }
      case 'systems': { const st = M.sysAt(c); return `${M.SYS.names[st.k]}
dikoordinasi oleh ${["rencana pusat", "harga dan pemerintah", 'prices'][st.k]}`; }
      case 'ppc': { const x = M.ppcX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `sepeda ${f(x)} ratus   roti ${f(M.bread(x))} ribu
100 sepeda berikutnya berbiaya ${M.OC[k]} ribu roti`; }
      case 'eff': { const a = M.effAt(c); return `sepeda ${f(a.bikes)}   roti ${f(a.bread)}
${M.STOPS[a.k].kind}`; }
      case 'shapes': { const x = M.shapeX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `100 sepeda berikutnya berbiaya (ribu roti)
tetap ${M.SHAPES[0].oc[k]}   meningkat ${M.SHAPES[1].oc[k]}   menurun ${M.SHAPES[2].oc[k]}`; }
      case 'grow': { const g = M.growAt(c); return `${M.GROW.cases[g.k].name}
sepeda terbanyak ${f(M.MAXX * g.kx)}   roti terbanyak ${f(M.MAXY * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(c); return `${t.phase}
Alta ${t.Alta[0].toFixed(0)} jagung, ${t.Alta[1].toFixed(0)} baja   Bora ${t.Bora[0].toFixed(0)} jagung, ${t.Bora[1].toFixed(0)} baja`; }
      case 'cost': return `eksplisit $${M.EXPLICIT}   implisit $${M.IMPLICIT}   biaya ekonomi $${M.ECON}
manfaat $${M.GIG.worth}: ${M.GIG.worth >= M.ECON ? 'go' : "tetap bekerja"}`;
      case 'net': { const q = M.netQ(c), F = M.FIXED * (page.look.fixed || 0), b = lin(M.TB, q), t = lin(M.TC, q) + F;
        return `regu ${f(q)}   TB ${usd(b)}   TC ${usd(t)}
manfaat bersih ${usd(b - t)}   (terbaik: ${M.QSTAR} regu)`; }
      case 'utility': { const k = Math.min(M.MUX.length, Math.max(0, Math.round(M.eatN(c)))); return k ? `taco ${k}: MU ${f(M.MUX[k - 1], 0)} util
utilitas total ${M.TUX[k]}` : "belum ada taco\nutilitas total 0"; }
      case 'budget': { const n = Math.min(Math.floor(M.buyN(c)), M.BUYS.length), b = n ? M.BUYS[n - 1] : null;
        return b ? `${b.x} taco, ${b.y} smoothie   dibelanjakan $${b.spent} dari $${M.INCOME}
utilitas total ${M.TU(b.x, b.y)}   MU terakhir per $ ${b.mup}` : `$${M.INCOME} untuk dibelanjakan
taco $${M.PX}   smoothie $${M.PY}`; }
    }
    return '';
  },
});
