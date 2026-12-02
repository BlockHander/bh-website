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
      case 'cycle': return `tahap ${M.cycStep(c) + 1} dari ${M.CYCLE.length}
${M.CYCLE[M.cycStep(c)]}`;
      case 'five': return `${M.FIVE.length} hubungan
sahabat adalah satu-satunya yang setara`;
      case 'qin': return `bagian tembok yang dibangun: ${M.secsUp(c)} dari ${M.WALL_N}
uang: ${M.coinMix(c) > 0.5 ? "satu koin Dinasti Qin" : `${M.COINS.length} kinds`}`;
      case 'silk': return `Dinasti Han, sekitar 100 SM
sutra ke barat · kuda, kaca, emas ke timur`;
      default: return '';
    }
  },
});
