// World History 6–7, chapter 6: ancient China, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['silk'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 19 : clock }),   // 19 s: the Qin and Han on the map, the wall half built
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.yearOf(c); return `${M.yr(y)}\nruling: ${M.dynName(y)}`; }
      case 'cycle': return `stage ${M.cycStep(c) + 1} of ${M.CYCLE.length}\n${M.CYCLE[M.cycStep(c)]}`;
      case 'five': return `${M.FIVE.length} relationships\nfriends are the only equals`;
      case 'qin': return `wall sections built: ${M.secsUp(c)} of ${M.WALL_N}\nmoney: ${M.coinMix(c) > 0.5 ? 'one Qin coin' : `${M.COINS.length} kinds`}`;
      case 'silk': return `the Han, about 100 BCE\nsilk west · horses, glass, gold east`;
      default: return '';
    }
  },
});
