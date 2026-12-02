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
      case 'open': return `사과 ${M.money(M.PRICE0)}
낸 돈 ${M.pay0(c) > 0.5 ? M.money(M.VALUE.quarter) : '0¢'}`;
      case 'needs': { const n = M.sorted1(c); return n ? `${M.ITEMS1[n - 1][0]}: ${M.ITEMS1[n - 1][1]}` : ''; }
      case 'goods': return `빵 ${M.loaves2(c)}개  칠한 판자 ${M.painted2(c)}장`;
      case 'choice': return `가진 돈 ${M.money(M.HAVE3)}
공 ${M.money(M.BALL3)}  책 ${M.money(M.BOOK3)}`;
      case 'earn': return `상자 ${M.moved4(c)}개
번 돈 ${M.money(M.earned4(c))}`;
      case 'save': return `${M.week5(c)}주째
모은 돈 ${M.money(M.saved5(c))}`;
    }
    return '';
  },
});
