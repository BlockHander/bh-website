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
      case 'plant': return "air: akar → batang → daun";
      case 'body': return `jantung: ${M.perMinute(M.BEAT)} degupan seminit
peparu: ${M.perMinute(M.BREATH)} nafas seminit`;
      case 'see': return M.lampOn(c) ? "lampu dipasang: cahaya dipantulkan oleh epal\nmata melihatnya" : "lampu dipadam: tiada cahaya\nmata tidak melihat apa-apa";
      case 'react': return M.STEP(c);
    }
    return '';
  },
});
