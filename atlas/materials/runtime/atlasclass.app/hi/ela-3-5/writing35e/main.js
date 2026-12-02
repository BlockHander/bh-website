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
      case 'sortbox': return `${M.TOPIC}: ${M.FACTS.length} में से ${M.FACTS.filter((_, i) => M.sort1(c, i) > 0.98).length} तथ्य छाँटे गए`;
      case 'develop': return `जोड़े गए टुकड़े: ${M.KINDS.length} में से ${M.KINDS.filter((_, i) => M.grow2(c, i) > 0.95).length}`;
      case 'precise': return `${M.PRECISE.length} में से ${M.PRECISE.filter((_, i) => M.swap3(c, i) > 0.95).length} बदले गए`;
      case 'timeline': { const k = Math.round(M.walk4(c)); return `${M.STORY.length} में से घटना ${k + 1}: ${M.STORY[k][0]}`; }
      case 'show': return `ब्योरे दिख रहे हैं: ${M.SHOW.length} में से ${M.SHOW.filter((_, i) => M.show5(c, i) > 0.95).length}`;
      case 'tracks': { const [w, r] = M.HOPS[M.hop6(c)]; return `${w}
अब ${r ? "Dad" : "माया"} के साथ`; }
    }
    return '';
  },
});
