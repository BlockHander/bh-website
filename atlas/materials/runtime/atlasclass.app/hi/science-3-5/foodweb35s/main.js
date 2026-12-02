// Chapter 9: food webs and the cycle of matter, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the willow grown, the energy reaching the fox
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'willow': return `वर्ष ${M.year(c)}
पेड़ ${M.WILLOW.start} lb → लगभग ${M.WILLOW.end} lb; मिट्टी का घटाव ${M.WILLOW.lostOz} oz`;
      case 'chain': { const i = Math.min(2, Math.floor(M.along(c))); return `${M.CHAIN[i]} → ${M.CHAIN[i + 1]}
हर चरण में लगभग 1/${M.TENTH} आगे जाता है`; }
      case 'web': { const i = Math.min(M.PATH3.length - 2, Math.floor(M.step3(c))); return `${M.PATH3[i]} → ${M.PATH3[i + 1]}
जाल में ${M.EATS.length} कड़ियाँ`; }
      case 'cycle': return `पदार्थ अभी यहाँ है: ${M.stage4(c)}`;
    }
    return '';
  },
});
