// Chapter 6: body structures and senses, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the lamp on, the heart mid-beat, the message on its way
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'plant': return 'water: roots → stem → leaves';
      case 'body': return `heart: ${M.perMinute(M.BEAT)} beats a minute\nlungs: ${M.perMinute(M.BREATH)} breaths a minute`;
      case 'see': return M.lampOn(c) ? 'lamp on: light bounces off the apple\nthe eye sees it' : 'lamp off: no light\nthe eye sees nothing';
      case 'react': return M.STEP(c);
    }
    return '';
  },
});
