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
      case 'regions': { const r = M.REGIONS[M.regionAt(c)]; return `${r.name}: ${r.states.length} negeri
${M.REGIONS.length} wilayah, ${M.STATES} negeri`; }
      case 'land': return page.lit === 'river' ? `Sungai Mississippi: ${Math.round(100 * M.flow(c))}% dilukis
Tasik Itasca → Teluk Mexico` : `${M.RANGES.length} banjaran gunung ditunjukkan`;
      case 'res': return `boleh diperbaharui ${M.RENEW}, tidak boleh diperbaharui ${M.RESOURCES.length - M.RENEW}`;
      case 'caps': { const r = M.CAPITALS[M.capAt(c)]; return `${M.NAMES[r[0]]}: ibu negeri ${r[1]}
bandar raya terbesar ${r[4]}`; }
    }
    return '';
  },
});
