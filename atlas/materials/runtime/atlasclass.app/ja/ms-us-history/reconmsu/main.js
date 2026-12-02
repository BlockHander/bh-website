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
      case 'amend': { const [n, , r] = M.AMENDS[M.amAt(c)]; return `修正第${n}条、${r}に批准`; }
      case 'south': { const y = M.reYear(c); return `${Math.floor(y)} · ${M.STATES.length} 州中 ${M.readmitted(y)} 州が復帰${page.look.end ? ` · ${M.redeemed(y)} 州で再建期が終了` : ''}`; }
      case 'share': return `${M.SHARE.bales} 俵: 地主 ${M.ownerBales()} · 店 ${M.SHARE.store} · 家族 ${M.kept()}
(想像でつくった例)`;
      default: return '';
    }
  },
});
