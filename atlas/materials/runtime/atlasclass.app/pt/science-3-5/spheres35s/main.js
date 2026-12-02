// Chapter 10: Earth's spheres and water, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: raining, the rock half split, the columns full
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'spheres': return `${M.SPHERES.length} esferas
terra, água, ar e vida`;
      case 'interact': return M.raining(c) > 0.3 ? "chovendo: a areia desce o morro" : "seco: a raiz continua crescendo";
      case 'water': return `água doce: ${M.ALL[2][1]}% de toda a água
em uma garrafa de 1 litro: ${M.FRESH_ML} mL`;
      case 'protect': return `${M.SHOWER.long} min: ${M.LONG_L} L, ${M.SHOWER.short} min: ${M.SHORT_L} L
economizados: ${M.SAVED_L} L por banho`;
    }
    return '';
  },
});
