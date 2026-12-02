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
      case 'articles': { const v = M.vote(c); return `${v.half ? "एक संशोधन" : "एक बड़ा कानून"}: ${v.need} ज़रूरी में से ${v.yes} हाँ${v.done ? (v.passed ? " · पारित" : " · विफल") : ''}`; }
      case 'congress': return `${M.stepOfPlan(c)}
पहली कांग्रेस: हाउस ${M.HOUSE} · सीनेट ${M.SENATE}`;
      case 'federal': return "राष्ट्रीय · साझा · राज्य";
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · 13 में से ${n} ने अनुसमर्थन किया (${M.NEEDED} आवश्यक)${n >= M.NEEDED ? "\nसंविधान लागू है" : ''}`; }
      default: return '';
    }
  },
});
