// Chapter 2: regions of the United States, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'regions': { const r = M.REGIONS[M.regionAt(c)]; return `${r.name}：${r.states.length} 個州
${M.REGIONS.length} 個地區，${M.STATES} 個州`; }
      case 'land': return page.lit === 'river' ? `密西西比河：已畫出 ${Math.round(100 * M.flow(c))}%
伊塔斯卡湖 → 墨西哥灣` : `顯示 ${M.RANGES.length} 條山脈`;
      case 'res': return `可再生 ${M.RENEW}，不可再生 ${M.RESOURCES.length - M.RENEW}`;
      case 'caps': { const r = M.CAPITALS[M.capAt(c)]; return `${M.NAMES[r[0]]}：首府 ${r[1]}
最大城市 ${r[4]}`; }
    }
    return '';
  },
});
