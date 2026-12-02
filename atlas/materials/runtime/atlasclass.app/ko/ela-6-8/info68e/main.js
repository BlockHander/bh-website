// English 6–8, chapter 4: reading informational text, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; each scene loops on its own M.RUN and holds M.STILL with reduced motion
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'dance': { const b = M.bee(M.U(s, 'dance')); return `꼬리 흔들기 구간: 위쪽에서 오른쪽으로 ${M.ANGLE}°
비행: 해에서 오른쪽으로 ${M.ANGLE}°
${b.run ? "꼬리 흔들기 구간" : "되돌아오는 고리"}`; }
      case 'central': { const u = M.U(s, 'central'); return `세부 내용 ${M.DETAILS.length}개 중 ${M.DETAILS.filter((_, i) => M.riseU(u, i) > 0.95).length}개 제자리`; }
      case 'cite': return `evidence: ${M.EVIDENCE[M.citeAt(M.U(s, 'cite'))].strength}`;
      case 'structures': { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return `${st.name}\n${st.signal}`; }
      case 'para': return `문장 ${M.ARTICLE[M.PARA].length}개 중 ${Math.min(3, Math.floor(M.stackAt(M.U(s, 'para')) + 0.2))}개`;
    }
    return '';
  },
});
