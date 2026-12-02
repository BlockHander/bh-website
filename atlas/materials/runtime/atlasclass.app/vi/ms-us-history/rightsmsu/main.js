// US History and Civics, chapter 5: the Bill of Rights and citizenship, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['first', 'accused', 'other'],
  buildWorld,
  // reduced motion: the First Amendment risen, the states past three-fourths, the walker at the oath
  state: (clock, reduced) => ({ c: reduced ? 31.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ten': { const [n, w] = M.TEN[M.readAt(c)]; return `Tu chính án ${n}
${w}`; }
      case 'five': return `quyền tự do ${M.FIVE[M.fiveAt(c)]}`;
      case 'amend': return `Hạ viện ${Math.round(M.NEED.house * M.congressK(c))} trên ${M.NEED.house} cần thiết · Thượng viện ${Math.round(M.NEED.senate * M.congressK(c))} trên ${M.NEED.senate}
các bang ${M.statesN(c)} trên ${M.NEED.states} cần thiết`;
      case 'citizen': { const k = Math.min(M.stepNow(c), M.STEPS.length); return k ? `bước ${k}: ${M.STEPS[k - 1]}` : "con đường trở thành công dân"; }
      default: return '';
    }
  },
});
