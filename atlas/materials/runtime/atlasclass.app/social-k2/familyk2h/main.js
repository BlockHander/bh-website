// Chapter 2 of Social Studies K–2: families then and now, on the shared book.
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
      case 'open': return M.FAMILY0.map(([n, a]) => `${n} ${a}`).join('  ');
      case 'tree': return `${M.GEN1.length} generations`;
      case 'week': return `today: ${M.DAYS2[M.day2(c)]}`;
      case 'line': return `age ${Math.floor(M.age3(c))}`;
      case 'then': return M.PAIRS4[M.pair4(c)][0];
      case 'clues': return M.CLUES5[M.clue5(c)][0];
    }
    return '';
  },
});
