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
      case 'articles': { const v = M.vote(c); return `${v.half ? "憲法修正" : "重要な法律"}: 必要な ${v.need} のうち、賛成 ${v.yes}${v.done ? (v.passed ? " · 可決" : " · 否決") : ''}`; }
      case 'congress': return `${M.stepOfPlan(c)}
第1回議会: 下院 ${M.HOUSE} · 上院 ${M.SENATE}`;
      case 'federal': return "国 · 共有 · 州";
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · 13州中${n}州が批准(必要数は${M.NEEDED})${n >= M.NEEDED ? "\n憲法が発効する" : ''}`; }
      default: return '';
    }
  },
});
