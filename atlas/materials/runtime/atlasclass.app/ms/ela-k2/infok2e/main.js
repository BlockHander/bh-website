// Chapter 5 of Reading and Writing K–2: reading to learn, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return M.pick0(c) > 0.5 ? `sebuah buku tentang ${M.BOOKS0[0].toLowerCase()}` : '';
      case 'ask': { const n = M.q1(c); return n ? `${M.ASK1[n - 1][0]}\n${M.answer1(M.ASK1[n - 1])}` : ''; }
      case 'topic': return `topik: ${M.TOPIC2.toLowerCase()}
butiran: ${M.d2(c)}`;
      case 'features': { const n = M.f3(c); return n ? `${M.FEATURES3[n - 1][0]}\n${M.FEATURES3[n - 1][1]}` : ''; }
      case 'cycle': { const n = M.s4(c); return n ? `peringkat ${n} daripada ${M.CYCLE4.length}: ${M.CYCLE4[n - 1][0]}` : ''; }
      case 'steps': { const n = M.s5(c); return n ? `${M.STEPS5[n - 1][0]}: ${M.STEPS5[n - 1][1]}` : ''; }
    }
    return '';
  },
});
