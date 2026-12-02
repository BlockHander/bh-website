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
      case 'open': { const d = M.boxDepth(s); return `डिब्बा काँच के पीछे ${d.toFixed(1)} ft
${(M.BOX * M.scaleAt(-d)).toFixed(2)} ft चौड़ा खींचा गया`; }
      case 'cues': { const d = M.walker(s); return `खंभा ${d.toFixed(1)} ft पीछे
${M.POST} ft में से ${M.drawnHeight(d).toFixed(2)} खींचा गया`; }
      case 'one': return "1 अदृश्य-बिंदु\nक्षितिज रेखा पर";
      case 'two': return `2 अदृश्य-बिंदु
आपको उसका ${M.seen(M.box2y(s))} दिखता है`;
      case 'air': return `पर्वत-शृंखला ${(M.walkerAir(s) + 1).toFixed(1)} पर पेड़
प्रबलता ${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`;
    }
    return '';
  },
});
