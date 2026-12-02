// Chapter 4 of Social Studies K–2: my community, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `${M.WALKERS0} neighbors`;
      case 'places': return M.PLACES1[M.place1(c)][0];
      case 'helpers': return `mobil pemadam kebakaran: ${M.where2(c)}`;
      case 'kinds': return `sekarang di: ${M.kind3(c)}`;
      case 'bus': return `riders: ${M.aboard4(c)}`;
      case 'park': return `sampah yang dipungut: ${M.picked5(c)} dari ${M.TRASH5}`;
    }
    return '';
  },
});
