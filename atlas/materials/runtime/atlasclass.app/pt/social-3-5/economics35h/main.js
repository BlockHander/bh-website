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
      case 'market': { const n = M.sold(c); return `pães vendidos: ${n} × $${M.PRICE} = $${n * M.PRICE}`; }
      case 'res': { const r = M.RESOURCES[M.resAt(c)]; return `${r[0]}: ${r[2]}`; }
      case 'choice': return `$${M.MONEY}: o livro ($${M.BOOK}) ou a pipa ($${M.KITE})
custo de oportunidade: a pipa`;
      case 'trade': return `especializados: ${M.SPEC.bracelets} pulseiras, ${M.SPEC.cards} cartões
metade e metade: ${M.HALF.bracelets} pulseiras, ${M.HALF.cards} cartões`;
      case 'money': { const w = M.week(c); return `semana ${w}: ${w} × $${M.WEEKLY} = $${w * M.WEEKLY}`; }
    }
    return '';
  },
});
