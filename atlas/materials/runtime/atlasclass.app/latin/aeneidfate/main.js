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
      case 'map': return 'Carthage to the Tiber\nBooks 4 to 7';
      case 'city': return '4.86–89: the works hang\ninterrupted';
      case 'fama': return `4.173: ${M.PATTERN['4.173']} + ¯ ×\n4.181: ${M.PATTERN['4.181']} + ¯ ×`;
      case 'speech': return `Dido: ${M.DIDO_SP.length} lines, ${M.QUESTIONS.length} with questions\nAeneas: ${M.AEN_SP.length} lines`;
      case 'shade': return '6.469: illa solo fixos\noculos aversa tenebat';
      case 'parade': return 'parcere subiectis\net debellare superbos';
      case 'latium': return '7.808: illa vel intactae\nsegetis per summa volaret';
      case 'camilla': return `11.563: ${M.PATTERN['11.563']} + ¯ ×\ninfelix fugit in iaculo`;
      case 'bargain': return `stays: ${M.KEEP.length} · falls: ${M.LOSE.length}\nocciditque sinas cum nomine Troia`;
      case 'duel': return `a shield of ${M.LAYERS} layers\nPallas, Pallas`;
    }
    return '';
  },
});
