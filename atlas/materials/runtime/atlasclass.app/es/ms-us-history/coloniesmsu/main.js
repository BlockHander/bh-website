// US History and Civics, chapter 1: the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ROUTE = { 1: "tramo 1: ron y artículos de hierro a África Occidental", 2: "tramo 2: el Pasaje Intermedio hacia las Indias Occidentales", 3: "tramo 3: azúcar y melaza a Nueva Inglaterra" };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['ne', 'mid', 'ches', 'south'],
  buildWorld,
  // reduced motion: all thirteen colonies up, a ship mid-ocean
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.foundYear(c); return `${Math.floor(y)} · ${M.foundedBy(y)} de 13 colonias fundadas`; }
      case 'trade': return ROUTE[M.legOn(c)];
      default: return '';
    }
  },
});
