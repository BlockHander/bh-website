// Chapter 4: data collections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, ORDER } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['p'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  // the readout is the film's own line for this step (model.js), or the data scene's running totals
  readout(s, page) {
    if (page.scene === 'data') {
      const k = M.dataAt(s), R = M.DATA_RUN;
      if (k < 0) return `${M.DATA.length} records`;
      if (k >= M.DATA.length) return `purata ${R.avg} langkah
daripada ${R.count} daripada ${M.DATA.length} rekod`;
      const d = M.DATA[k], st = R.steps[k];
      return `rekod ${k + 1}: ${d.steps === null ? "tiada, dilangkau" : d.steps + ' steps'}
jumlah ${st.total}   kiraan ${st.count}`;
    }
    return ORDER.includes(page.scene) ? M.at(s, page.scene).cur.ro : '';
  },
});
export const PRACTICE = {};
