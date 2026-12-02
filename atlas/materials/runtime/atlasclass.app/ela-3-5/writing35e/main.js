// Chapter 6: informative and narrative writing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'sortbox': return `${M.TOPIC}: ${M.FACTS.filter((_, i) => M.sort1(c, i) > 0.98).length} of ${M.FACTS.length} facts sorted`;
      case 'develop': return `pieces added: ${M.KINDS.filter((_, i) => M.grow2(c, i) > 0.95).length} of ${M.KINDS.length}`;
      case 'precise': return `swapped ${M.PRECISE.filter((_, i) => M.swap3(c, i) > 0.95).length} of ${M.PRECISE.length}`;
      case 'timeline': { const k = Math.round(M.walk4(c)); return `event ${k + 1} of ${M.STORY.length}: ${M.STORY[k][0]}`; }
      case 'show': return `showing details: ${M.SHOW.filter((_, i) => M.show5(c, i) > 0.95).length} of ${M.SHOW.length}`;
      case 'tracks': { const [w, r] = M.HOPS[M.hop6(c)]; return `${w}\nnow with ${r ? 'Dad' : 'Maya'}`; }
    }
    return '';
  },
});
