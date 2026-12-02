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
      case 'open': { const d = M.boxDepth(s); return `hộp cách tấm kính ${d.toFixed(1)} ft
vẽ rộng ${(M.BOX * M.scaleAt(-d)).toFixed(2)} ft`; }
      case 'cues': { const d = M.walker(s); return `cột ở phía sau ${d.toFixed(1)} ft
vẽ ${M.drawnHeight(d).toFixed(2)} trên ${M.POST} ft`; }
      case 'one': return "1 điểm tụ\ntrên đường chân trời";
      case 'two': return `2 điểm tụ
bạn thấy ${M.seen(M.box2y(s))} của nó`;
      case 'air': return `cây ở dãy đồi ${(M.walkerAir(s) + 1).toFixed(1)}
độ đậm ${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`;
    }
    return '';
  },
});
