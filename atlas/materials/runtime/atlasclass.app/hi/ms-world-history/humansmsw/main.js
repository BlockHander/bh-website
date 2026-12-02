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
      case 'spread': return `लगभग ${M.ya500(M.yaOf(c))} वर्ष पहले
पहुँचा सबसे नया क्षेत्र: ${M.regionNow(c)}`;
      case 'dig': { const L = M.LAYERS[M.digLayer(c)]; return `परत ${M.digLayer(c) + 1}: ${L.name}, ${L.ya ? `लगभग ${M.k(L.ya)} वर्ष पहले` : 'today'}
मिला: ${L.find}`; }
      case 'farm': return `${M.bce(M.farmYear(c))}
${M.FARMS.length} में से ${M.farmsBy(c).length} जगहों पर खेती`;
      case 'village': return `वर्ष ${M.villYear(c) + 1}: ${M.season(c)}
संग्रहित अतिरिक्त अनाज: ${Math.floor(M.stored(c) + 1e-6)} टोकरियाँ (मॉडल)`;
      default: return '';
    }
  },
});
