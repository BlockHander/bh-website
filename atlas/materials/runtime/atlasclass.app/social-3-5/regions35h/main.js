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
      case 'regions': { const r = M.REGIONS[M.regionAt(c)]; return `${r.name}: ${r.states.length} states\n${M.REGIONS.length} regions, ${M.STATES} states`; }
      case 'land': return page.lit === 'river' ? `Mississippi River: ${Math.round(100 * M.flow(c))}% drawn\nLake Itasca → Gulf of Mexico` : `${M.RANGES.length} mountain ranges shown`;
      case 'res': return `renewable ${M.RENEW}, nonrenewable ${M.RESOURCES.length - M.RENEW}`;
      case 'caps': { const r = M.CAPITALS[M.capAt(c)]; return `${M.NAMES[r[0]]}: capital ${r[1]}\nlargest city ${r[4]}`; }
    }
    return '';
  },
});
