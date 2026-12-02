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
      case 'balance': { const y = M.balYear(c); return `${Math.floor(y)} · free ${M.countBy(y, 'F')} · slave ${M.countBy(y, 'S')}`; }
      case 'census': return `enslaved people: about ${M.ENSLAVED[0][1]} million (${M.ENSLAVED[0][0]}) → ${M.ENSLAVED.at(-1)[1]} million (${M.ENSLAVED.at(-1)[0]})`;
      case 'map': return page.look.secede ? `${M.monthOf(M.secYear(c))} · ${M.seceded(M.secYear(c))} of ${M.SECEDE.length} states seceded` : 'free states · slave states · 1860';
      default: return '';
    }
  },
});
