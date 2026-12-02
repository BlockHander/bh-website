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
      case 'voyage': { const p = M.voyageU(M.U(s, 'voyage')); return `ट्रॉय से टाइबर तक: ${M.STOPS.length} पड़ाव
${p.go < 0.75 ? "पुस्तकें 2 और 3: एनीअस की कहानी" : "पुस्तकें 1, 6 और 7"}`; }
      case 'proem': return "एनीड 1.1–11\nविषय · आह्वान · प्रश्न";
      case 'meter': { const p = M.meterU(M.U(s, 'meter')), k = M.ROWS[Math.min(Math.floor(p.beat * 3), 2)].k; return `${k}: ${M.PATTERN[k]} + ¯ ×
${12 + M.nDactyls(k)} अक्षर, ${M.nDactyls(k)} डैक्टिल`; }
      case 'order': return "1.4: A B A B\nsynchysis";
      case 'storm': return "1.105: praeruptus aquae mons\nपंक्ति एक अक्षर पर खत्म होती है";
      case 'simile': return "qualis … Diana\ntalis erat Dido";
      case 'horse': return "2.49: timeo Danaos\net dona ferentis";
      case 'walls': { const h = M.horseAt(M.wallsU(M.U(s, 'walls')).roll); return h.halt >= 0 && h.halt < M.HALTS ? `ठहराव ${h.halt + 1} में से ${M.HALTS}
arma dedere sonitum` : `द्वार पर ${M.HALTS} ठहराव
quater … substitit`; }
    }
    return '';
  },
});
