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
      case 'sortbox': return `${M.TOPIC}: đã xếp ${M.FACTS.filter((_, i) => M.sort1(c, i) > 0.98).length} trên ${M.FACTS.length} sự kiện`;
      case 'develop': return `đã thêm các phần: ${M.KINDS.filter((_, i) => M.grow2(c, i) > 0.95).length} trên ${M.KINDS.length}`;
      case 'precise': return `đã thay ${M.PRECISE.filter((_, i) => M.swap3(c, i) > 0.95).length} trên ${M.PRECISE.length}`;
      case 'timeline': { const k = Math.round(M.walk4(c)); return `sự kiện ${k + 1} trên ${M.STORY.length}: ${M.STORY[k][0]}`; }
      case 'show': return `đang hiện các chi tiết: ${M.SHOW.filter((_, i) => M.show5(c, i) > 0.95).length} trên ${M.SHOW.length}`;
      case 'tracks': { const [w, r] = M.HOPS[M.hop6(c)]; return `${w}
bây giờ với ${r ? "Dad" : "Maya"}`; }
    }
    return '';
  },
});
