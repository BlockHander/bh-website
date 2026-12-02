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
      case 'string': return `string: ${M.sounding1(c) ? "振動中\n有聲音:有" : "靜止\n有聲音:沒有"}`;
      case 'see': return `flashlight ${M.on2(c) > 0.5 ? 'on' : 'off'}`;
      case 'block': { const s = M.SHEETS3[M.which3(c)]; return `${s.name}
透過的光:${Math.round(100 * M.passNow3(c))}%`; }
      case 'mirror': return `鏡子轉了 ${Math.round(-M.TURN4(c))}°`;
      case 'phone': return `閃了 ${M.blinksSeen5(c)} 次,共 ${M.BLINKS5} 次`;
    }
    return '';
  },
});
