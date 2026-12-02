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
      case 'regions': { const r = M.REGIONS[M.regionAt(c)]; return `${r.name}: ${r.states.length} bang
${M.REGIONS.length} vùng, ${M.STATES} bang`; }
      case 'land': return page.lit === 'river' ? `Sông Mississippi: đã vẽ ${Math.round(100 * M.flow(c))}%
Hồ Itasca → Vịnh Mexico` : `hiển thị ${M.RANGES.length} dãy núi`;
      case 'res': return `tái tạo ${M.RENEW}, không tái tạo ${M.RESOURCES.length - M.RENEW}`;
      case 'caps': { const r = M.CAPITALS[M.capAt(c)]; return `${M.NAMES[r[0]]}: thủ phủ ${r[1]}
thành phố lớn nhất ${r[4]}`; }
    }
    return '';
  },
});
