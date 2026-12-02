// Chapter 6 of Science K–2: patterns in the sky, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return M.clockText(c);
      case 'shadow': return M.night(c) || !isFinite(M.shadow(c)) ? M.clockText(c) : `${M.clockText(c)}
bayang-bayang ${M.shadow(c).toFixed(1)} m`;
      case 'spin': return `you: ${M.facing2(c) ? 'day' : 'night'}`;
      case 'moon': return `hari ${M.day3(c)} daripada kira-kira ${M.MONTH}`;
      case 'stars': return M.dark4(c) > 0.6 ? 'night' : 'day';
      case 'year': { const i = M.month5(c); return `${M.MONTHS[i]} 21: ${M.DAYLIGHT[i].toFixed(1)} j`; }
    }
    return '';
  },
});
