// Chapter 4: exploration and the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const fmt = n => Math.round(n).toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 7.5,   // open with most colonies founded
  lookKeys: ['reg'],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cols': {
        if (page.look.reg) { const r = M.REGIONS[M.regionAt(c)]; return `${r.name}\n${r.work}`; }
        const y = M.coverYear(c), last = M.COLONIES.filter(k => k[2] <= y).pop();
        return `${Math.round(y)} · colonies: ${M.foundedBy(y)} of ${M.COLONIES.length}${last ? `\nlatest: ${last[1]}, ${last[2]}` : ''}`;
      }
      case 'voyage': return `1492: ${M.leg(M.sail(c))}`;
      case 'emp': { const y = M.empYear(c), s = M.SETTLE.filter(k => k[2] <= y).pop(); return `${Math.round(y)}${s ? `\nlatest: ${s[0]} (${s[1]}), ${s[2]}` : ''}`; }
      case 'fort': return `Jamestown, ${M.JAMESTOWN.year}\nabout ${M.JAMESTOWN.colonists} colonists`;
      case 'pop': { const p = M.POP[2]; return `${p[0]}: ${fmt(p[1])} people\nBlack: ${fmt(p[2])} (about 1 in ${Math.round(1 / M.SHARE_1750)})`; }
    }
    return '';
  },
});
