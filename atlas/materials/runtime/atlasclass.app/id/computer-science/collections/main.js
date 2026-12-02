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
      if (k >= M.DATA.length) return `rata-rata ${R.avg} langkah
dari ${R.count} dari ${M.DATA.length} catatan`;
      const d = M.DATA[k], st = R.steps[k];
      return `catatan ${k + 1}: ${d.steps === null ? "hilang, dilewati" : d.steps + ' steps'}
total ${st.total}   count ${st.count}`;
    }
    return ORDER.includes(page.scene) ? M.at(s, page.scene).cur.ro : '';
  },
});
export const PRACTICE = {};
