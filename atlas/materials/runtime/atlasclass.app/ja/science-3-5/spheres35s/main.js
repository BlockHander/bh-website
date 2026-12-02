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
      case 'spheres': return `${M.SPHERES.length}つの圏
陸、水、空気、生き物`;
      case 'interact': return M.raining(c) > 0.3 ? "雨がふっている：砂が丘の下に流される" : "かわいている：根は育ち続ける";
      case 'water': return `淡水：すべての水の${M.ALL[2][1]}％
1リットルのボトルの中では：${M.FRESH_ML} mL`;
      case 'protect': return `${M.SHOWER.long}分：${M.LONG_L} L、${M.SHOWER.short}分：${M.SHORT_L} L
1回のシャワーで${M.SAVED_L} Lの節約`;
    }
    return '';
  },
});
