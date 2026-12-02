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
      case 'open': return `táo ${M.money(M.PRICE0)}
đã trả ${M.pay0(c) > 0.5 ? M.money(M.VALUE.quarter) : '0¢'}`;
      case 'needs': { const n = M.sorted1(c); return n ? `${M.ITEMS1[n - 1][0]}: một ${M.ITEMS1[n - 1][1]}` : ''; }
      case 'goods': return `ổ bánh ${M.loaves2(c)}  tấm ván đã sơn ${M.painted2(c)}`;
      case 'choice': return `có ${M.money(M.HAVE3)}
bóng ${M.money(M.BALL3)}  sách ${M.money(M.BOOK3)}`;
      case 'earn': return `${M.moved4(c)} hộp
kiếm được ${M.money(M.earned4(c))}`;
      case 'save': return `tuần ${M.week5(c)}
đã để dành ${M.money(M.saved5(c))}`;
    }
    return '';
  },
});
