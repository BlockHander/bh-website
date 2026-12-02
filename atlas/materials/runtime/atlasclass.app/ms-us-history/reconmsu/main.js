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
      case 'amend': { const [n, , r] = M.AMENDS[M.amAt(c)]; return `the ${n}th Amendment, ratified ${r}`; }
      case 'south': { const y = M.reYear(c); return `${Math.floor(y)} · ${M.readmitted(y)} of ${M.STATES.length} readmitted${page.look.end ? ` · ${M.redeemed(y)} with Reconstruction ended` : ''}`; }
      case 'share': return `${M.SHARE.bales} bales: landowner ${M.ownerBales()} · store ${M.SHARE.store} · family ${M.kept()}\n(a made-up example)`;
      default: return '';
    }
  },
});
