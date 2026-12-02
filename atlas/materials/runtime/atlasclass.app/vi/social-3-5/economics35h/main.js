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
      case 'market': { const n = M.sold(c); return `bánh đã bán: ${n} × $${M.PRICE} = $${n * M.PRICE}`; }
      case 'res': { const r = M.RESOURCES[M.resAt(c)]; return `${r[0]}: ${r[2]}`; }
      case 'choice': return `$${M.MONEY}: quyển sách ($${M.BOOK}) hoặc con diều ($${M.KITE})
chi phí cơ hội: con diều`;
      case 'trade': return `chuyên môn hóa: ${M.SPEC.bracelets} vòng tay, ${M.SPEC.cards} thiệp
chia đôi thời gian: ${M.HALF.bracelets} vòng tay, ${M.HALF.cards} thiệp`;
      case 'money': { const w = M.week(c); return `tuần ${w}: ${w} × $${M.WEEKLY} = $${w * M.WEEKLY}`; }
    }
    return '';
  },
});
