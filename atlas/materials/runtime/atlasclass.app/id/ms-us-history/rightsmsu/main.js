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
      case 'ten': { const [n, w] = M.TEN[M.readAt(c)]; return `Amandemen ${n}
${w}`; }
      case 'five': return `kebebasan ${M.FIVE[M.fiveAt(c)]}`;
      case 'amend': return `DPR ${Math.round(M.NEED.house * M.congressK(c))} dari ${M.NEED.house} yang dibutuhkan · Senat ${Math.round(M.NEED.senate * M.congressK(c))} dari ${M.NEED.senate}
negara bagian ${M.statesN(c)} dari ${M.NEED.states} yang dibutuhkan`;
      case 'citizen': { const k = Math.min(M.stepNow(c), M.STEPS.length); return k ? `langkah ${k}: ${M.STEPS[k - 1]}` : "jalan menuju kewarganegaraan"; }
      default: return '';
    }
  },
});
