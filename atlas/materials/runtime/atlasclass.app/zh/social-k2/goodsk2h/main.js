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
      case 'open': return `苹果 ${M.money(M.PRICE0)}
已付 ${M.pay0(c) > 0.5 ? M.money(M.VALUE.quarter) : '0¢'}`;
      case 'needs': { const n = M.sorted1(c); return n ? `${M.ITEMS1[n - 1][0]}：${M.ITEMS1[n - 1][1]}` : ''; }
      case 'goods': return `面包 ${M.loaves2(c)}  已刷的木板 ${M.painted2(c)}`;
      case 'choice': return `有 ${M.money(M.HAVE3)}
球 ${M.money(M.BALL3)}  书 ${M.money(M.BOOK3)}`;
      case 'earn': return `${M.moved4(c)} 个箱子
已赚 ${M.money(M.earned4(c))}`;
      case 'save': return `第 ${M.week5(c)} 周
已存 ${M.money(M.saved5(c))}`;
    }
    return '';
  },
});
