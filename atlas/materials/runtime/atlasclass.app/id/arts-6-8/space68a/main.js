// Chapter 3 of Art and Music 6–8: drawing space, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const d = M.boxDepth(s); return `kotak ${d.toFixed(1)} ft di belakang kaca
digambar selebar ${(M.BOX * M.scaleAt(-d)).toFixed(2)} ft`; }
      case 'cues': { const d = M.walker(s); return `tiang ${d.toFixed(1)} ft di belakang
digambar ${M.drawnHeight(d).toFixed(2)} dari ${M.POST} ft`; }
      case 'one': return "1 titik hilang\npada garis horizon";
      case 'two': return `2 titik hilang
yang terlihat: ${M.seen(M.box2y(s))}`;
      case 'air': return `pohon pada punggung bukit ${(M.walkerAir(s) + 1).toFixed(1)}
kekuatan ${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`;
    }
    return '';
  },
});
