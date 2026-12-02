// Chapter 2 of Science K–2: sunlight, warmth and weather, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `in the sun ${M.sun0(c)}°\nin the shade ${M.shade0(c)}°`;
      case 'warm': return M.THINGS1.map(([n], i) => `${n} ${M.temp1(i, c)}°`).join('   ');
      case 'shade': return `spot ${M.ground2(c)}°\n${M.cover2(c) > 0.5 ? 'shaded' : 'in the sun'}`;
      case 'weather': { const k = M.KINDS3[M.kind3(c)]; return `${k}\n${M.TEMP3[k]}°`; }
      case 'chart': return `${M.MONTH4}: ${M.DAYS4} days`;
      case 'storm': return M.stage5(c);
    }
    return '';
  },
});
