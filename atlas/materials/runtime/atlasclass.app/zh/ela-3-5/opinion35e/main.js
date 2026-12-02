// Chapter 5: opinion writing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'pillars': { const b = M.build2(c); return b < 1 / 3 ? "摆放事实" : b < 2 / 3 ? "把理由立在事实上" : "把观点放在最上面"; }
      case 'sort': { const n = M.SORT.filter((_, i) => M.drop1(c, i) > 0.98); return `事实 ${n.filter(s => s[1] === 'fact').length} · 观点 ${n.filter(s => s[1] === 'opinion').length}`; }
      case 'stack': { const n = M.PARTS.filter((_, i) => M.stack3(c, i) > 0.95).length; return `${n} / ${M.PARTS.length} 个部分已就位`; }
      case 'links': return M.link4(c) > 0.9 ? "because：一个理由\nfor example：一个例子" : "三个想法，还没有连起来";
      case 'revise': { const n = [1, 2, 3].filter(i => M.swap5(c, i) > 0.98).length; return `已修改 ${n} / 3 个句子`; }
    }
    return '';
  },
});
