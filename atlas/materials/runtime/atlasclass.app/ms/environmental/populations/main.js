// AP Environmental Science, chapter 3: populations, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const r = x => Math.round(x).toLocaleString('en-US');
const pct = x => `${Math.round(100 * x)}%`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 5.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'niche': { const d = M.dieOff(c); return `kematian mendadak ${pct(d)}
makanan ditemui   spesies khusus ${pct(M.food('spec', d))}   generalis ${pct(M.food('gen', d))}`; }
      case 'rk': return `anak terpilih-r yang hidup ${M.rAlive(c)} daripada ${M.RK.r.young}
anak terpilih-K yang hidup ${M.RK.K.live} daripada ${M.RK.K.young}`;
      case 'surv': { const a = M.survAge(c); return `umur ${Math.round(a)}% daripada jangka hayat
` + M.SURV.types.map(T => `${T.name} ${r(M.survivors(T.k, a))}`).join('   '); }
      case 'over': { const t = M.overT(c); return `tahun ${F(t, 1)}   N ${r(M.overN(t))}   K ${r(M.OVER.K)}
stok makanan ${pct(M.overF(t))} daripada yang belum disentuh`; }
      case 'grow': { const t = M.growT(c), N = M.sN(t); return `tahun ${F(t, 1)}   N ${r(N)}   K ${M.GROW.K}
pertumbuhan bagi setiap individu ${F(M.perCap(N), 3)} setahun`; }
      case 'ages': return M.AGES.pops.map((p, i) => `${p.name.toLowerCase().padEnd(15)} bawah 15 ${pct(M.YOUNG[i])}   65+ ${pct(M.OLD[i])}`).join('\n');
      case 'tfr': return `wanita setiap generasi, bermula daripada ${M.TFR.start}
` + M.TFR.cases.map(cs => `TFR ${cs.tfr}: ${Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(cs.tfr, n))).join(' → ')}`).join('   ');
      case 'rni': { const t = M.dblT(c); return `RNI (${M.NIGER.cbr} − ${M.NIGER.cdr}) / 10 = ${M.NIGER_RNI}%   penggandaan ≈ ${Math.round(M.NIGER_DBL)} tahun
tahun ${F(t, 1)}   populasi ${F(M.dblN(t))} × permulaan`; }
      case 'dtm': { const x = M.dtmX(c); return `peringkat ${M.stageOf(x) + 1}   kelahiran ${F(M.cbr(x), 1)}   kematian ${F(M.cdr(x), 1)} setiap 1,000
pertambahan semula jadi ${F(M.rni(M.cbr(x), M.cdr(x)))}%   populasi ${F(M.dtmPop(x), 1)} × permulaan`; }
    }
    return '';
  },
});
