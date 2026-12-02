// Chapter 5: the Aeneid, Books 4 to 12, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': return "카르타고에서 티베리스강까지\n4–7권";
      case 'city': return "4.86–89: 공사는 끊긴 채\n매달려 있다";
      case 'fama': return `4.173: ${M.PATTERN['4.173']} + ¯ ×\n4.181: ${M.PATTERN['4.181']} + ¯ ×`;
      case 'speech': return `디도: ${M.DIDO_SP.length}행, 그중 물음 ${M.QUESTIONS.length}행
아이네아스: ${M.AEN_SP.length}행`;
      case 'shade': return "6.469: illa solo fixos\noculos aversa tenebat";
      case 'parade': return "parcere subiectis\net debellare superbos";
      case 'latium': return "7.808: illa vel intactae\nsegetis per summa volaret";
      case 'camilla': return `11.563: ${M.PATTERN['11.563']} + ¯ ×
infelix fugit in iaculo`;
      case 'bargain': return `남는 것: ${M.KEEP.length} · 무너지는 것: ${M.LOSE.length}
occiditque sinas cum nomine Troia`;
      case 'duel': return `${M.LAYERS}겹 방패
Pallas, Pallas`;
    }
    return '';
  },
});
