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
tierra, agua, aire y vida`;
      case 'interact': return M.raining(c) > 0.3 ? "lluvia: la arena baja arrastrada por la cuesta" : "seco: la raíz sigue creciendo";
      case 'water': return `agua dulce: ${M.ALL[2][1]}% de toda el agua
en una botella de 1 litro: ${M.FRESH_ML} mL`;
      case 'protect': return `${M.SHOWER.long} min: ${M.LONG_L} L, ${M.SHOWER.short} min: ${M.SHORT_L} L
se ahorran ${M.SAVED_L} L por baño`;
    }
    return '';
  },
});
