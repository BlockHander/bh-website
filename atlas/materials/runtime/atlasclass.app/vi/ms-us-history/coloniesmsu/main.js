// US History and Civics, chapter 1: the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ROUTE = { 1: "chặng 1: rượu rum và đồ sắt đến Tây Phi", 2: "chặng 2: Hành trình Trung gian (Middle Passage) đến Tây Ấn", 3: "chặng 3: đường và mật mía về New England" };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['ne', 'mid', 'ches', 'south'],
  buildWorld,
  // reduced motion: all thirteen colonies up, a ship mid-ocean
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.foundYear(c); return `${Math.floor(y)} · đã lập ${M.foundedBy(y)} trên 13 thuộc địa`; }
      case 'trade': return ROUTE[M.legOn(c)];
      default: return '';
    }
  },
});
