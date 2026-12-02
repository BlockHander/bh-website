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
      case 'open': { const d = M.boxDepth(s); return `box ${d.toFixed(1)} ft behind the glass\ndrawn ${(M.BOX * M.scaleAt(-d)).toFixed(2)} ft wide`; }
      case 'cues': { const d = M.walker(s); return `post ${d.toFixed(1)} ft back\ndrawn ${M.drawnHeight(d).toFixed(2)} of ${M.POST} ft`; }
      case 'one': return '1 vanishing point\non the horizon line';
      case 'two': return `2 vanishing points\nyou see its ${M.seen(M.box2y(s))}`;
      case 'air': return `tree at ridge ${(M.walkerAir(s) + 1).toFixed(1)}\nstrength ${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`;
    }
    return '';
  },
});
