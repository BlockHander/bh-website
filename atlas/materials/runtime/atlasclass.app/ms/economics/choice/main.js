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
        return `kru ${k}: MB $${M.MB[k - 1]}k   MC $${M.MC[k - 1]}k
faedah bersih ${h} kru $${M.NB[h]}k`; }
      case 'scarce': { const n = M.resN(c), x = M.bikesOf(n); return `sumber di kilang basikal ${Math.floor(n)} daripada ${M.RES.n}
basikal ${f(x)}   roti ${f(M.bread(x))}   (dikehendaki ${M.WANT.bikes}, ${M.WANT.bread})`; }
      case 'systems': { const st = M.sysAt(c); return `${M.SYS.names[st.k]}
diselaraskan oleh ${["rancangan pusat", "harga dan kerajaan", 'prices'][st.k]}`; }
      case 'ppc': { const x = M.ppcX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `basikal ${f(x)} ratus   roti ${f(M.bread(x))} ribu
100 basikal seterusnya menelan kos ${M.OC[k]} ribu bungkus roti`; }
      case 'eff': { const a = M.effAt(c); return `basikal ${f(a.bikes)}   roti ${f(a.bread)}
${M.STOPS[a.k].kind}`; }
      case 'shapes': { const x = M.shapeX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `100 basikal seterusnya menelan kos (ribu bungkus roti)
tetap ${M.SHAPES[0].oc[k]}   meningkat ${M.SHAPES[1].oc[k]}   menurun ${M.SHAPES[2].oc[k]}`; }
      case 'grow': { const g = M.growAt(c); return `${M.GROW.cases[g.k].name}
basikal paling banyak ${f(M.MAXX * g.kx)}   roti paling banyak ${f(M.MAXY * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(c); return `${t.phase}
Alta ${t.Alta[0].toFixed(0)} jagung, ${t.Alta[1].toFixed(0)} keluli   Bora ${t.Bora[0].toFixed(0)} jagung, ${t.Bora[1].toFixed(0)} keluli`; }
      case 'cost': return `eksplisit $${M.EXPLICIT}   implisit $${M.IMPLICIT}   kos ekonomi $${M.ECON}
faedah $${M.GIG.worth}: ${M.GIG.worth >= M.ECON ? 'go' : "kekal bekerja"}`;
      case 'net': { const q = M.netQ(c), F = M.FIXED * (page.look.fixed || 0), b = lin(M.TB, q), t = lin(M.TC, q) + F;
        return `kru ${f(q)}   TB ${usd(b)}   TC ${usd(t)}
faedah bersih ${usd(b - t)}   (terbaik: ${M.QSTAR} kru)`; }
      case 'utility': { const k = Math.min(M.MUX.length, Math.max(0, Math.round(M.eatN(c)))); return k ? `taco ${k}: MU ${f(M.MUX[k - 1], 0)} util
jumlah utiliti ${M.TUX[k]}` : "belum ada taco\njumlah utiliti 0"; }
      case 'budget': { const n = Math.min(Math.floor(M.buyN(c)), M.BUYS.length), b = n ? M.BUYS[n - 1] : null;
        return b ? `${b.x} taco, ${b.y} smoothie   dibelanjakan $${b.spent} daripada $${M.INCOME}
jumlah utiliti ${M.TU(b.x, b.y)}   MU terakhir bagi setiap $ ${b.mup}` : `$${M.INCOME} untuk dibelanjakan
taco $${M.PX}   smoothie $${M.PY}`; }
    }
    return '';
  },
});
