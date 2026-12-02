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
      case 'cycle': return `第 ${M.stageAt(c) + 1} 阶段，共 ${M.BUTTERFLY.length} 个：${M.BUTTERFLY[M.stageAt(c)]}`;
      case 'traits': return `${M.KITTENS} 只小猫中有 ${M.kitShown(c)} 只
每只都像其中一个亲本，没有一只完全一样`;
      case 'plants': return `第 ${M.weekAt(c)} 周
浇水组 ${Math.round(M.grow(c) * M.WET_CM)} 厘米,干旱组 ${Math.round(M.grow(c) * M.DRY_CM)} 厘米`;
      case 'school': return `${M.FISH} 条鱼一起游动
${M.hunter(c) > 0.5 ? "猎食者靠近了" : "在鱼群里很安全"}`;
      case 'moths': return `剩下的深色蛾:${M.alive('dark', c)} 只(共 ${M.MOTHS.dark} 只)
剩下的浅色蛾:${M.alive('light', c)} 只(共 ${M.MOTHS.light} 只)`;
      case 'fossils': return M.sea(c) > 0.5 ? "很久以前:在海底" : "今天:旱地,岩石里有海贝壳";
    }
    return '';
  },
});
