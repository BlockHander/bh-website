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
      case 'air': return `không khí: khoảng ${M.AIR_G_PER_L} g mỗi lít
bóng bay đầy ${Math.round(M.fillB(c) * 100)}%`;
      case 'dissolve': return `${M.WATER_G} g nước + ${M.SUGAR_G} g đường
cân: ${M.SOLUTION_G} g`;
      case 'melt': return `${M.melt(c) > 0.5 ? 'liquid' : 'solid'}
cân: ${M.ICE_G} g`;
      case 'props': return `nam châm hút: ${M.MAGNETIC.join(', ')}`;
      case 'react': return `${M.fizz(c) > 0.3 ? "sủi bọt: một chất khí mới" : "chưa trộn"}
cân: ${M.BAG_G} g`;
    }
    return '';
  },
});
