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
      case 'articles': { const v = M.vote(c); return `${v.half ? "헌법 수정" : "주요 법"}: 필요한 ${v.need}표 중 찬성 ${v.yes}표${v.done ? (v.passed ? " · 통과" : " · 부결") : ''}`; }
      case 'congress': return `${M.stepOfPlan(c)}
최초의 의회: 하원 ${M.HOUSE} · 상원 ${M.SENATE}`;
      case 'federal': return "연방 · 공유 · 주";
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · 13개 주 중 ${n}개 비준(필요 ${M.NEEDED})${n >= M.NEEDED ? "\n헌법이 효력을 가져요" : ''}`; }
      default: return '';
    }
  },
});
