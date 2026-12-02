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
      case 'layers': { const n = M.layersDown(c); return n ? `已堆上的岩層:${n}
最新的:${M.LAYERS[n - 1][0]}` : "基岩:還沒有岩層"; }
      case 'weather': return M.freeze(c) > 0.5 ? `結冰:冰多占約 ${M.SWELL}% 的空間
裂縫被撐得更寬` : "融化:水填滿裂縫";
      case 'river': return `侵蝕:河把沙子帶走
沉積:它在海邊把沙子放下`;
      case 'map': return `環太平洋火山帶:約有 ${M.RING_PCT}% 的
最大地震`;
      case 'shake': return Math.abs(M.shake(c)) > 0.01 ? "震動中\n有交叉支撐的塔搖得比較少" : 'still';
    }
    return '';
  },
});
