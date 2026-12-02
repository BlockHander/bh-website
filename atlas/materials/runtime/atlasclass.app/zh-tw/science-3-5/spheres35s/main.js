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
      case 'spheres': return `${M.SPHERES.length} 個圈層
陸地、水、空氣和生命`;
      case 'interact': return M.raining(c) > 0.3 ? "下雨:沙子被沖下山坡" : "乾燥:樹根繼續生長";
      case 'water': return `淡水:占所有水的 ${M.ALL[2][1]}%
在 1 公升的瓶子裡:${M.FRESH_ML} 毫升`;
      case 'protect': return `${M.SHOWER.long} 分鐘:${M.LONG_L} 公升,${M.SHOWER.short} 分鐘:${M.SHORT_L} 公升
每次洗澡省下:${M.SAVED_L} 公升`;
    }
    return '';
  },
});
