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
      case 'open': { const d = M.boxDepth(s); return `盒子在玻璃後方 ${d.toFixed(1)} ft
畫出來寬 ${(M.BOX * M.scaleAt(-d)).toFixed(2)} ft`; }
      case 'cues': { const d = M.walker(s); return `柱子在後方 ${d.toFixed(1)} ft
畫出來是 ${M.drawnHeight(d).toFixed(2)}，總高 ${M.POST} ft`; }
      case 'one': return "1 個消失點\n在地平線上";
      case 'two': return `2 個消失點
你看到它的${M.seen(M.box2y(s))}`;
      case 'air': return `第 ${(M.walkerAir(s) + 1).toFixed(1)} 道山稜上的樹
強度 ${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`;
    }
    return '';
  },
});
