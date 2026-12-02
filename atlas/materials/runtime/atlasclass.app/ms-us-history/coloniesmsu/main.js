// US History and Civics, chapter 1: the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ROUTE = { 1: 'leg 1: rum and iron goods to West Africa', 2: 'leg 2: the Middle Passage to the West Indies', 3: 'leg 3: sugar and molasses to New England' };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['ne', 'mid', 'ches', 'south'],
  buildWorld,
  // reduced motion: all thirteen colonies up, a ship mid-ocean
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.foundYear(c); return `${Math.floor(y)} · ${M.foundedBy(y)} of 13 colonies founded`; }
      case 'trade': return ROUTE[M.legOn(c)];
      default: return '';
    }
  },
});
