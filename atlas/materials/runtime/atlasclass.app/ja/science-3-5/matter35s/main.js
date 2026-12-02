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
      case 'air': return `空気：1リットルあたり約${M.AIR_G_PER_L} g
風船は${Math.round(M.fillB(c) * 100)}％までふくらんでいる`;
      case 'dissolve': return `水${M.WATER_G} g ＋ 砂糖${M.SUGAR_G} g
はかり：${M.SOLUTION_G} g`;
      case 'melt': return `${M.melt(c) > 0.5 ? 'liquid' : 'solid'}
はかり：${M.ICE_G} g`;
      case 'props': return `磁石が引きよせる：${M.MAGNETIC.join(', ')}`;
      case 'react': return `${M.fizz(c) > 0.3 ? "あわだつ：新しい気体" : "まだまざっていない"}
はかり：${M.BAG_G} g`;
    }
    return '';
  },
});
