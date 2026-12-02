// Chapter 4: reading informational text, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'table': return `${M.KEY.length} मुख्य ब्योरों पर मुख्य विचार`;
      case 'features': return `${M.FEATURES[M.feat2(c)][0]}: ${M.FEATURES[M.feat2(c)][1]}`;
      case 'structure': return `${M.STRUCT[M.struct3(c)][0]}\n${M.STRUCT[M.struct3(c)][1]}`;
      case 'domino': { const k = M.CHAIN.filter((_, i) => M.fall4(c, i) > 0.5).length; return `चरण ${M.CHAIN.length} में से ${Math.max(k, 1)}: ${M.CHAIN[Math.max(k, 1) - 1]}`; }
      case 'support': return `${M.REASONS.length} में से ${M.REASONS.filter(r => r.evidence).length} कारणों के पास प्रमाण है`;
      case 'accounts': return "प्रत्यक्ष: वहाँ मौजूद था\nपरोक्ष: बाद में जाना";
    }
    return '';
  },
});
