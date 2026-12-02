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
      case 'market': { const n = M.sold(c); return `hogazas vendidas: ${n} × $${M.PRICE} = $${n * M.PRICE}`; }
      case 'res': { const r = M.RESOURCES[M.resAt(c)]; return `${r[0]}: ${r[2]}`; }
      case 'choice': return `$${M.MONEY}: el libro ($${M.BOOK}) o el papalote ($${M.KITE})
costo de oportunidad: el papalote`;
      case 'trade': return `especializados: ${M.SPEC.bracelets} pulseras, ${M.SPEC.cards} tarjetas
mitad y mitad: ${M.HALF.bracelets} pulseras, ${M.HALF.cards} tarjetas`;
      case 'money': { const w = M.week(c); return `semana ${w}: ${w} × $${M.WEEKLY} = $${w * M.WEEKLY}`; }
    }
    return '';
  },
});
