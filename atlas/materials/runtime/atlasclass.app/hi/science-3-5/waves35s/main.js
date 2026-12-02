// Chapter 5: waves and information, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the float near a crest, the lamp on, most of the heart sent
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'wave': return `तरंगदैर्घ्य ${M.LAMBDA} m · आयाम ${M.AMP} m
गुटके से गुज़रे शीर्ष: ${M.passed(c)}`;
      case 'compare': return `छोटी तरंग ${M.SMALL} m, बड़ी तरंग ${M.BIG} m
बड़ी वाली ${M.TIMES} गुना ऊँची है`;
      case 'morse': { const k = M.flashAt(c); return k < 0 ? `${M.WORD}: दीपक बंद` : `${M.WORD}: ${M.WORD[M.FLASHES.list[k][2]]} भेज रहा है, एक ${M.FLASHES.list[k][1] === 1 ? 'dot' : 'dash'}`; }
      case 'pixels': return `मिले वर्ग: ${M.CELLS} में से ${M.sent(c)}
तस्वीर में 1 की संख्या: ${M.ONES}`;
    }
    return '';
  },
});
