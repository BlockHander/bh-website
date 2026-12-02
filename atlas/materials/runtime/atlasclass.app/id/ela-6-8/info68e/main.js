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
      case 'dance': { const b = M.bee(M.U(s, 'dance')); return `tarian goyang: ${M.ANGLE}° ke kanan dari atas
terbang: ${M.ANGLE}° ke kanan dari matahari
${b.run ? "tarian goyang (waggle run)" : "putaran kembali"}`; }
      case 'central': { const u = M.U(s, 'central'); return `detail terpasang ${M.DETAILS.filter((_, i) => M.riseU(u, i) > 0.95).length} dari ${M.DETAILS.length}`; }
      case 'cite': return `evidence: ${M.EVIDENCE[M.citeAt(M.U(s, 'cite'))].strength}`;
      case 'structures': { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return `${st.name}\n${st.signal}`; }
      case 'para': return `kalimat ${Math.min(3, Math.floor(M.stackAt(M.U(s, 'para')) + 0.2))} dari ${M.ARTICLE[M.PARA].length}`;
    }
    return '';
  },
});
