// Chapter 9 of Science K–2: land and water, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "砂：丘 → 湖";
      case 'speed': return `ゆっくりした時計：${M.years1(c).toFixed(1)}百万年`;
      case 'sand': return `水${M.POUR2}カップ
砂は${Math.round(100 * M.flow2(c))}％動いた`;
      case 'slow': { const b = Math.round(M.wash3(c) * M.BARE3), p = Math.round(M.wash3(c) * M.PLANTED3); return `はだか：${b}カップ${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}
植物あり：${p}カップ${p === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`; }
      case 'map': return M.FEATURES4[M.named4(c)];
      case 'water': return `しずく${M.DROPS5}のうち${M.fill5(c)}`;
    }
    return '';
  },
});
