// Chapter 9: food webs and the cycle of matter, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the willow grown, the energy reaching the fox
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'willow': return `tahun ${M.year(c)}
pokok ${M.WILLOW.start} lb → kira-kira ${M.WILLOW.end} lb; tanah kehilangan ${M.WILLOW.lostOz} oz`;
      case 'chain': { const i = Math.min(2, Math.floor(M.along(c))); return `${M.CHAIN[i]} → ${M.CHAIN[i + 1]}
kira-kira 1/${M.TENTH} disalurkan pada setiap langkah`; }
      case 'web': { const i = Math.min(M.PATH3.length - 2, Math.floor(M.step3(c))); return `${M.PATH3[i]} → ${M.PATH3[i + 1]}
${M.EATS.length} pautan dalam siratan`; }
      case 'cycle': return `jirim kini di: ${M.stage4(c)}`;
    }
    return '';
  },
});
