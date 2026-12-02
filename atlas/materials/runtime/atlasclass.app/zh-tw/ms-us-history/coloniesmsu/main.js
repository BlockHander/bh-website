// US History and Civics, chapter 1: the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ROUTE = { 1: "第 1 段:把蘭姆酒和鐵製品運到西非", 2: "第 2 段:經中間航程運到西印度群島", 3: "第 3 段:把糖和糖蜜運到新英格蘭" };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['ne', 'mid', 'ches', 'south'],
  buildWorld,
  // reduced motion: all thirteen colonies up, a ship mid-ocean
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.foundYear(c); return `${Math.floor(y)} · 已建立 ${M.foundedBy(y)} 個殖民地,共 13 個`; }
      case 'trade': return ROUTE[M.legOn(c)];
      default: return '';
    }
  },
});
