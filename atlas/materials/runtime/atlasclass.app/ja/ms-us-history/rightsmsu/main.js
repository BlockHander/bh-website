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
      case 'ten': { const [n, w] = M.TEN[M.readAt(c)]; return `修正第${n}条
${w}`; }
      case 'five': return `${M.FIVE[M.fiveAt(c)]}の自由`;
      case 'amend': return `下院 ${M.NEED.house}人中${Math.round(M.NEED.house * M.congressK(c))}人が必要 · 上院 ${M.NEED.senate}人中${Math.round(M.NEED.senate * M.congressK(c))}人
州 ${M.NEED.states}州中${M.statesN(c)}州が必要`;
      case 'citizen': { const k = Math.min(M.stepNow(c), M.STEPS.length); return k ? `ステップ ${k}：${M.STEPS[k - 1]}` : "市民権への道"; }
      default: return '';
    }
  },
});
