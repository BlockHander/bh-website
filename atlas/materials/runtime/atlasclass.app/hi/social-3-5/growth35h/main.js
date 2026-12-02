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
नवीनतम: ${a[1]}, ${a[0]}` : ''}`; }
      case 'routes': {
        const pct = `${Math.round(100 * M.travel(c))}% रास्ता तय`;
        return [`लुईस और क्लार्क, 1804–1806: ${pct}`, `ओरेगन ट्रेल: ${pct}`, `आँसुओं का रास्ता, ${M.REMOVAL.march}: ${pct}`, `रेलमार्ग मिलते हैं: ${M.RAIL.met}
${pct}`][Math.round(page.look.route)];
      }
    }
    return '';
  },
});
