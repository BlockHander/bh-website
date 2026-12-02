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
        return `${Math.round(y)} · 殖民地:${M.COLONIES.length} 個中的 ${M.foundedBy(y)} 個${last ? `
最新:${last[1]},${last[2]}` : ''}`;
      }
      case 'voyage': return `1492: ${M.leg(M.sail(c))}`;
      case 'emp': { const y = M.empYear(c), s = M.SETTLE.filter(k => k[2] <= y).pop(); return `${Math.round(y)}${s ? `
最新:${s[0]}(${s[1]}),${s[2]}` : ''}`; }
      case 'fort': return `詹姆斯鎮,${M.JAMESTOWN.year}
約 ${M.JAMESTOWN.colonists} 位殖民者`;
      case 'pop': { const p = M.POP[2]; return `${p[0]}:${fmt(p[1])} 人
黑人:${fmt(p[2])}(約每 ${Math.round(1 / M.SHARE_1750)} 人中有 1 人)`; }
    }
    return '';
  },
});
