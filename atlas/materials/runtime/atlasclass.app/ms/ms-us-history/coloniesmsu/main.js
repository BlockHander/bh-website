// US History and Civics, chapter 1: the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ROUTE = { 1: "peringkat 1: rum dan barangan besi ke Afrika Barat", 2: "peringkat 2: Laluan Tengah (Middle Passage) ke Hindia Barat", 3: "peringkat 3: gula dan molasses ke New England" };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['ne', 'mid', 'ches', 'south'],
  buildWorld,
  // reduced motion: all thirteen colonies up, a ship mid-ocean
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.foundYear(c); return `${Math.floor(y)} · ${M.foundedBy(y)} daripada 13 koloni telah diasaskan`; }
      case 'trade': return ROUTE[M.legOn(c)];
      default: return '';
    }
  },
});
