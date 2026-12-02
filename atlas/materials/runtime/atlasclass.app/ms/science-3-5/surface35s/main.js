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
      case 'layers': { const n = M.layersDown(c); return n ? `lapisan termendap: ${n}
terbaharu: ${M.LAYERS[n - 1][0]}` : "batuan dasar: belum ada lapisan"; }
      case 'weather': return M.freeze(c) > 0.5 ? `beku: ais memerlukan ruang kira-kira ${M.SWELL}% lebih banyak
rekahan ditolak menjadi lebih lebar` : "cair: air memenuhi rekahan";
      case 'river': return `hakisan: sungai membawa pasir pergi
pemendapan: ia menjatuhkan pasir di laut`;
      case 'map': return `Cincin Api: kira-kira ${M.RING_PCT}% daripada
gempa bumi terbesar`;
      case 'shake': return Math.abs(M.shake(c)) > 0.01 ? "bergegar\nmenara bertopang bergoyang kurang" : 'still';
    }
    return '';
  },
});
