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
      case 'mountain': { const k = Math.round(M.walk2(c)); return `part ${k + 1} of ${M.PLOT.length}: ${M.PLOT[k][0]}`; }
      case 'traits': return `${M.TRAIT.who}: ${M.TRAIT.trait}\nevidence ${M.TRAIT.evidence.filter((_, i) => M.flyK(c, i) > 0.95).length} of ${M.TRAIT.evidence.length}`;
      case 'theme': return `topic: ${M.TOPIC}\ntheme: ${M.THEME}`;
      case 'pov': return M.pov4(c) > 0.5 ? 'first person: I, me' : 'third person: he, she, they';
      case 'infer': return `clues ${Math.min(M.step5(c), 3)} of 3${M.step5(c) >= 3 ? ' + what I know' : ''}`;
      case 'compare': return `shared: ${M.VENN.both[0]}`;
    }
    return '';
  },
});
