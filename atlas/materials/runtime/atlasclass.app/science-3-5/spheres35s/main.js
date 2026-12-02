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
      case 'spheres': return `${M.SPHERES.length} spheres\nland, water, air and life`;
      case 'interact': return M.raining(c) > 0.3 ? 'raining: sand washed downhill' : 'dry: the root keeps growing';
      case 'water': return `fresh water: ${M.ALL[2][1]}% of all water\nin a 1-liter bottle: ${M.FRESH_ML} mL`;
      case 'protect': return `${M.SHOWER.long} min: ${M.LONG_L} L, ${M.SHOWER.short} min: ${M.SHORT_L} L\nsaved: ${M.SAVED_L} L a shower`;
    }
    return '';
  },
});
