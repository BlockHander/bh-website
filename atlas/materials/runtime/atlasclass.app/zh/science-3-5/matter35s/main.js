// Chapter 8: matter and its changes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the balloon full, the sugar spread, the bag puffed
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'air': return `空气:每升约 ${M.AIR_G_PER_L} 克
气球已充满 ${Math.round(M.fillB(c) * 100)}%`;
      case 'dissolve': return `${M.WATER_G} 克水 + ${M.SUGAR_G} 克糖
秤:${M.SOLUTION_G} 克`;
      case 'melt': return `${M.melt(c) > 0.5 ? 'liquid' : 'solid'}
秤:${M.ICE_G} 克`;
      case 'props': return `磁铁吸引:${M.MAGNETIC.join(', ')}`;
      case 'react': return `${M.fizz(c) > 0.3 ? "冒泡:产生了新气体" : "还没有混合"}
秤:${M.BAG_G} 克`;
    }
    return '';
  },
});
