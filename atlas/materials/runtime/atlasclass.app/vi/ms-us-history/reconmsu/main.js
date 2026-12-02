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
      case 'amend': { const [n, , r] = M.AMENDS[M.amAt(c)]; return `Tu chính án thứ ${n}, được phê chuẩn ${r}`; }
      case 'south': { const y = M.reYear(c); return `${Math.floor(y)} · ${M.readmitted(y)} trên ${M.STATES.length} bang được nhận trở lại${page.look.end ? ` · ${M.redeemed(y)} bang đã kết thúc Thời kỳ Tái thiết` : ''}`; }
      case 'share': return `${M.SHARE.bales} kiện: chủ đất ${M.ownerBales()} · cửa hàng ${M.SHARE.store} · gia đình ${M.kept()}
(một ví dụ tưởng tượng)`;
      default: return '';
    }
  },
});
