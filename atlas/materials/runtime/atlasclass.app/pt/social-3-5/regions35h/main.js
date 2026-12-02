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
${M.REGIONS.length} regiões, ${M.STATES} estados`; }
      case 'land': return page.lit === 'river' ? `Rio Mississippi: ${Math.round(100 * M.flow(c))}% desenhado
Lago Itasca → Golfo do México` : `${M.RANGES.length} cadeias de montanhas mostradas`;
      case 'res': return `renováveis ${M.RENEW}, não renováveis ${M.RESOURCES.length - M.RENEW}`;
      case 'caps': { const r = M.CAPITALS[M.capAt(c)]; return `${M.NAMES[r[0]]}: capital ${r[1]}
maior cidade ${r[4]}`; }
    }
    return '';
  },
});
