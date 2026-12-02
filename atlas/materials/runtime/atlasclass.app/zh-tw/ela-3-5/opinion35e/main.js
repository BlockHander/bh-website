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
      case 'pillars': { const b = M.build2(c); return b < 1 / 3 ? "鋪好事實" : b < 2 / 3 ? "把理由立在事實上" : "把意見放在最上面"; }
      case 'sort': { const n = M.SORT.filter((_, i) => M.drop1(c, i) > 0.98); return `事實 ${n.filter(s => s[1] === 'fact').length} · 意見 ${n.filter(s => s[1] === 'opinion').length}`; }
      case 'stack': { const n = M.PARTS.filter((_, i) => M.stack3(c, i) > 0.95).length; return `${M.PARTS.length} 個部分中有 ${n} 個就定位`; }
      case 'links': return M.link4(c) > 0.9 ? "because:一個理由\nfor example:一個例子" : "三個想法,還沒連起來";
      case 'revise': { const n = [1, 2, 3].filter(i => M.swap5(c, i) > 0.98).length; return `已修改 3 個句子中的 ${n} 個`; }
    }
    return '';
  },
});
