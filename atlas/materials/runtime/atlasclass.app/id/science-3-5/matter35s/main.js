// Chapter 8: matter and its changes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the balloon full, the sugar spread, the bag puffed
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'air': return `udara: sekitar ${M.AIR_G_PER_L} g per liter
balon terisi ${Math.round(M.fillB(c) * 100)}%`;
      case 'dissolve': return `${M.WATER_G} g air + ${M.SUGAR_G} g gula
timbangan: ${M.SOLUTION_G} g`;
      case 'melt': return `${M.melt(c) > 0.5 ? 'liquid' : 'solid'}
timbangan: ${M.ICE_G} g`;
      case 'props': return `magnet menarik: ${M.MAGNETIC.join(', ')}`;
      case 'react': return `${M.fizz(c) > 0.3 ? "berbuih: gas baru" : "belum tercampur"}
timbangan: ${M.BAG_G} g`;
    }
    return '';
  },
});
