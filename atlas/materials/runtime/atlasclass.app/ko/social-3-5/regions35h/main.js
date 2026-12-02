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
      case 'regions': { const r = M.REGIONS[M.regionAt(c)]; return `${r.name}: 주 ${r.states.length}개
지역 ${M.REGIONS.length}개, 주 ${M.STATES}개`; }
      case 'land': return page.lit === 'river' ? `미시시피강: ${Math.round(100 * M.flow(c))}% 그려짐
이타스카호 → 멕시코만` : `산맥 ${M.RANGES.length}개 표시됨`;
      case 'res': return `재생 가능 ${M.RENEW}개, 재생 불가능 ${M.RESOURCES.length - M.RENEW}개`;
      case 'caps': { const r = M.CAPITALS[M.capAt(c)]; return `${M.NAMES[r[0]]}: 주도 ${r[1]}
가장 큰 도시 ${r[4]}`; }
    }
    return '';
  },
});
