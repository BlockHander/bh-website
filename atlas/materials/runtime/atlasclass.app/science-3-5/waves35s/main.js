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
      case 'wave': return `wavelength ${M.LAMBDA} m · amplitude ${M.AMP} m\ncrests passed the float: ${M.passed(c)}`;
      case 'compare': return `small wave ${M.SMALL} m, big wave ${M.BIG} m\nthe big one is ${M.TIMES} times as tall`;
      case 'morse': { const k = M.flashAt(c); return k < 0 ? `${M.WORD}: lamp off` : `${M.WORD}: sending ${M.WORD[M.FLASHES.list[k][2]]}, a ${M.FLASHES.list[k][1] === 1 ? 'dot' : 'dash'}`; }
      case 'pixels': return `squares received: ${M.sent(c)} of ${M.CELLS}\n1s in the picture: ${M.ONES}`;
    }
    return '';
  },
});
