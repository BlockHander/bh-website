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
      case 'ten': { const [n, w] = M.TEN[M.readAt(c)]; return `संशोधन ${n}
${w}`; }
      case 'five': return `${M.FIVE[M.fiveAt(c)]} की स्वतंत्रता`;
      case 'amend': return `प्रतिनिधि सभा ${M.NEED.house} में से ${Math.round(M.NEED.house * M.congressK(c))} चाहिए · सीनेट ${M.NEED.senate} में से ${Math.round(M.NEED.senate * M.congressK(c))}
राज्य ${M.NEED.states} में से ${M.statesN(c)} चाहिए`;
      case 'citizen': { const k = Math.min(M.stepNow(c), M.STEPS.length); return k ? `चरण ${k}: ${M.STEPS[k - 1]}` : "नागरिकता का रास्ता"; }
      default: return '';
    }
  },
});
