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
      case 'open': return `어린이 ${M.KIDS0}명
선생님 1명`;
      case 'groups': return M.GROUPS1[Math.max(M.ring1(c), 1) - 1];
      case 'door': return `문을 지난 어린이: ${M.LINE2}명 중 ${M.through2(c)}명`;
      case 'street': return `car: ${M.stopped3(c) ? 'stopped' : 'moving'}`;
      case 'charge': return `정지 표지판: ${M.paddle4(c) > 0.5 ? 'up' : 'down'}`;
      case 'circle': return `${M.CIRCLE5}번 중 ${M.speaker5(c) + 1}번째 차례`;
    }
    return '';
  },
});
