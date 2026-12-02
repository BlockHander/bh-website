// US History and Civics, chapter 6: the early republic, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['war'],
  buildWorld,
  // reduced motion: all five presidents, the law struck, Lewis and Clark at the Pacific, Europe held back
  state: (clock, reduced) => ({ c: reduced ? 39.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'pres': { const p = M.presNow(c); return `${Math.floor(M.presYear(c))} · ${p[0]}${p[3] === 'none' ? '' : `, ${p[3]}`}`; }
      case 'court': return `Marbury v. Madison,${M.MARBURY.date}
${M.struck(c) > 0.5 ? "相冲突的法律无效" : "把宪法和一项法律放在天平上比较"}`;
      case 'lp': return page.look.war ? `1812 年战争:${M.WAR.declared} – ${M.WAR.orleans}` : M.trekStep(c);
      case 'doc': return `门罗主义,${M.MONROE.date}`;
      default: return '';
    }
  },
});
