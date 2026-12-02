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
      case 'sortbox': return `${M.TOPIC}: ${M.FACTS.filter((_, i) => M.sort1(c, i) > 0.98).length} dari ${M.FACTS.length} fakta sudah dipilah`;
      case 'develop': return `bagian yang ditambahkan: ${M.KINDS.filter((_, i) => M.grow2(c, i) > 0.95).length} dari ${M.KINDS.length}`;
      case 'precise': return `diganti ${M.PRECISE.filter((_, i) => M.swap3(c, i) > 0.95).length} dari ${M.PRECISE.length}`;
      case 'timeline': { const k = Math.round(M.walk4(c)); return `peristiwa ${k + 1} dari ${M.STORY.length}: ${M.STORY[k][0]}`; }
      case 'show': return `detail yang ditampilkan: ${M.SHOW.filter((_, i) => M.show5(c, i) > 0.95).length} dari ${M.SHOW.length}`;
      case 'tracks': { const [w, r] = M.HOPS[M.hop6(c)]; return `${w}
sekarang dengan ${r ? "Dad" : "Maya"}`; }
    }
    return '';
  },
});
