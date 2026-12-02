// Chapter 8: a growing nation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 8,   // open with the country reaching the Pacific
  lookKeys: ['route', 'lp'],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'grow': { const y = M.coverYear(c), a = M.acqAt(y); return `${Math.round(y)}${a ? `
terkini: ${a[1]}, ${a[0]}` : ''}`; }
      case 'routes': {
        const pct = `${Math.round(100 * M.travel(c))}% daripada perjalanan`;
        return [`Lewis dan Clark, 1804–1806: ${pct}`, `Oregon Trail: ${pct}`, `Trail of Tears, ${M.REMOVAL.march}: ${pct}`, `kereta api bertemu: ${M.RAIL.met}
${pct}`][Math.round(page.look.route)];
      }
    }
    return '';
  },
});
