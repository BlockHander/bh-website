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
      case 'cycle': return `第 ${M.cycStep(c) + 1} 階段,共 ${M.CYCLE.length} 個
${M.CYCLE[M.cycStep(c)]}`;
      case 'five': return `${M.FIVE.length} 種關係
朋友是唯一平等的關係`;
      case 'qin': return `已築好的長城段數:${M.WALL_N} 段中的 ${M.secsUp(c)} 段
貨幣:${M.coinMix(c) > 0.5 ? "一枚秦朝錢幣" : `${M.COINS.length} kinds`}`;
      case 'silk': return `約西元前 100 年的漢朝
絲綢向西 · 馬匹、玻璃、黃金向東`;
      default: return '';
    }
  },
});
