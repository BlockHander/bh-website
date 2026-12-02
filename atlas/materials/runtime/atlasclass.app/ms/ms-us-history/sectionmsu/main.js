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
      case 'balance': { const y = M.balYear(c); return `${Math.floor(y)} · bebas ${M.countBy(y, 'F')} · hamba ${M.countBy(y, 'S')}`; }
      case 'census': return `orang yang diperhamba: kira-kira ${M.ENSLAVED[0][1]} juta (${M.ENSLAVED[0][0]}) → ${M.ENSLAVED.at(-1)[1]} juta (${M.ENSLAVED.at(-1)[0]})`;
      case 'map': return page.look.secede ? `${M.monthOf(M.secYear(c))} · ${M.seceded(M.secYear(c))} daripada ${M.SECEDE.length} negeri memisahkan diri` : "negeri bebas · negeri hamba · 1860";
      default: return '';
    }
  },
});
