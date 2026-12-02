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
      case 'ten': { const [n, w] = M.TEN[M.readAt(c)]; return `수정 조항 ${n}
${w}`; }
      case 'five': return `${M.FIVE[M.fiveAt(c)]}의 자유`;
      case 'amend': return `하원 ${Math.round(M.NEED.house * M.congressK(c))}/${M.NEED.house} 필요 · 상원 ${Math.round(M.NEED.senate * M.congressK(c))}/${M.NEED.senate}
주 ${M.statesN(c)}/${M.NEED.states} 필요`;
      case 'citizen': { const k = Math.min(M.stepNow(c), M.STEPS.length); return k ? `${k}단계: ${M.STEPS[k - 1]}` : "시민이 되는 길"; }
      default: return '';
    }
  },
});
