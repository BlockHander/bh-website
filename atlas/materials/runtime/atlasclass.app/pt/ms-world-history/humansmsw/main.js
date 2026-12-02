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
      case 'spread': return `há cerca de ${M.ya500(M.yaOf(c))} anos
região mais recente alcançada: ${M.regionNow(c)}`;
      case 'dig': { const L = M.LAYERS[M.digLayer(c)]; return `camada ${M.digLayer(c) + 1}: ${L.name}, ${L.ya ? `há cerca de ${M.k(L.ya)} anos` : 'today'}
encontrado: ${L.find}`; }
      case 'farm': return `${M.bce(M.farmYear(c))}
agricultura em ${M.farmsBy(c).length} de ${M.FARMS.length} lugares`;
      case 'village': return `ano ${M.villYear(c) + 1}: ${M.season(c)}
excedente guardado: ${Math.floor(M.stored(c) + 1e-6)} cestos (modelo)`;
      default: return '';
    }
  },
});
