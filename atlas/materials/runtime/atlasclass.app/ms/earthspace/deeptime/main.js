// Chapter 4: Earth's history, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: about one half-life gone, the clock's hand in the afternoon, oxygen just rising
  state: (clock, reduced) => ({ c: reduced ? 4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'decay': { const n = M.halvesAt(c), p = M.parentsAt(n); return `${F(n, 2)} separuh hayat   induk ${p}   anak ${M.DECAY.n - p}
induk dijangka: ${F(100 * M.left(n), 1)}`; }
      case 'age': return `Bumi: ${M.EARTH_AGE} ± ${M.EARTH_ERR} bilion tahun
dasar lautan tertua: kira-kira ${M.OLDEST_FLOOR} juta tahun`;
      case 'seafloor': { const km = M.probeKm(c); return `teras gerudi ${k(km)} km dari rabung
umur = jarak ÷ ${M.FLOOR.halfRate} cm/thn = ${F(M.ageAt(km))} juta tahun`; }
      case 'clock': { const h = M.clockNow(c); return `${M.hm(h)} pada jam
${F(M.EARTH_AGE * (1 - h / 24), 3)} bilion tahun lalu`; }
      case 'oxygen': { const g = M.oxyGa(c); return `${F(g, 2)} bilion tahun lalu
oksigen ${M.o2At(g) < 0.01 && M.o2At(g) > 0 ? '< 1' : Math.round(100 * M.o2At(g))}% daripada paras hari ini (skema)`; }
    }
    return '';
  },
});
