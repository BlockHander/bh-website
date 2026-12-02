// Chapter 3 of Science K–2: what living things need, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return M.drink0(c) > 0.9 ? "兔子:在喝水" : "兔子:去找水";
      case 'plants': return `第 ${M.day1(c)} 天
澆水的 ${M.wet1(c)} cm   沒澆水的 ${M.dry1(c)} cm`;
      case 'animals': return `rabbit: ${M.where2(c)}`;
      case 'change': return M.lift3(c) > 0.5 ? "人行道被頂起來\n洞挖好了" : "根在長\n在挖洞";
      case 'system': { const [a, b, w] = M.LINKS4[M.link4(c)]; return `${w}\n${a} → ${b}`; }
      case 'help': return `回收桶裡有 ${M.inBin5(c)} 個
種了 ${M.TREES5} 棵樹`;
    }
    return '';
  },
});
