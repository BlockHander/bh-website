// US History and Civics, chapter 1: the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ROUTE = { 1: "etape 1: rum dan barang besi ke Afrika Barat", 2: "etape 2: Jalur Tengah (Middle Passage) ke Hindia Barat", 3: "etape 3: gula dan molase ke New England" };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['ne', 'mid', 'ches', 'south'],
  buildWorld,
  // reduced motion: all thirteen colonies up, a ship mid-ocean
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.foundYear(c); return `${Math.floor(y)} · ${M.foundedBy(y)} dari 13 koloni didirikan`; }
      case 'trade': return ROUTE[M.legOn(c)];
      default: return '';
    }
  },
});
