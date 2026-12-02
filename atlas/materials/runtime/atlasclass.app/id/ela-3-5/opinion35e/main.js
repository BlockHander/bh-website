// Chapter 5: opinion writing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'pillars': { const b = M.build2(c); return b < 1 / 3 ? "meletakkan fakta" : b < 2 / 3 ? "menegakkan alasan di atasnya" : "opini di puncaknya"; }
      case 'sort': { const n = M.SORT.filter((_, i) => M.drop1(c, i) > 0.98); return `fakta ${n.filter(s => s[1] === 'fact').length} · opini ${n.filter(s => s[1] === 'opinion').length}`; }
      case 'stack': { const n = M.PARTS.filter((_, i) => M.stack3(c, i) > 0.95).length; return `${n} dari ${M.PARTS.length} bagian sudah terpasang`; }
      case 'links': return M.link4(c) > 0.9 ? "because: sebuah alasan\nfor example: sebuah contoh" : "tiga gagasan, belum tersambung";
      case 'revise': { const n = [1, 2, 3].filter(i => M.swap5(c, i) > 0.98).length; return `${n} dari 3 kalimat sudah direvisi`; }
    }
    return '';
  },
});
