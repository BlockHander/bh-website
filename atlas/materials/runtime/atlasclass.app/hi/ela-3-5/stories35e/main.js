// Chapter 2: reading stories, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'mountain': { const k = Math.round(M.walk2(c)); return `${M.PLOT.length} में से भाग ${k + 1}: ${M.PLOT[k][0]}`; }
      case 'traits': return `${M.TRAIT.who}: ${M.TRAIT.trait}
${M.TRAIT.evidence.length} में से प्रमाण ${M.TRAIT.evidence.filter((_, i) => M.flyK(c, i) > 0.95).length}`;
      case 'theme': return `विषय-वस्तु: ${M.TOPIC}
संदेश: ${M.THEME}`;
      case 'pov': return M.pov4(c) > 0.5 ? "प्रथम पुरुष: I, me" : "अन्य पुरुष: he, she, they";
      case 'infer': return `3 में से ${Math.min(M.step5(c), 3)} संकेत${M.step5(c) >= 3 ? " + जो मैं जानता हूँ" : ''}`;
      case 'compare': return `shared: ${M.VENN.both[0]}`;
    }
    return '';
  },
});
