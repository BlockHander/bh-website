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
      case 'map': return "カルタゴからテヴェレ川へ\n第4巻から第7巻";
      case 'city': return "4.86–89:工事は中断され\n宙に浮く";
      case 'fama': return `4.173: ${M.PATTERN['4.173']} + ¯ ×\n4.181: ${M.PATTERN['4.181']} + ¯ ×`;
      case 'speech': return `ディードー:${M.DIDO_SP.length}行、うち${M.QUESTIONS.length}行は問い
アエネーアース:${M.AEN_SP.length}行`;
      case 'shade': return "6.469: illa solo fixos\noculos aversa tenebat";
      case 'parade': return "parcere subiectis\net debellare superbos";
      case 'latium': return "7.808: illa vel intactae\nsegetis per summa volaret";
      case 'camilla': return `11.563:${M.PATTERN['11.563']} + ¯ ×
infelix fugit in iaculo`;
      case 'bargain': return `残る:${M.KEEP.length} · 滅びる:${M.LOSE.length}
occiditque sinas cum nomine Troia`;
      case 'duel': return `${M.LAYERS}枚重ねの盾
Pallas, Pallas`;
    }
    return '';
  },
});
