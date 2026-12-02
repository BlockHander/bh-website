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
      case 'market': { const n = M.sold(c); return `賣出的麵包:${n} × $${M.PRICE} = $${n * M.PRICE}`; }
      case 'res': { const r = M.RESOURCES[M.resAt(c)]; return `${r[0]}: ${r[2]}`; }
      case 'choice': return `$${M.MONEY}:買書($${M.BOOK})或買風箏($${M.KITE})
機會成本:風箏`;
      case 'trade': return `專門做一樣:${M.SPEC.bracelets} 個手鍊,${M.SPEC.cards} 張卡片
各做一半:${M.HALF.bracelets} 個手鍊,${M.HALF.cards} 張卡片`;
      case 'money': { const w = M.week(c); return `第 ${w} 週:${w} × $${M.WEEKLY} = $${w * M.WEEKLY}`; }
    }
    return '';
  },
});
