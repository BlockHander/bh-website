// Chapter 6 of Reading and Writing K–2: writing, on the shared book.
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
      case 'open': { const n = M.s0(c); return n ? `ayat ${n} daripada ${M.PAGE0.length}` : ''; }
      case 'opinion': { const n = M.o1(c); return n ? `${M.OPIN1[n - 1][0]}` : ''; }
      case 'linking': { const n = M.l2(c); return n ? `perkataan penghubung: ${M.LINK2[n - 1][1]}` : ''; }
      case 'inform': { const n = M.i3(c); return n ? `${M.INFO3[n - 1][0]}: ${M.INFO3[n - 1][1]}` : ''; }
      case 'narrate': { const n = M.s4(c); return n ? `${M.STORY4[n - 1][0]}: ${M.STORY4[n - 1][1]}` : ''; }
      case 'revise': return M.grow5(c) > 0.5 ? `words: ${M.AFTER5.length}` : `words: ${M.BEFORE5.length}`;
    }
    return '';
  },
});
