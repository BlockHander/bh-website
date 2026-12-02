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
      case 'market': { const n = M.sold(c); return `판 빵: ${n} × $${M.PRICE} = $${n * M.PRICE}`; }
      case 'res': { const r = M.RESOURCES[M.resAt(c)]; return `${r[0]}: ${r[2]}`; }
      case 'choice': return `$${M.MONEY}: 책($${M.BOOK}) 또는 연($${M.KITE})
기회비용: 연`;
      case 'trade': return `한 가지씩 맡았을 때: 팔찌 ${M.SPEC.bracelets}개, 카드 ${M.SPEC.cards}장
반반씩 했을 때: 팔찌 ${M.HALF.bracelets}개, 카드 ${M.HALF.cards}장`;
      case 'money': { const w = M.week(c); return `${w}주째: ${w} × $${M.WEEKLY} = $${w * M.WEEKLY}`; }
    }
    return '';
  },
});
