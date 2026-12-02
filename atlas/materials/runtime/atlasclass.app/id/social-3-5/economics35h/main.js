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
      case 'market': { const n = M.sold(c); return `roti terjual: ${n} × $${M.PRICE} = $${n * M.PRICE}`; }
      case 'res': { const r = M.RESOURCES[M.resAt(c)]; return `${r[0]}: ${r[2]}`; }
      case 'choice': return `$${M.MONEY}: buku ($${M.BOOK}) atau layang-layang ($${M.KITE})
biaya peluang: layang-layang`;
      case 'trade': return `spesialisasi: ${M.SPEC.bracelets} gelang, ${M.SPEC.cards} kartu
setengah-setengah: ${M.HALF.bracelets} gelang, ${M.HALF.cards} kartu`;
      case 'money': { const w = M.week(c); return `minggu ke-${w}: ${w} × $${M.WEEKLY} = $${w * M.WEEKLY}`; }
    }
    return '';
  },
});
