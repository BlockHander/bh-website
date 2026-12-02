// Chapter 7: economics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false, clock0: 10,   // open with loaves sold
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'market': { const n = M.sold(c); return `卖出的面包：${n} × $${M.PRICE} = $${n * M.PRICE}`; }
      case 'res': { const r = M.RESOURCES[M.resAt(c)]; return `${r[0]}: ${r[2]}`; }
      case 'choice': return `$${M.MONEY}：买书（$${M.BOOK}）或买风筝（$${M.KITE}）
机会成本：风筝`;
      case 'trade': return `各做所长：${M.SPEC.bracelets}条手链，${M.SPEC.cards}张卡片
各做一半：${M.HALF.bracelets}条手链，${M.HALF.cards}张卡片`;
      case 'money': { const w = M.week(c); return `第${w}周：${w} × $${M.WEEKLY} = $${w * M.WEEKLY}`; }
    }
    return '';
  },
});
