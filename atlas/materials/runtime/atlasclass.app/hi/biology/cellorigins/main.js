// Chapter 9: origins of cells and viruses (HL), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 5.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "एक आदिकोशिका बढ़ती है और विभाजित होती है";
      case 'earth': { const t = M.ageAt(c); return `${f(t, 2)} अरब वर्ष पहले = ${M.hhmm(M.clockOf(t))}`; }
      case 'mu': return `${M.MU.days} में से दिन ${f(M.muDay(c), 1)}`;
      case 'rna': return `${M.RNA.seq.length} में से ${M.copied(c)} न्यूक्लियोटाइड की प्रतिलिपि बनी`;
      case 'proto': return "वसीय अम्ल जुड़कर झिल्लियाँ बनाते हैं";
      case 'luca': return "LUCA → जीवाणु, आर्किया, यूकैरियोट";
      case 'strom': return `प्रति वर्ष लगभग ${M.STROM.mm} mm`;
      case 'vstruct': return "कैप्सिड, जीनोम, और कभी-कभी एक आवरण";
      case 'vdiv': return "कुंडलित · विंशफलकीय · शीर्ष और पूँछ";
      case 'lytic': return M.lyticStep(c);
      case 'lyso': return M.lysoStep(c);
      case 'vorig': return "पलायन · ह्रास · विषाणु-प्रथम";
      case 'drift': { const g = M.driftGen(c); return `पीढ़ी ${f(g, 1)}   नया रूप ${Math.round(M.share(g) * 100)}%`; }
      default: return '';
    }
  },
});
