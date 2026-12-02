// Chapter 5 of Science K–2: plant and animal parts, on the shared book.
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
      case 'open': return `${M.PARTS[M.showPart0(c)].name.toLowerCase()}:\n${M.PARTS[M.showPart0(c)].job}`;
      case 'plant': return "물: 뿌리 → 줄기 → 잎";
      case 'animal': return `거북의 머리: ${M.hide2(c) > 0.5 ? 'inside' : 'out'}`;
      case 'burr': return `도깨비바늘 열매: ${M.stick3(c) > 0.9 ? 'stuck' : 'loose'}
찍찍이: ${M.close3(c) > 0.9 ? 'closed' : 'open'}`;
      case 'nest': return M.beg4(c) ? "병아리: 울어요" : "병아리: 먹이를 먹었어요";
      case 'family': { const k = M.look5(c); return k ? `새끼 ${M.PUPS5}마리 중 ${k}번째` : "어미"; }
    }
    return '';
  },
});
