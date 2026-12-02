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
      case 'dance': { const b = M.bee(M.U(s, 'dance')); return `搖擺段(waggle run):在正上方右邊 ${M.ANGLE}°
飛行方向:在太陽右邊 ${M.ANGLE}°
${b.run ? "搖擺段(waggle run)" : "回程繞圈"}`; }
      case 'central': { const u = M.U(s, 'central'); return `已放好的細節:${M.DETAILS.length} 個中的 ${M.DETAILS.filter((_, i) => M.riseU(u, i) > 0.95).length} 個`; }
      case 'cite': return `evidence: ${M.EVIDENCE[M.citeAt(M.U(s, 'cite'))].strength}`;
      case 'structures': { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return `${st.name}\n${st.signal}`; }
      case 'para': return `句子:${M.ARTICLE[M.PARA].length} 個中的 ${Math.min(3, Math.floor(M.stackAt(M.U(s, 'para')) + 0.2))} 個`;
    }
    return '';
  },
});
