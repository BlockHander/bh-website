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
      case 'plant': return "água: raízes → caule → folhas";
      case 'animal': return `cabeça da tartaruga: ${M.hide2(c) > 0.5 ? 'inside' : 'out'}`;
      case 'burr': return `carrapicho: ${M.stick3(c) > 0.9 ? 'stuck' : 'loose'}
fita: ${M.close3(c) > 0.9 ? 'closed' : 'open'}`;
      case 'nest': return M.beg4(c) ? "filhotes: piando" : "filhotes: alimentados";
      case 'family': { const k = M.look5(c); return k ? `filhote ${k} de ${M.PUPS5}` : "o adulto"; }
    }
    return '';
  },
});
