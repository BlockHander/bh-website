// World History 6–7, chapter 6: ancient China, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['silk'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 19 : clock }),   // 19 s: the Qin and Han on the map, the wall half built
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.yearOf(c); return `${M.yr(y)}\nruling: ${M.dynName(y)}`; }
      case 'cycle': return `${M.CYCLE.length}段階中${M.cycStep(c) + 1}段階目
${M.CYCLE[M.cycStep(c)]}`;
      case 'five': return `${M.FIVE.length}の人間関係
友人だけが対等`;
      case 'qin': return `築かれた長城の区間：${M.WALL_N}か所中${M.secsUp(c)}か所
貨幣：${M.coinMix(c) > 0.5 ? "秦の貨幣1枚" : `${M.COINS.length} kinds`}`;
      case 'silk': return `漢、紀元前100年ごろ
絹は西へ · 馬、ガラス、金は東へ`;
      default: return '';
    }
  },
});
