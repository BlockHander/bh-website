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
      case 'layers': { const n = M.layersDown(c); return n ? `lapisan yang terbentuk: ${n}
terbaru: ${M.LAYERS[n - 1][0]}` : "batuan dasar: belum ada lapisan"; }
      case 'weather': return M.freeze(c) > 0.5 ? `membeku: es memerlukan ruang sekitar ${M.SWELL}% lebih banyak
retakan terdorong makin lebar` : "mencair: air mengisi retakan";
      case 'river': return `erosi: sungai membawa pasir pergi
pengendapan: sungai menjatuhkan pasir di laut`;
      case 'map': return `Cincin Api: sekitar ${M.RING_PCT}% dari
gempa bumi terbesar`;
      case 'shake': return Math.abs(M.shake(c)) > 0.01 ? "bergetar\nmenara yang diperkuat bergoyang lebih sedikit" : 'still';
    }
    return '';
  },
});
