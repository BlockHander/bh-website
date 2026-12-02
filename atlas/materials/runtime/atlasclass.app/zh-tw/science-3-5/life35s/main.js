// Chapter 2: life cycles and traits, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the chrysalis lived, every kitten born, the plants grown
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cycle': return `第 ${M.stageAt(c) + 1} 階段,共 ${M.BUTTERFLY.length} 階段:${M.BUTTERFLY[M.stageAt(c)]}`;
      case 'traits': return `${M.KITTENS} 隻小貓中的 ${M.kitShown(c)} 隻
每隻都像父母其中一方,沒有一隻完全一樣`;
      case 'plants': return `第 ${M.weekAt(c)} 週
每天澆水:${Math.round(M.grow(c) * M.WET_CM)} 公分,不澆水:${Math.round(M.grow(c) * M.DRY_CM)} 公分`;
      case 'school': return `${M.FISH} 條魚一起游
${M.hunter(c) > 0.5 ? "獵食者靠近了" : "待在魚群裡很安全"}`;
      case 'moths': return `深色蛾剩下:${M.alive('dark', c)} / ${M.MOTHS.dark}
淺色蛾剩下:${M.alive('light', c)} / ${M.MOTHS.light}`;
      case 'fossils': return M.sea(c) > 0.5 ? "很久以前:在海底" : "現在:乾燥的陸地,岩石裡有海貝殼";
    }
    return '';
  },
});
