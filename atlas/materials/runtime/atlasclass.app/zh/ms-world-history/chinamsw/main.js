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
      case 'cycle': return `第 ${M.cycStep(c) + 1} 阶段，共 ${M.CYCLE.length} 个
${M.CYCLE[M.cycStep(c)]}`;
      case 'five': return `${M.FIVE.length} 种关系
朋友是唯一平等的关系`;
      case 'qin': return `已修建的城墙段数：${M.WALL_N} 中的 ${M.secsUp(c)}
货币：${M.coinMix(c) > 0.5 ? "一枚秦朝钱币" : `${M.COINS.length} kinds`}`;
      case 'silk': return `汉朝，约公元前 100 年
丝绸向西 · 马匹、玻璃、黄金向东`;
      default: return '';
    }
  },
});
