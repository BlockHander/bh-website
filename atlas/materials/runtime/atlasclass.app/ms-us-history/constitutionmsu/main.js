// US History and Civics, chapter 4: the Constitution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // reduced motion: a check drawn, the law vote done, the Great Compromise, most states ratified
  state: (clock, reduced) => ({ c: reduced ? 19 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'branches': return M.CHECKS[M.checkAt(c)][2];
      case 'articles': { const v = M.vote(c); return `${v.half ? 'an amendment' : 'a major law'}: ${v.yes} yes of ${v.need} needed${v.done ? (v.passed ? ' · passes' : ' · fails') : ''}`; }
      case 'congress': return `${M.stepOfPlan(c)}\nfirst Congress: House ${M.HOUSE} · Senate ${M.SENATE}`;
      case 'federal': return 'national · shared · state';
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · ${n} of 13 ratified (${M.NEEDED} needed)${n >= M.NEEDED ? '\nthe Constitution is in effect' : ''}`; }
      default: return '';
    }
  },
});
