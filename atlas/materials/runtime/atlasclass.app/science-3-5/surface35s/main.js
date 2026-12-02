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
      case 'layers': { const n = M.layersDown(c); return n ? `layers laid down: ${n}\nnewest: ${M.LAYERS[n - 1][0]}` : 'bedrock: no layers yet'; }
      case 'weather': return M.freeze(c) > 0.5 ? `frozen: ice takes about ${M.SWELL}% more room\nthe crack is pushed wider` : 'melted: water fills the crack';
      case 'river': return `erosion: the river carries sand away\ndeposition: it drops the sand at the sea`;
      case 'map': return `Ring of Fire: about ${M.RING_PCT}% of\nthe largest earthquakes`;
      case 'shake': return Math.abs(M.shake(c)) > 0.01 ? 'shaking\nthe braced tower sways less' : 'still';
    }
    return '';
  },
});
