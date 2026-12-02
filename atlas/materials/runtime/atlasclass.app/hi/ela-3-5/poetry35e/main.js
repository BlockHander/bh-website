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
      case 'stanza': { const k = M.RHYMES.filter((_, i) => M.rhymeK(c, i) > 0.9).length; return `${M.LINES} पंक्तियाँ, ${M.STANZAS} छंद
जुड़ी तुकें: ${M.RHYMES.length} में से ${k}`; }
      case 'simile': return `${M.SIMILE.main} ${M.SIMILE.comp} जैसा है
${M.SIMILE.traits.filter(t => t[1]).length} गुण साथ जाते हैं, ${M.SIMILE.traits.filter(t => !t[1]).length} नहीं`;
      case 'pers': return `${M.PERS.thing}: ${M.PERS.human.join(', ')}`;
      case 'idiom': return M.swing4(c) > 0.5 ? `meaning: ${M.IDIOMS[0].means}` : `literal: ${M.IDIOMS[0].literal}`;
      case 'stage': { const k = M.line5(c); return `${M.SCRIPT.length} में से पंक्ति ${k + 1}: ${M.SCRIPT[k][0]}`; }
      case 'sound': return `onomatopoeia: ${M.word6(c)}`;
    }
    return '';
  },
});
