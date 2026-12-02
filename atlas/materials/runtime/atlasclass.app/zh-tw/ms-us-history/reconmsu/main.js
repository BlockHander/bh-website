// US History and Civics, chapter 10: Reconstruction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: ['f13', 'f14', 'end'],
  buildWorld,
  // reduced motion: an amendment risen, all states readmitted, the bales divided
  state: (clock, reduced) => ({ c: reduced ? 20 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'amend': { const [n, , r] = M.AMENDS[M.amAt(c)]; return `第 ${n} 條修正案,於 ${r} 批准`; }
      case 'south': { const y = M.reYear(c); return `${Math.floor(y)} · ${M.STATES.length} 個州中已有 ${M.readmitted(y)} 個重新加入${page.look.end ? ` · ${M.redeemed(y)} 個州的重建已結束` : ''}`; }
      case 'share': return `${M.SHARE.bales} 包棉花:地主 ${M.ownerBales()} · 商店 ${M.SHARE.store} · 家庭 ${M.kept()}
(虛構的例子)`;
      default: return '';
    }
  },
});
