// English 6–8, chapter 2: theme and point of view, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; each scene loops on its own M.RUN and holds M.STILL with reduced motion
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'theme': { const u = M.U(s, 'theme'), n = M.DETAILS.filter((d, i) => d.theme && M.riseU(u, i) > 0.95).length; return `주제를 담은 세부 내용: ${M.DETAILS.filter(d => d.theme).length}개 중 ${n}개`; }
      case 'develop': { const p = M.developAt(M.U(s, 'develop')); return `지금까지 읽은 부분: ${M.DEVELOP[Math.min(2, Math.floor(p))].part}`; }
      case 'summary': { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return `${d.keep ? 'keep' : 'cut'}: ${d.why}`; }
      case 'pov': { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return `${P.name}
들어간 마음: ${P.sees.length}`; }
      case 'irony': return M.revealU(M.U(s, 'irony')) > 0.5 ? "독자는 알고, 인물은 모른다" : '';
    }
    return '';
  },
});
