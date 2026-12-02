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
      case 'station': return `${Math.round(M.tempAt(c))} °F, rain so far ${M.rainAt(c).toFixed(1)} in\nwind from the ${M.DAY.from}`;
      case 'year': { const m = M.monthAt(c); return `${M.MONTHS[m]}: ${M.PRECIP[m].toFixed(2)} in, ${M.TEMP[m].toFixed(1)} °F\nChicago normals, 1991–2020`; }
      case 'globe': return 'hot near the equator\ncold near the poles';
      case 'hazard': return `river ${M.flood(c) > 0.5 ? 'in flood, held back by the levee' : 'at its normal level'}${M.strike(c) ? '\nlightning hits the rod' : ''}`;
    }
    return '';
  },
});
