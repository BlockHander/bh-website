// English 6–8, chapter 8: grammar and sentences, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; each scene loops on its own M.RUN and holds M.STILL with reduced motion
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'clause': return `klausa ${M.CLAUSES.length}: ${M.CLAUSES.map(c => c.name).join(' + ')}`;
      case 'types': { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return `${t.name}\n${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}`; }
      case 'verbals': { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return `${v.name}: “${v.form}”
berfungsi sebagai ${v.job}`; }
      case 'voice': return M.voiceU(M.U(s, 'voice')) > 0.5 ? `passive: ${M.PASSIVE.join(' ')}` : `active: ${M.ACTIVE.join(' ')}`;
      case 'modifier': return M.fixU(M.U(s, 'modifier')) > 0.5 ? M.RIGHT.join(' ') : M.WRONG.join(' ');
    }
    return '';
  },
});
