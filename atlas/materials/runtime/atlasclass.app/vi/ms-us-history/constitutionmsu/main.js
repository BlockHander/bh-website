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
      case 'articles': { const v = M.vote(c); return `${v.half ? "một tu chính án" : "một đạo luật lớn"}: ${v.yes} phiếu thuận trên ${v.need} cần thiết${v.done ? (v.passed ? " · thông qua" : " · thất bại") : ''}`; }
      case 'congress': return `${M.stepOfPlan(c)}
Quốc hội đầu tiên: Hạ viện ${M.HOUSE} · Thượng viện ${M.SENATE}`;
      case 'federal': return "quốc gia · chung · bang";
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · ${n} trên 13 bang phê chuẩn (cần ${M.NEEDED})${n >= M.NEEDED ? "\nHiến pháp có hiệu lực" : ''}`; }
      default: return '';
    }
  },
});
