// Chapter 7: Earth's changing surface, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: three layers down, the crack frozen, the canyon half cut
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'layers': { const n = M.layersDown(c); return n ? `重なった層：${n}
いちばん新しい層：${M.LAYERS[n - 1][0]}` : "岩盤：まだ層がない"; }
      case 'weather': return M.freeze(c) > 0.5 ? `こおった：氷は約${M.SWELL}％広い場所をとる
われ目がおし広げられる` : "とけた：水がわれ目をみたす";
      case 'river': return `しんしょく：川が砂を運び去る
堆積：海で砂を落とす`;
      case 'map': return `環太平洋火山帯：
最も大きい地震の約${M.RING_PCT}％`;
      case 'shake': return Math.abs(M.shake(c)) > 0.01 ? "ゆれている\nすじかいのある塔のほうがゆれが小さい" : 'still';
    }
    return '';
  },
});
