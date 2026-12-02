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
      case 'spread': return `about ${M.ya500(M.yaOf(c))} years ago\nlatest region reached: ${M.regionNow(c)}`;
      case 'dig': { const L = M.LAYERS[M.digLayer(c)]; return `layer ${M.digLayer(c) + 1}: ${L.name}, ${L.ya ? `about ${M.k(L.ya)} years ago` : 'today'}\nfound: ${L.find}`; }
      case 'farm': return `${M.bce(M.farmYear(c))}\nfarming in ${M.farmsBy(c).length} of ${M.FARMS.length} places`;
      case 'village': return `year ${M.villYear(c) + 1}: ${M.season(c)}\nsurplus stored: ${Math.floor(M.stored(c) + 1e-6)} baskets (model)`;
      default: return '';
    }
  },
});
