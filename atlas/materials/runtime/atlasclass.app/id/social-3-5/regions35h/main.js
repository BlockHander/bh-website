// Chapter 2: regions of the United States, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'regions': { const r = M.REGIONS[M.regionAt(c)]; return `${r.name}: ${r.states.length} negara bagian
${M.REGIONS.length} wilayah, ${M.STATES} negara bagian`; }
      case 'land': return page.lit === 'river' ? `Sungai Mississippi: ${Math.round(100 * M.flow(c))}% tergambar
Danau Itasca → Teluk Meksiko` : `${M.RANGES.length} pegunungan ditampilkan`;
      case 'res': return `terbarukan ${M.RENEW}, tak terbarukan ${M.RESOURCES.length - M.RENEW}`;
      case 'caps': { const r = M.CAPITALS[M.capAt(c)]; return `${M.NAMES[r[0]]}: ibu kota ${r[1]}
kota terbesar ${r[4]}`; }
    }
    return '';
  },
});
