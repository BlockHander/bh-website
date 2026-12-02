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
      case 'regions': { const r = M.REGIONS[M.regionAt(c)]; return `${r.name}：${r.states.length}州
${M.REGIONS.length}の地域、${M.STATES}の州`; }
      case 'land': return page.lit === 'river' ? `ミシシッピ川：${Math.round(100 * M.flow(c))}%えがいた
イタスカ湖 → メキシコ湾` : `${M.RANGES.length}の山脈を表示`;
      case 'res': return `再生可能 ${M.RENEW}、再生不可能 ${M.RESOURCES.length - M.RENEW}`;
      case 'caps': { const r = M.CAPITALS[M.capAt(c)]; return `${M.NAMES[r[0]]}：州都は${r[1]}
最大都市は${r[4]}`; }
    }
    return '';
  },
});
