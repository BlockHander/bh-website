// Chapter 3: poetry, drama and figurative language, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'stanza': { const k = M.RHYMES.filter((_, i) => M.rhymeK(c, i) > 0.9).length; return `${M.LINES} baris, ${M.STANZAS} rangkap
rima dihubungkan: ${k} daripada ${M.RHYMES.length}`; }
      case 'simile': return `${M.SIMILE.main} seperti ${M.SIMILE.comp}
${M.SIMILE.traits.filter(t => t[1]).length} sifat dibawa, ${M.SIMILE.traits.filter(t => !t[1]).length} tidak`;
      case 'pers': return `${M.PERS.thing}: ${M.PERS.human.join(', ')}`;
      case 'idiom': return M.swing4(c) > 0.5 ? `meaning: ${M.IDIOMS[0].means}` : `literal: ${M.IDIOMS[0].literal}`;
      case 'stage': { const k = M.line5(c); return `baris ${k + 1} daripada ${M.SCRIPT.length}: ${M.SCRIPT[k][0]}`; }
      case 'sound': return `onomatopoeia: ${M.word6(c)}`;
    }
    return '';
  },
});
