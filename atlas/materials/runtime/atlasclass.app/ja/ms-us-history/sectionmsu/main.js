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
      case 'balance': { const y = M.balYear(c); return `${Math.floor(y)} · 自由州 ${M.countBy(y, 'F')} · 奴隷州 ${M.countBy(y, 'S')}`; }
      case 'census': return `奴隷にされた人々：約${M.ENSLAVED[0][1]}百万人（${M.ENSLAVED[0][0]}）→ ${M.ENSLAVED.at(-1)[1]}百万人（${M.ENSLAVED.at(-1)[0]}）`;
      case 'map': return page.look.secede ? `${M.monthOf(M.secYear(c))} · ${M.SECEDE.length}州中${M.seceded(M.secYear(c))}州が離脱` : "自由州 · 奴隷州 · 1860年";
      default: return '';
    }
  },
});
