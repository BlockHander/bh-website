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
      case 'organize': { const u = M.U(s, 'organize'); return `置いた事実 ${M.FACTS.length}のうち${M.FACTS.filter((_, i) => M.sortU(u, i) > 0.95).length}`; }
      case 'support': return `adding: ${M.SUPPORT[M.supportAt(M.U(s, 'support'))].kind}`;
      case 'sequence': return `語った出来事 ${M.STORY.length}のうち${Math.min(M.STORY.length, Math.floor(M.seqAt(M.U(s, 'sequence')) + 0.4))}`;
      case 'pacing': return M.paceU(M.U(s, 'pacing')) > 0.5 ? "テンポを調整：ドアの場面をゆっくりに" : "どの出来事も同じ長さ";
      case 'shift': { const sh = M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))]; return `${sh.when}: ${sh.at}`; }
    }
    return '';
  },
});
