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
      case 'open': { const d = M.boxDepth(s); return `箱はガラスの ${d.toFixed(1)} ft 後ろ
描かれた幅は ${(M.BOX * M.scaleAt(-d)).toFixed(2)} ft`; }
      case 'cues': { const d = M.walker(s); return `棒は ${d.toFixed(1)} ft 後ろ
${M.POST} ft のうち ${M.drawnHeight(d).toFixed(2)} ft に描かれる`; }
      case 'one': return "消失点は1つ\n水平線の上";
      case 'two': return `消失点は2つ
見えるのは ${M.seen(M.box2y(s))}`;
      case 'air': return `尾根 ${(M.walkerAir(s) + 1).toFixed(1)} の木
濃さ ${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`;
    }
    return '';
  },
});
