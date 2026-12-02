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
      case 'articles': { const v = M.vote(c); return `${v.half ? "一項修正案" : "一項重要法律"}:${v.yes} 票贊成,需要 ${v.need} 票${v.done ? (v.passed ? " · 通過" : " · 未通過") : ''}`; }
      case 'congress': return `${M.stepOfPlan(c)}
第一屆國會:眾議院 ${M.HOUSE} · 參議院 ${M.SENATE}`;
      case 'federal': return "聯邦 · 共有 · 各州";
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · 13 州中有 ${n} 州批准（需要 ${M.NEEDED}）${n >= M.NEEDED ? "\n憲法生效" : ''}`; }
      default: return '';
    }
  },
});
