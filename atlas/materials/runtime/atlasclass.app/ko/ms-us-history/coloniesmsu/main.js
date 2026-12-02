// US History and Civics, chapter 1: the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ROUTE = { 1: "1구간: 럼과 철제품을 서아프리카로", 2: "2구간: 서인도 제도로 가는 중간 항로", 3: "3구간: 설탕과 당밀을 뉴잉글랜드로" };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['ne', 'mid', 'ches', 'south'],
  buildWorld,
  // reduced motion: all thirteen colonies up, a ship mid-ocean
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.foundYear(c); return `${Math.floor(y)} · 13개 식민지 중 ${M.foundedBy(y)}개 건설`; }
      case 'trade': return ROUTE[M.legOn(c)];
      default: return '';
    }
  },
});
