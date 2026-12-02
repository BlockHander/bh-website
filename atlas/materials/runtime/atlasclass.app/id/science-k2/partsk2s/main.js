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
      case 'plant': return "air: akar → batang → daun";
      case 'animal': return `kepala kura-kura: ${M.hide2(c) > 0.5 ? 'inside' : 'out'}`;
      case 'burr': return `buah berduri: ${M.stick3(c) > 0.9 ? 'stuck' : 'loose'}
perekat: ${M.close3(c) > 0.9 ? 'closed' : 'open'}`;
      case 'nest': return M.beg4(c) ? "anak burung: berkicau" : "anak burung: disuapi";
      case 'family': { const k = M.look5(c); return k ? `anak ${k} dari ${M.PUPS5}` : "induknya"; }
    }
    return '';
  },
});
