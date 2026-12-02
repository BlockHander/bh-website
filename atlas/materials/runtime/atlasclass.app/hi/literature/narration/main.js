// Chapter 4: narration, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['fp', 'lim', 'third', 'reader'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'cones': { const L = page.look, u = M.U(s, 'cones'), w = M.modeW(u, L.third ? M.CYCLE_3RD : M.CYCLE_ALL), k = L.fp ? 'fp' : L.lim ? 'lim' : Object.keys(w).reduce((a, b) => w[b] > w[a] ? b : a), m = M.MODES.find(x => x.key === k);
        return `${m.name}: ${m.who}
देखता है ${m.sees}; जानता है ${m.knows}`; }
      case 'voice': return "Poe पन्ना लिखते हैं; कथावाचक उसे बोलता है\nएक “you” से, जो उसे पागल समझता है";
      case 'speaker': { const a = M.manAt(M.U(s, 'speaker')); return `पंक्ति ${a.i + 1}: ${M.HARDY_MAN.lines[a.i]}
${M.MAN_BEATS[a.i]} ठहराव${M.MAN_BEATS[a.i] > 1 ? 's' : ''} (${M.MAN_BEATS[a.i] - 1} डैश${M.MAN_BEATS[a.i] === 2 ? '' : 'es'})`; }
      case 'distance': return page.look.reader ? "Jane, विवाह के दस साल बाद, पाठक की ओर मुड़ती है" : `दूरी: ${M.distName(M.distU(M.U(s, 'distance')))}
दिखाए गए ब्योरे: ${M.DETAILS} में से ${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))}`;
      case 'stream': return "विचारों की एक अटूट धारा\nअभी → Bourton → Peter Walsh → अभी";
      case 'dial': { const k = M.dialStep(M.U(s, 'dial')); return `पढ़े गए शब्द: ${M.TONE_WORDS.length} में से ${k}
स्वर: ${M.dialName(M.dialAt(M.U(s, 'dial')))}`; }
      case 'diction': { const u = M.U(s, 'diction'); return `कथावाचक के शब्द: ${M.tilesIn(u, M.DICTION.gilman.length)}
साधारण शब्द: ${M.tilesIn(u, M.DICTION.plain.length)}`; }
      case 'syntax': return `${M.SENTENCES} वाक्य, ${M.CLAUSES.length} उपवाक्य, कोई मुख्य क्रिया नहीं
“fog” ${M.FOG_ALL} बार; ${M.FOG_OPEN} उपवाक्य उसी से शुरू होते हैं`;
      case 'omit': { const a = M.dukeAt(M.U(s, 'omit')), d = M.DUKE[Math.max(a.k, 0)]; return `${M.DUCHESS.lines.length} में से पंक्ति ${a.line}
किस पर: ${d.name}`; }
      case 'gap': return `कहता है: शांत
दिखाता है: बेचैनी के ${M.AGIT_N} में से ${M.agitIn(M.U(s, 'gap'))} निशान`;
      case 'voices': { const i = M.ruinAt(M.U(s, 'voices')); return `पंक्ति ${i + 1}: ${M.RUINED_WHO[i] === 'friend' ? "सहेली" : '’Melia'}
सहेली ${M.RUIN_COUNT.friend} पंक्तियाँ · ’Melia ${M.RUIN_COUNT.melia}`; }
      case 'shift': return "लाल: लड़का, तब · नीला: बड़ा आदमी, अब\nएक चित्रण, माप नहीं";
    }
    return '';
  },
});
