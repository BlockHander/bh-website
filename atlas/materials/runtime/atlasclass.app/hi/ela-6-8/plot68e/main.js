// English 6–8, chapter 1: plot, conflict and character, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; each scene loops on its own M.RUN and holds M.STILL with reduced motion
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'arc': { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return k < 0 ? "कहानी शुरू होती है" : `${M.EVENTS[k].part}
तनाव 10 में से ${M.EVENTS[k].t} (एक आकलन)`; }
      case 'conflict': { const c = M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))]; return `${c.kind}\n${M.INTERNAL.includes(c.key) ? 'internal' : 'external'}`; }
      case 'interact': { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return `${L.from} → ${L.to}`; }
      case 'change': { const p = M.changeAt(M.U(s, 'change')); return `Nadia का आत्मविश्वास ${M.level(M.NADIA, p).toFixed(1)}
Mrs. Ortiz की सख़्ती ${M.level(M.ORTIZ, p).toFixed(1)}`; }
      case 'dialogue': return `यह पंक्ति ${M.ROLES[M.roleAt(M.U(s, 'dialogue'))].role}`;
    }
    return '';
  },
});
