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
      case 'mountain': { const k = Math.round(M.walk2(c)); return `bahagian ${k + 1} daripada ${M.PLOT.length}: ${M.PLOT[k][0]}`; }
      case 'traits': return `${M.TRAIT.who}: ${M.TRAIT.trait}
bukti ${M.TRAIT.evidence.filter((_, i) => M.flyK(c, i) > 0.95).length} daripada ${M.TRAIT.evidence.length}`;
      case 'theme': return `topik: ${M.TOPIC}
tema: ${M.THEME}`;
      case 'pov': return M.pov4(c) > 0.5 ? "orang pertama: I, me" : "orang ketiga: he, she, they";
      case 'infer': return `petunjuk ${Math.min(M.step5(c), 3)} daripada 3${M.step5(c) >= 3 ? " + apa yang saya tahu" : ''}`;
      case 'compare': return `shared: ${M.VENN.both[0]}`;
    }
    return '';
  },
});
