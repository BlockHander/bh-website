// English 6–8, chapter 5: evaluating arguments, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; each scene loops on its own M.RUN and holds M.STILL with reduced motion
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'build': return `까닭 ${M.REASONS.length}, 근거 ${M.REASONS.filter(r => r.evidence).length}`;
      case 'relevant': { const u = M.U(s, 'relevant'); return `관련 있는 조각 2개 중 ${Math.round(2 * M.filled(u))}개 제자리
${M.filled(u) >= 1 ? 'sufficient' : "아직 충분하지 않음"}`; }
      case 'factop': return M.STATEMENTS[M.sortAt(M.U(s, 'factop'))].fact ? "사실: 확인할 수 있음" : "의견: 사람마다 다르게 생각할 수 있음";
      case 'bias': return M.omitU(M.U(s, 'bias')) > 0.5 ? `한쪽이 빠짐
저울대가 기움` : "양쪽을 모두 저울질함";
      case 'fallacy': { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return `${f.name}\n${f.flaw}`; }
    }
    return '';
  },
});
