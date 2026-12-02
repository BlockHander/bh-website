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
dilukis ${(M.BOX * M.scaleAt(-d)).toFixed(2)} ft lebar`; }
      case 'cues': { const d = M.walker(s); return `tiang ${d.toFixed(1)} ft ke belakang
dilukis ${M.drawnHeight(d).toFixed(2)} daripada ${M.POST} ft`; }
      case 'one': return "1 titik lenyap\npada garis ufuk";
      case 'two': return `2 titik lenyap
anda nampak ${M.seen(M.box2y(s))}nya`;
      case 'air': return `pokok pada banjaran ${(M.walkerAir(s) + 1).toFixed(1)}
kekuatan ${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`;
    }
    return '';
  },
});
