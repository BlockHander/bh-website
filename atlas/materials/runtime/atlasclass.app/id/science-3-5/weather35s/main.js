// Chapter 3: weather and climate, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the gauge filling, most of the year drawn, the river high
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'station': return `${Math.round(M.tempAt(c))} °F, hujan sejauh ini ${M.rainAt(c).toFixed(1)} in
angin dari ${M.DAY.from}`;
      case 'year': { const m = M.monthAt(c); return `${M.MONTHS[m]}: ${M.PRECIP[m].toFixed(2)} in, ${M.TEMP[m].toFixed(1)} °F
Rata-rata normal Chicago, 1991–2020`; }
      case 'globe': return "panas di dekat khatulistiwa\ndingin di dekat kutub";
      case 'hazard': return `river ${M.flood(c) > 0.5 ? "saat banjir, ditahan oleh tanggul" : "pada tinggi normalnya"}${M.strike(c) ? "\npetir menyambar penangkal petir" : ''}`;
    }
    return '';
  },
});
