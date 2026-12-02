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
      case 'stanza': { const k = M.RHYMES.filter((_, i) => M.rhymeK(c, i) > 0.9).length; return `${M.LINES}行、${M.STANZAS}連
むすんだ韻: ${M.RHYMES.length}組のうち${k}組`; }
      case 'simile': return `${M.SIMILE.main}は${M.SIMILE.comp}のよう
うつるとくちょう${M.SIMILE.traits.filter(t => t[1]).length}個、うつらないもの${M.SIMILE.traits.filter(t => !t[1]).length}個`;
      case 'pers': return `${M.PERS.thing}: ${M.PERS.human.join(', ')}`;
      case 'idiom': return M.swing4(c) > 0.5 ? `meaning: ${M.IDIOMS[0].means}` : `literal: ${M.IDIOMS[0].literal}`;
      case 'stage': { const k = M.line5(c); return `${M.SCRIPT.length}行のうち${k + 1}行め: ${M.SCRIPT[k][0]}`; }
      case 'sound': return `onomatopoeia: ${M.word6(c)}`;
    }
    return '';
  },
});
