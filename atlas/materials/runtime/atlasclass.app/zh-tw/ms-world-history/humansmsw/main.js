// World History 6–7, chapter 1: early humans and the farming revolution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['city'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 18 : clock }),   // 18 s: late in each run, most of the world and the farms drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'spread': return `約 ${M.ya500(M.yaOf(c))} 年前
最新抵達的地區:${M.regionNow(c)}`;
      case 'dig': { const L = M.LAYERS[M.digLayer(c)]; return `第 ${M.digLayer(c) + 1} 層:${L.name},${L.ya ? `約 ${M.k(L.ya)} 年前` : 'today'}
發現:${L.find}`; }
      case 'farm': return `${M.bce(M.farmYear(c))}
在 ${M.FARMS.length} 個地方中,有 ${M.farmsBy(c).length} 個地方開始農耕`;
      case 'village': return `第 ${M.villYear(c) + 1} 年:${M.season(c)}
儲存的剩餘糧食:${Math.floor(M.stored(c) + 1e-6)} 籃(模型)`;
      default: return '';
    }
  },
});
