// Chapter 6 of Social Studies K–2: being a good citizen, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `${M.STRIPES4} sọc
${M.STARS4} ngôi sao`;
      case 'help': return M.give1(c) > 0.99 || M.drop1(c) < 0.01 ? "sách: trên tay" : "sách: trên sàn";
      case 'vote': { const [a, b] = M.tally2(M.cast2(c)); return `${M.CHOICES2[0]} ${a}  ${M.CHOICES2[1]} ${b}`; }
      case 'leaders': { const [lvl, who] = M.LEVELS3[M.level3(c)]; return `${lvl}: ${who}`; }
      case 'flag': return `sọc ${M.stripes4(c)}
sao ${M.stars4(c)}`;
      case 'july': return `${M.year5(c)}\n${M.year5(c) - M.Y0} years`;
    }
    return '';
  },
});
