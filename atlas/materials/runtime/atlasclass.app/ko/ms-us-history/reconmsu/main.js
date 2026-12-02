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
      case 'amend': { const [n, , r] = M.AMENDS[M.amAt(c)]; return `수정헌법 제${n}조, ${r} 비준`; }
      case 'south': { const y = M.reYear(c); return `${Math.floor(y)} · ${M.STATES.length}개 중 ${M.readmitted(y)}개 복귀${page.look.end ? ` · ${M.redeemed(y)} 재건 끝남` : ''}`; }
      case 'share': return `${M.SHARE.bales}포: 땅 주인 ${M.ownerBales()} · 가게 ${M.SHARE.store} · 가족 ${M.kept()}
(지어낸 예)`;
      default: return '';
    }
  },
});
