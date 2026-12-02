// Chapter 5 of Science K–2: plant and animal parts, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `${M.PARTS[M.showPart0(c)].name.toLowerCase()}:\n${M.PARTS[M.showPart0(c)].job}`;
      case 'plant': return "nước: rễ → thân → lá";
      case 'animal': return `đầu rùa: ${M.hide2(c) > 0.5 ? 'inside' : 'out'}`;
      case 'burr': return `quả gai: ${M.stick3(c) > 0.9 ? 'stuck' : 'loose'}
miếng dán: ${M.close3(c) > 0.9 ? 'closed' : 'open'}`;
      case 'nest': return M.beg4(c) ? "chim non: đang kêu" : "chim non: đã được cho ăn";
      case 'family': { const k = M.look5(c); return k ? `con non ${k} trên ${M.PUPS5}` : "bố mẹ"; }
    }
    return '';
  },
});
