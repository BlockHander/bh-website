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
      case 'ten': { const [n, w] = M.TEN[M.readAt(c)]; return `第 ${n} 修正案
${w}`; }
      case 'five': return `${M.FIVE[M.fiveAt(c)]}自由`;
      case 'amend': return `众议院需要 ${M.NEED.house} 中的 ${Math.round(M.NEED.house * M.congressK(c))} · 参议院 ${M.NEED.senate} 中的 ${Math.round(M.NEED.senate * M.congressK(c))}
各州需要 ${M.NEED.states} 中的 ${M.statesN(c)}`;
      case 'citizen': { const k = Math.min(M.stepNow(c), M.STEPS.length); return k ? `第 ${k} 步:${M.STEPS[k - 1]}` : "成为公民之路"; }
      default: return '';
    }
  },
});
