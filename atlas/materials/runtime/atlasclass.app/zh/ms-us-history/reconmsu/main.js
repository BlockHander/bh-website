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
      case 'amend': { const [n, , r] = M.AMENDS[M.amAt(c)]; return `第 ${n} 条修正案,${r} 批准`; }
      case 'south': { const y = M.reYear(c); return `${Math.floor(y)} · 已重新接纳 ${M.readmitted(y)} 个,共 ${M.STATES.length} 个${page.look.end ? ` · ${M.redeemed(y)} 个州的重建已结束` : ''}`; }
      case 'share': return `${M.SHARE.bales} 包棉花:地主 ${M.ownerBales()} · 商店 ${M.SHARE.store} · 农户 ${M.kept()}
(虚构的例子)`;
      default: return '';
    }
  },
});
