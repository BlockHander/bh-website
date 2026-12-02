// Chapter 3: DNA and its replication, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: phage DNA inside, the second generation's bands, the fork half made
  state: (clock, reduced) => ({ c: reduced ? 6.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'helix': return `${M.HELIX.turn} bp प्रति घुमाव   ${M.HELIX.rise} nm प्रति bp
${Math.round(((M.helixTurn(c) * 180 / Math.PI) % 360 + 360) % 360)}° घुमाया गया`;
      case 'phage': { const u = M.phase(c, M.PHAGE.run); return `${u < M.PHAGE.inject[0] ? 'attached' : u < M.PHAGE.blend[0] ? "DNA प्रविष्ट हो रहा है" : "ब्लेंडर से मिश्रित: आवरण अलग"}
³²P अंदर · ³⁵S बाहर`; }
      case 'ms': { const n = M.genAt(c), r = M.semi(n); return `¹⁴N में पीढ़ी ${n}
भारी ${pct(r.heavy)}   संकर ${pct(r.hybrid)}   हल्का ${pct(r.light)}`; }
      case 'fork': { const u = M.phase(c, M.FORK.run); return `ओकाज़ाकी खंड आरंभ हुए ${M.FRAGS.filter(x => u > x[2]).length} में से ${M.FRAGS.length}
जुड़े ${M.FRAGS.filter((x, j) => M.sealed(j, u)).length}`; }
      case 'ori': return `वृत्त की प्रतिलिपि बनी ${Math.round(100 * M.circleDone(M.phase(c, M.ORI.run)))}%
E. coli ≈ ${Math.round(M.ECOLI_S / 60)} मिनट, 2 द्विशाखाओं के साथ`;
      case 'telo': return `दोहराव जुड़े ${Math.floor(M.teloAdded(M.phase(c, M.TELO.run)))} में से ${M.TELO.adds}
5′-${M.TELO.repeat}-3′`;
    }
    return '';
  },
});
