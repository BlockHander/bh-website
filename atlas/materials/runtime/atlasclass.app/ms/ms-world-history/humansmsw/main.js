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
      case 'spread': return `kira-kira ${M.ya500(M.yaOf(c))} tahun lalu
wilayah terkini yang dicapai: ${M.regionNow(c)}`;
      case 'dig': { const L = M.LAYERS[M.digLayer(c)]; return `lapisan ${M.digLayer(c) + 1}: ${L.name}, ${L.ya ? `kira-kira ${M.k(L.ya)} tahun lalu` : 'today'}
ditemui: ${L.find}`; }
      case 'farm': return `${M.bce(M.farmYear(c))}
pertanian di ${M.farmsBy(c).length} daripada ${M.FARMS.length} tempat`;
      case 'village': return `tahun ${M.villYear(c) + 1}: ${M.season(c)}
lebihan disimpan: ${Math.floor(M.stored(c) + 1e-6)} bakul (model)`;
      default: return '';
    }
  },
});
