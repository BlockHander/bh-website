// US History and Civics, chapter 1: the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ROUTE = { 1: "第1区間: ラム酒と鉄製品を西アフリカへ", 2: "第2区間: 中間航路で西インド諸島へ", 3: "第3区間: 砂糖と糖蜜をニューイングランドへ" };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['ne', 'mid', 'ches', 'south'],
  buildWorld,
  // reduced motion: all thirteen colonies up, a ship mid-ocean
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.foundYear(c); return `${Math.floor(y)} · 13の植民地のうち ${M.foundedBy(y)} が建設された`; }
      case 'trade': return ROUTE[M.legOn(c)];
      default: return '';
    }
  },
});
