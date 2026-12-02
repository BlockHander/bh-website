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
      case 'cycle': return `giai đoạn ${M.cycStep(c) + 1} trên ${M.CYCLE.length}
${M.CYCLE[M.cycStep(c)]}`;
      case 'five': return `${M.FIVE.length} mối quan hệ
bạn bè là những người duy nhất ngang hàng`;
      case 'qin': return `các đoạn tường đã xây: ${M.secsUp(c)} trên ${M.WALL_N}
tiền: ${M.coinMix(c) > 0.5 ? "một đồng tiền nhà Tần" : `${M.COINS.length} kinds`}`;
      case 'silk': return `nhà Hán, khoảng năm 100 TCN
lụa đi về tây · ngựa, thủy tinh, vàng đi về đông`;
      default: return '';
    }
  },
});
