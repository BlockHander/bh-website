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
      case 'spread': return `khoảng ${M.ya500(M.yaOf(c))} năm trước
vùng đến sau cùng: ${M.regionNow(c)}`;
      case 'dig': { const L = M.LAYERS[M.digLayer(c)]; return `lớp ${M.digLayer(c) + 1}: ${L.name}, ${L.ya ? `khoảng ${M.k(L.ya)} năm trước` : 'today'}
tìm thấy: ${L.find}`; }
      case 'farm': return `${M.bce(M.farmYear(c))}
nông nghiệp ở ${M.farmsBy(c).length} trên ${M.FARMS.length} nơi`;
      case 'village': return `năm ${M.villYear(c) + 1}: ${M.season(c)}
lượng dư được cất giữ: ${Math.floor(M.stored(c) + 1e-6)} giỏ (mô hình)`;
      default: return '';
    }
  },
});
