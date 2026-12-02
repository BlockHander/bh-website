// US History and Civics, chapter 2: the road to revolution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['proc'],
  buildWorld,
  // reduced motion: each scene's still is the same moment of its clock (the treaty signed, most acts up, chests flying)
  state: (clock, reduced) => ({ c: reduced ? 37.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'na': { const y = M.warYear(c); return `${Math.floor(y)}${y >= M.WAR.y1 - 0.01 ? " · 《巴黎条约》" : ''}`; }
      case 'acts': { const a = M.lastAct(c); return `${Math.floor(M.tlYear(c))}${a ? ` · ${a[1]}` : ''}
${M.count(c, 'act')} 项法令 · ${M.count(c, 'answer')} 次回应`; }
      case 'tea': return `${M.TEA.date}
${M.TEA.chests} 箱茶叶中已倒掉 ${M.dumped(c)} 箱`;
      case 'road': return `${M.ROAD.date}\n${M.roadStep(c)}`;
      default: return '';
    }
  },
});
