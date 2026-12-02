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
      case 'spread': return `약 ${M.ya500(M.yaOf(c))}년 전
가장 늦게 닿은 지역: ${M.regionNow(c)}`;
      case 'dig': { const L = M.LAYERS[M.digLayer(c)]; return `${M.digLayer(c) + 1}번째 층: ${L.name}, ${L.ya ? `약 ${M.k(L.ya)}년 전` : 'today'}
발견된 것: ${L.find}`; }
      case 'farm': return `${M.bce(M.farmYear(c))}
${M.FARMS.length}곳 중 ${M.farmsBy(c).length}곳에서 농사`;
      case 'village': return `${M.villYear(c) + 1}년째: ${M.season(c)}
저장된 잉여: 바구니 ${Math.floor(M.stored(c) + 1e-6)}개(모형)`;
      default: return '';
    }
  },
});
