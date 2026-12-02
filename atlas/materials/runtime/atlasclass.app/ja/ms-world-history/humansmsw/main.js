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
      case 'spread': return `約${M.ya500(M.yaOf(c))}年前
最新の到達地域：${M.regionNow(c)}`;
      case 'dig': { const L = M.LAYERS[M.digLayer(c)]; return `${M.digLayer(c) + 1}層目：${L.name}、${L.ya ? `約${M.k(L.ya)}年前` : 'today'}
見つかったもの：${L.find}`; }
      case 'farm': return `${M.bce(M.farmYear(c))}
${M.FARMS.length}か所のうち${M.farmsBy(c).length}か所で農耕`;
      case 'village': return `${M.villYear(c) + 1}年目：${M.season(c)}
貯めた余り：${Math.floor(M.stored(c) + 1e-6)}かご（モデル）`;
      default: return '';
    }
  },
});
