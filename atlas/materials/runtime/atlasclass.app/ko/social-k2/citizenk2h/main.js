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
      case 'open': return `줄무늬 ${M.STRIPES4}개
별 ${M.STARS4}개`;
      case 'help': return M.give1(c) > 0.99 || M.drop1(c) < 0.01 ? "책: 손에 들고 있음" : "책: 바닥에 떨어짐";
      case 'vote': { const [a, b] = M.tally2(M.cast2(c)); return `${M.CHOICES2[0]} ${a}  ${M.CHOICES2[1]} ${b}`; }
      case 'leaders': { const [lvl, who] = M.LEVELS3[M.level3(c)]; return `${lvl}: ${who}`; }
      case 'flag': return `줄무늬 ${M.stripes4(c)}
별 ${M.stars4(c)}`;
      case 'july': return `${M.year5(c)}\n${M.year5(c) - M.Y0} years`;
    }
    return '';
  },
});
