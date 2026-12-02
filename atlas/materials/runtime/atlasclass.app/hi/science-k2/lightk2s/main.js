// Chapter 4 of Science K–2: light and sound, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `drum: ${M.shake0(c) > 0.1 ? 'shaking' : 'still'}`;
      case 'string': return `string: ${M.sounding1(c) ? "काँप रहा है\nध्वनि: हाँ" : "स्थिर है\nध्वनि: नहीं"}`;
      case 'see': return `flashlight ${M.on2(c) > 0.5 ? 'on' : 'off'}`;
      case 'block': { const s = M.SHEETS3[M.which3(c)]; return `${s.name}
से गुज़रा प्रकाश: ${Math.round(100 * M.passNow3(c))}%`; }
      case 'mirror': return `दर्पण ${Math.round(-M.TURN4(c))}° घुमाया गया`;
      case 'phone': return `${M.BLINKS5} में से ${M.blinksSeen5(c)} बार टिमटिमाई`;
    }
    return '';
  },
});
