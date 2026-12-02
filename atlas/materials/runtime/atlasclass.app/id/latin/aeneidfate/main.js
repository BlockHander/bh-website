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
      case 'map': return "Carthage ke Sungai Tiber\nBuku 4 sampai 7";
      case 'city': return "4.86–89: pekerjaan menggantung\nterputus";
      case 'fama': return `4.173: ${M.PATTERN['4.173']} + ¯ ×\n4.181: ${M.PATTERN['4.181']} + ¯ ×`;
      case 'speech': return `Dido: ${M.DIDO_SP.length} baris, ${M.QUESTIONS.length} dengan pertanyaan
Aeneas: ${M.AEN_SP.length} baris`;
      case 'shade': return "6.469: illa solo fixos\noculos aversa tenebat";
      case 'parade': return "parcere subiectis\net debellare superbos";
      case 'latium': return "7.808: illa vel intactae\nsegetis per summa volaret";
      case 'camilla': return `11.563: ${M.PATTERN['11.563']} + ¯ ×
infelix fugit in iaculo`;
      case 'bargain': return `bertahan: ${M.KEEP.length} · jatuh: ${M.LOSE.length}
occiditque sinas cum nomine Troia`;
      case 'duel': return `perisai ${M.LAYERS} lapis
Pallas, Pallas`;
    }
    return '';
  },
});
