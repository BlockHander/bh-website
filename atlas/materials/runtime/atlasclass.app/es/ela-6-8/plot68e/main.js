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
      case 'arc': { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return k < 0 ? "la historia comienza" : `${M.EVENTS[k].part}
tensión ${M.EVENTS[k].t} de 10 (una lectura)`; }
      case 'conflict': { const c = M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))]; return `${c.kind}\n${M.INTERNAL.includes(c.key) ? 'internal' : 'external'}`; }
      case 'interact': { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return `${L.from} → ${L.to}`; }
      case 'change': { const p = M.changeAt(M.U(s, 'change')); return `confianza de Nadia ${M.level(M.NADIA, p).toFixed(1)}
severidad de la Sra. Ortiz ${M.level(M.ORTIZ, p).toFixed(1)}`; }
      case 'dialogue': return `esta línea ${M.ROLES[M.roleAt(M.U(s, 'dialogue'))].role}`;
    }
    return '';
  },
});
