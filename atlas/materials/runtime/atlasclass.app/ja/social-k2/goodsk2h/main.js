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
      case 'open': return `りんご ${M.money(M.PRICE0)}
はらった ${M.pay0(c) > 0.5 ? M.money(M.VALUE.quarter) : '0¢'}`;
      case 'needs': { const n = M.sorted1(c); return n ? `${M.ITEMS1[n - 1][0]}：${M.ITEMS1[n - 1][1]}` : ''; }
      case 'goods': return `パン ${M.loaves2(c)}  ぬった板 ${M.painted2(c)}`;
      case 'choice': return `もっているお金 ${M.money(M.HAVE3)}
ボール ${M.money(M.BALL3)}  本 ${M.money(M.BOOK3)}`;
      case 'earn': return `箱 ${M.moved4(c)}
かせいだ ${M.money(M.earned4(c))}`;
      case 'save': return `${M.week5(c)}週目
ためた ${M.money(M.saved5(c))}`;
    }
    return '';
  },
});
