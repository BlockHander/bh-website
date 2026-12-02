// Chapter 5: proof of stake and BFT, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 13,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'select': { const n = M.selectAt(t(s, 'select')).n; return `स्लॉट ${n}: वैलिडेटर ${M.PICKS[n - 1] + 1}
वैलिडेटर 6: ${n} में से ${M.countTo(n)[5]}`; }
      case 'bft': return `n = ${M.BFT_N}, f = ${M.BFT_F}
कोरम ${M.quorum(M.BFT_N)}`;
      case 'overlap': return `${M.QN} में से ${M.QQ} के कोरम
ओवरलैप ≥ ${M.minOverlap(M.QN)}`;
      case 'rounds': { const p = Math.min(2, Math.floor(M.roundsAt(t(s, 'rounds')).ph)); return `${M.PHASES[p][0]}: ${M.PHASES[p][1]} संदेश
राउंड: ${M.MSGS}`; }
      case 'epochs': { const k = Math.floor(M.epochsAt(t(s, 'epochs')).slot); return `स्लॉट ${k} · युग ${Math.floor(k / M.EPOCH_SLOTS) + 1}
${(k * M.SLOT_S / 60).toFixed(1)} मिनट`; }
      case 'slash': return `${M.SN} में से ${M.SBOTH.length} ने दोनों पर हस्ताक्षर किए
दंड ×${M.MULT} बढ़ता है`;
      case 'merge': return `${M.MERGE}
ऊर्जा −${M.ENERGY_CUT}%`;
    }
    return '';
  },
});
