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
      case 'layers': { const n = M.layersDown(c); return n ? `已堆积的岩层:${n}
最新的一层:${M.LAYERS[n - 1][0]}` : "基岩:还没有岩层"; }
      case 'weather': return M.freeze(c) > 0.5 ? `冻结:冰多占大约 ${M.SWELL}% 的空间
裂缝被撑宽了` : "融化:水充满了裂缝";
      case 'river': return `侵蚀:河流把沙子带走
沉积:在入海处把沙子放下`;
      case 'map': return `火环:约占 ${M.RING_PCT}% 的
最强烈的地震`;
      case 'shake': return Math.abs(M.shake(c)) > 0.01 ? "晃动\n有斜撑的塔晃得更少" : 'still';
    }
    return '';
  },
});
