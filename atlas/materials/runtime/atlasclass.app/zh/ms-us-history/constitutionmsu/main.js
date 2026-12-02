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
      case 'articles': { const v = M.vote(c); return `${v.half ? "一项修正案" : "一部重要法律"}:需要 ${v.need} 票,有 ${v.yes} 票赞成${v.done ? (v.passed ? " · 通过" : " · 未通过") : ''}`; }
      case 'congress': return `${M.stepOfPlan(c)}
第一届国会:众议院 ${M.HOUSE} · 参议院 ${M.SENATE}`;
      case 'federal': return "国家 · 共有 · 州";
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · 13 个州中有 ${n} 个批准（需要 ${M.NEEDED} 个）${n >= M.NEEDED ? "\n宪法生效了" : ''}`; }
      default: return '';
    }
  },
});
