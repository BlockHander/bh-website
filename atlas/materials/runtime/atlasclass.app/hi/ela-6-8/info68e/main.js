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
      case 'dance': { const b = M.bee(M.U(s, 'dance')); return `waggle run: ऊपर से ${M.ANGLE}° दाईं ओर
उड़ान: सूरज से ${M.ANGLE}° दाईं ओर
${b.run ? "the waggle run" : "वापसी का चक्कर"}`; }
      case 'central': { const u = M.U(s, 'central'); return `${M.DETAILS.length} में से ${M.DETAILS.filter((_, i) => M.riseU(u, i) > 0.95).length} ब्योरे अपनी जगह पर`; }
      case 'cite': return `evidence: ${M.EVIDENCE[M.citeAt(M.U(s, 'cite'))].strength}`;
      case 'structures': { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return `${st.name}\n${st.signal}`; }
      case 'para': return `वाक्य ${M.ARTICLE[M.PARA].length} में से ${Math.min(3, Math.floor(M.stackAt(M.U(s, 'para')) + 0.2))}`;
    }
    return '';
  },
});
