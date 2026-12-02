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
      case 'cycle': return `${M.CYCLE.length} में से चरण ${M.cycStep(c) + 1}
${M.CYCLE[M.cycStep(c)]}`;
      case 'five': return `${M.FIVE.length} संबंध
मित्र ही एकमात्र बराबर हैं`;
      case 'qin': return `बनाए गए दीवार-खंड: ${M.WALL_N} में से ${M.secsUp(c)}
मुद्रा: ${M.coinMix(c) > 0.5 ? "छिन का एक सिक्का" : `${M.COINS.length} kinds`}`;
      case 'silk': return `हान, लगभग 100 ईसा पूर्व
रेशम पश्चिम को · घोड़े, काँच, सोना पूर्व को`;
      default: return '';
    }
  },
});
