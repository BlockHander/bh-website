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
      case 'ten': { const [n, w] = M.TEN[M.readAt(c)]; return `Enmienda ${n}
${w}`; }
      case 'five': return `libertad de ${M.FIVE[M.fiveAt(c)]}`;
      case 'amend': return `Cámara ${Math.round(M.NEED.house * M.congressK(c))} de ${M.NEED.house} necesarios · Senado ${Math.round(M.NEED.senate * M.congressK(c))} de ${M.NEED.senate}
estados ${M.statesN(c)} de ${M.NEED.states} necesarios`;
      case 'citizen': { const k = Math.min(M.stepNow(c), M.STEPS.length); return k ? `paso ${k}: ${M.STEPS[k - 1]}` : "el camino a la ciudadanía"; }
      default: return '';
    }
  },
});
