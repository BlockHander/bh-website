// Chapter 4: the Aeneid, Books 1 and 2, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'voyage': { const p = M.voyageU(M.U(s, 'voyage')); return `Troy to the Tiber: ${M.STOPS.length} stops\n${p.go < 0.75 ? 'Books 2 and 3: Aeneas’s story' : 'Books 1, 6 and 7'}`; }
      case 'proem': return 'Aeneid 1.1–11\nsubject · invocation · question';
      case 'meter': { const p = M.meterU(M.U(s, 'meter')), k = M.ROWS[Math.min(Math.floor(p.beat * 3), 2)].k; return `${k}: ${M.PATTERN[k]} + ¯ ×\n${12 + M.nDactyls(k)} syllables, ${M.nDactyls(k)} dactyls`; }
      case 'order': return '1.4: A B A B\nsynchysis';
      case 'storm': return '1.105: praeruptus aquae mons\nthe line ends on one syllable';
      case 'simile': return 'qualis … Diana\ntalis erat Dido';
      case 'horse': return '2.49: timeo Danaos\net dona ferentis';
      case 'walls': { const h = M.horseAt(M.wallsU(M.U(s, 'walls')).roll); return h.halt >= 0 && h.halt < M.HALTS ? `halt ${h.halt + 1} of ${M.HALTS}\narma dedere sonitum` : `${M.HALTS} halts at the gate\nquater … substitit`; }
    }
    return '';
  },
});
