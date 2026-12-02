// US History and Civics, chapter 10: Reconstruction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: ['f13', 'f14', 'end'],
  buildWorld,
  // reduced motion: an amendment risen, all states readmitted, the bales divided
  state: (clock, reduced) => ({ c: reduced ? 20 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'amend': { const [n, , r] = M.AMENDS[M.amAt(c)]; return `la Enmienda ${n}, ratificada ${r}`; }
      case 'south': { const y = M.reYear(c); return `${Math.floor(y)} · ${M.readmitted(y)} de ${M.STATES.length} readmitidos${page.look.end ? ` · ${M.redeemed(y)} con la Reconstrucción terminada` : ''}`; }
      case 'share': return `${M.SHARE.bales} pacas: dueño de la tierra ${M.ownerBales()} · tienda ${M.SHARE.store} · familia ${M.kept()}
(un ejemplo inventado)`;
      default: return '';
    }
  },
});
