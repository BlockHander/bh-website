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
      case 'cycle': return `peringkat ${M.cycStep(c) + 1} daripada ${M.CYCLE.length}
${M.CYCLE[M.cycStep(c)]}`;
      case 'five': return `${M.FIVE.length} hubungan
kawan ialah satu-satunya yang setara`;
      case 'qin': return `bahagian tembok yang dibina: ${M.secsUp(c)} daripada ${M.WALL_N}
wang: ${M.coinMix(c) > 0.5 ? "satu syiling Qin" : `${M.COINS.length} kinds`}`;
      case 'silk': return `Han, kira-kira 100 BCE
sutera ke barat · kuda, kaca, emas ke timur`;
      default: return '';
    }
  },
});
