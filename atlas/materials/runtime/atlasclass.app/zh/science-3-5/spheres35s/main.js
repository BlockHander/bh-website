// Chapter 10: Earth's spheres and water, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: raining, the rock half split, the columns full
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'spheres': return `${M.SPHERES.length} 个圈层
陆地、水、空气和生命`;
      case 'interact': return M.raining(c) > 0.3 ? "下雨:沙子被冲下山坡" : "干燥:根继续生长";
      case 'water': return `淡水:占所有水的 ${M.ALL[2][1]}%
在 1 升的瓶子里:${M.FRESH_ML} 毫升`;
      case 'protect': return `${M.SHOWER.long} 分钟:${M.LONG_L} 升,${M.SHOWER.short} 分钟:${M.SHORT_L} 升
每次淋浴节约:${M.SAVED_L} 升`;
    }
    return '';
  },
});
