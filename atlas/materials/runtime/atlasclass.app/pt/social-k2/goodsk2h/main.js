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
      case 'open': return `maçã ${M.money(M.PRICE0)}
pago ${M.pay0(c) > 0.5 ? M.money(M.VALUE.quarter) : '0¢'}`;
      case 'needs': { const n = M.sorted1(c); return n ? `${M.ITEMS1[n - 1][0]}: ${M.ITEMS1[n - 1][1]}` : ''; }
      case 'goods': return `pães ${M.loaves2(c)}  tábuas pintadas ${M.painted2(c)}`;
      case 'choice': return `tenho ${M.money(M.HAVE3)}
bola ${M.money(M.BALL3)}  livro ${M.money(M.BOOK3)}`;
      case 'earn': return `${M.moved4(c)} caixas
ganhou ${M.money(M.earned4(c))}`;
      case 'save': return `semana ${M.week5(c)}
economizou ${M.money(M.saved5(c))}`;
    }
    return '';
  },
});
