// Chapter 5 of Social Studies K–2: needs, wants, goods and services, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `सेब ${M.money(M.PRICE0)}
चुकाया ${M.pay0(c) > 0.5 ? M.money(M.VALUE.quarter) : '0¢'}`;
      case 'needs': { const n = M.sorted1(c); return n ? `${M.ITEMS1[n - 1][0]}: एक ${M.ITEMS1[n - 1][1]}` : ''; }
      case 'goods': return `रोटियाँ ${M.loaves2(c)}  रंगे गए तख़्ते ${M.painted2(c)}`;
      case 'choice': return `मेरे पास ${M.money(M.HAVE3)}
गेंद ${M.money(M.BALL3)}  किताब ${M.money(M.BOOK3)}`;
      case 'earn': return `${M.moved4(c)} डिब्बे
कमाए ${M.money(M.earned4(c))}`;
      case 'save': return `हफ़्ता ${M.week5(c)}
बचाए ${M.money(M.saved5(c))}`;
    }
    return '';
  },
});
