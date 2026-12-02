// English 6–8, chapter 7: informative and narrative writing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; each scene loops on its own M.RUN and holds M.STILL with reduced motion
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'organize': { const u = M.U(s, 'organize'); return `已放入的事實 ${M.FACTS.filter((_, i) => M.sortU(u, i) > 0.95).length} / ${M.FACTS.length}`; }
      case 'support': return `adding: ${M.SUPPORT[M.supportAt(M.U(s, 'support'))].kind}`;
      case 'sequence': return `已講述的事件 ${Math.min(M.STORY.length, Math.floor(M.seqAt(M.U(s, 'sequence')) + 0.4))} / ${M.STORY.length}`;
      case 'pacing': return M.paceU(M.U(s, 'pacing')) > 0.5 ? "步調:開門那一幕放慢了" : "每個事件一樣長";
      case 'shift': { const sh = M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))]; return `${sh.when}: ${sh.at}`; }
    }
    return '';
  },
});
