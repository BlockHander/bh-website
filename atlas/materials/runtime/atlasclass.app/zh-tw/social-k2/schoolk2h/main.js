// Chapter 1 of Social Studies K–2: me and my school, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `${M.KIDS0} 位小朋友
1 位老師`;
      case 'groups': return M.GROUPS1[Math.max(M.ring1(c), 1) - 1];
      case 'door': return `走過門:${M.through2(c)} / ${M.LINE2}`;
      case 'street': return `car: ${M.stopped3(c) ? 'stopped' : 'moving'}`;
      case 'charge': return `停止標誌:${M.paddle4(c) > 0.5 ? 'up' : 'down'}`;
      case 'circle': return `第 ${M.speaker5(c) + 1} 次,共 ${M.CIRCLE5} 次`;
    }
    return '';
  },
});
