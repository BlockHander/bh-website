// Unit 3 of AP World History: land-based empires, c. 1450–1750, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const who = k => k === 'na' ? "納迪爾沙阿" : M.EMP[k].name;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 20.5 : clock }),   // 20.5 s: the cover near 1700, every empire at full stretch; the Taj built
  readout({ c }, page) {
    switch (page.scene) {
      case 'emp': { const y = M.coverYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'guns': { const y = M.gunYear(c), b = M.battleAt(y); return `${Math.round(y)}${b ? `\n${b.name}, ${b.y}: ${b.win ? `${who(b.win)} over ${b.lose}` : `${b.lose} 被擊退`}` : ''}`; }
      case 'admin': return `德夫希爾梅：約 ${M.DEVSHIRME.ages[0]}–${M.DEVSHIRME.ages[1]} 歲的男孩
蒙兀兒稅收：收成的 ⅓ · 泰姬陵 ${Math.round(M.tajYear(c))}`;
      case 'faith': { const y = M.faithYear(c), r = M.FAITH_NOW(y); return `${Math.round(y)}\n${r.length ? `latest: ${r[r.length - 1]}` : "西方基督教世界仍是同一個教會"}`; }
      case 'comp': { const y = M.compYear(c); return `${Math.round(y)}：5 個帝國中有 ${M.rulingNow(y).length} 個存在`; }
      default: return '';
    }
  },
});
