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
      case 'regions': { const r = M.REGIONS[M.regionAt(c)]; return `${r.name}: ${r.states.length} estados
${M.REGIONS.length} regiones, ${M.STATES} estados`; }
      case 'land': return page.lit === 'river' ? `Río Mississippi: ${Math.round(100 * M.flow(c))}% dibujado
Lago Itasca → Golfo de México` : `${M.RANGES.length} cadenas montañosas mostradas`;
      case 'res': return `renovables ${M.RENEW}, no renovables ${M.RESOURCES.length - M.RENEW}`;
      case 'caps': { const r = M.CAPITALS[M.capAt(c)]; return `${M.NAMES[r[0]]}: capital ${r[1]}
ciudad más grande ${r[4]}`; }
    }
    return '';
  },
});
