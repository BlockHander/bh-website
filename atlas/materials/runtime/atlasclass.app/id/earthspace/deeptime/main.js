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
      case 'decay': { const n = M.halvesAt(c), p = M.parentsAt(n); return `${F(n, 2)} waktu paruh   induk ${p}   anak ${M.DECAY.n - p}
induk yang diharapkan: ${F(100 * M.left(n), 1)}`; }
      case 'age': return `Bumi: ${M.EARTH_AGE} ± ${M.EARTH_ERR} miliar tahun
dasar laut tertua: sekitar ${M.OLDEST_FLOOR} juta tahun`;
      case 'seafloor': { const km = M.probeKm(c); return `inti bor ${k(km)} km dari punggungan
umur = jarak ÷ ${M.FLOOR.halfRate} cm/tahun = ${F(M.ageAt(km))} juta tahun`; }
      case 'clock': { const h = M.clockNow(c); return `${M.hm(h)} pada jam
${F(M.EARTH_AGE * (1 - h / 24), 3)} miliar tahun lalu`; }
      case 'oxygen': { const g = M.oxyGa(c); return `${F(g, 2)} miliar tahun lalu
oksigen ${M.o2At(g) < 0.01 && M.o2At(g) > 0 ? '< 1' : Math.round(100 * M.o2At(g))}% dari kadar sekarang (skematis)`; }
    }
    return '';
  },
});
