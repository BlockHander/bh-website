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
      case 'ten': { const [n, w] = M.TEN[M.readAt(c)]; return `Amendment ${n}\n${w}`; }
      case 'five': return `freedom of ${M.FIVE[M.fiveAt(c)]}`;
      case 'amend': return `House ${Math.round(M.NEED.house * M.congressK(c))} of ${M.NEED.house} needed · Senate ${Math.round(M.NEED.senate * M.congressK(c))} of ${M.NEED.senate}\nstates ${M.statesN(c)} of ${M.NEED.states} needed`;
      case 'citizen': { const k = Math.min(M.stepNow(c), M.STEPS.length); return k ? `step ${k}: ${M.STEPS[k - 1]}` : 'the path to citizenship'; }
      default: return '';
    }
  },
});
