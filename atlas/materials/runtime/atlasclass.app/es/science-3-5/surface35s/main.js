// Chapter 7: Earth's changing surface, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: three layers down, the crack frozen, the canyon half cut
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'layers': { const n = M.layersDown(c); return n ? `capas depositadas: ${n}
la más nueva: ${M.LAYERS[n - 1][0]}` : "roca madre: aún sin capas"; }
      case 'weather': return M.freeze(c) > 0.5 ? `congelada: el hielo ocupa cerca de ${M.SWELL}% más espacio
la grieta se ensancha` : "derretida: el agua llena la grieta";
      case 'river': return `erosión: el río se lleva la arena
depositación: la deja en el mar`;
      case 'map': return `Cinturón de Fuego: cerca del ${M.RING_PCT}% de
los terremotos más grandes`;
      case 'shake': return Math.abs(M.shake(c)) > 0.01 ? "temblor\nla torre con travesaños se mueve menos" : 'still';
    }
    return '';
  },
});
