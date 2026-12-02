// US History and Civics, chapter 1: the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ROUTE = { 1: "第 1 段:朗姆酒和铁器运往西非", 2: "第 2 段:中间航程,驶向西印度群岛", 3: "第 3 段:糖和糖蜜运往新英格兰" };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['ne', 'mid', 'ches', 'south'],
  buildWorld,
  // reduced motion: all thirteen colonies up, a ship mid-ocean
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.foundYear(c); return `${Math.floor(y)} · 已建立 ${M.foundedBy(y)} 块殖民地,共 13 块`; }
      case 'trade': return ROUTE[M.legOn(c)];
      default: return '';
    }
  },
});
