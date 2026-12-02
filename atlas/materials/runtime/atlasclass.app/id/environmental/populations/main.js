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
      case 'niche': { const d = M.dieOff(c); return `kematian massal ${pct(d)}
makanan ditemukan   spesialis ${pct(M.food('spec', d))}   generalis ${pct(M.food('gen', d))}`; }
      case 'rk': return `anak terseleksi-r hidup ${M.rAlive(c)} dari ${M.RK.r.young}
anak terseleksi-K hidup ${M.RK.K.live} dari ${M.RK.K.young}`;
      case 'surv': { const a = M.survAge(c); return `usia ${Math.round(a)}% dari rentang hidup
` + M.SURV.types.map(T => `${T.name} ${r(M.survivors(T.k, a))}`).join('   '); }
      case 'over': { const t = M.overT(c); return `tahun ${F(t, 1)}   N ${r(M.overN(t))}   K ${r(M.OVER.K)}
persediaan makanan ${pct(M.overF(t))} dari yang utuh`; }
      case 'grow': { const t = M.growT(c), N = M.sN(t); return `tahun ${F(t, 1)}   N ${r(N)}   K ${M.GROW.K}
pertumbuhan per individu ${F(M.perCap(N), 3)} per tahun`; }
      case 'ages': return M.AGES.pops.map((p, i) => `${p.name.toLowerCase().padEnd(15)} di bawah 15 ${pct(M.YOUNG[i])}   65+ ${pct(M.OLD[i])}`).join('\n');
      case 'tfr': return `perempuan per generasi, mulai dari ${M.TFR.start}
` + M.TFR.cases.map(cs => `TFR ${cs.tfr}: ${Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(cs.tfr, n))).join(' → ')}`).join('   ');
      case 'rni': { const t = M.dblT(c); return `RNI (${M.NIGER.cbr} − ${M.NIGER.cdr}) / 10 = ${M.NIGER_RNI}%   penggandaan ≈ ${Math.round(M.NIGER_DBL)} tahun
tahun ${F(t, 1)}   penduduk ${F(M.dblN(t))} × awal`; }
      case 'dtm': { const x = M.dtmX(c); return `tahap ${M.stageOf(x) + 1}   kelahiran ${F(M.cbr(x), 1)}   kematian ${F(M.cdr(x), 1)} per 1,000
pertambahan alami ${F(M.rni(M.cbr(x), M.cdr(x)))}%   penduduk ${F(M.dtmPop(x), 1)} × awal`; }
    }
    return '';
  },
});
