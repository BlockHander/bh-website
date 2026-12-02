// US History and Civics, chapter 8: sectionalism and slavery, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: ['kansas', 'secede'],
  buildWorld,
  // reduced motion: the balance near 1861, every census bar up, most states seceded
  state: (clock, reduced) => ({ c: reduced ? 14.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'balance': { const y = M.balYear(c); return `${Math.floor(y)} · 自由州 ${M.countBy(y, 'F')} · 蓄奴州 ${M.countBy(y, 'S')}`; }
      case 'census': return `被奴役的人：约 ${M.ENSLAVED[0][1]} 百万（${M.ENSLAVED[0][0]}）→ ${M.ENSLAVED.at(-1)[1]} 百万（${M.ENSLAVED.at(-1)[0]}）`;
      case 'map': return page.look.secede ? `${M.monthOf(M.secYear(c))} · ${M.SECEDE.length} 个州中有 ${M.seceded(M.secYear(c))} 个宣布脱离` : "自由州 · 蓄奴州 · 1860 年";
      default: return '';
    }
  },
});
