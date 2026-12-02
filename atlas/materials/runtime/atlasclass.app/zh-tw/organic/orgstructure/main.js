// Chapter 1: structure and bonding, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'groups': { const G = M.groupNow(t); return `${G.group}\n${G.formula}`; }
      case 'draw': return `${M.PENTANOL.formula}\n${M.drawU(t) < 0.5 ? "畫出每個原子" : "鍵線式:C 上的 H 省略不畫"}`;
      case 'hyb': return M.HYB.map(h => `${h.bond} ${h.len} pm  ${h.hyb}`).join('\n');
      case 'res': { const o = M.coOrders(t); return `C–O 鍵級 ${o.map(x => x.toFixed(2)).join(' · ')}
O 上的電荷:${o.map(x => x > 1.9 ? '0' : x < 1.1 ? '−1' : '−½').join(' · ')}`; }
      case 'ims': { const b = M.bpNow(t); return `${b.name}  ${b.f}
沸點 ${b.bp} °C`; }
    }
    return '';
  },
});
