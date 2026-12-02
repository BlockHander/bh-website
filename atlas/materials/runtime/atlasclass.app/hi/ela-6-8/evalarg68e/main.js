// English 6–8, chapter 5: evaluating arguments, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; each scene loops on its own M.RUN and holds M.STILL with reduced motion
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'build': return `कारण ${M.REASONS.length}, प्रमाण ${M.REASONS.filter(r => r.evidence).length} के साथ`;
      case 'relevant': { const u = M.U(s, 'relevant'); return `2 में से ${Math.round(2 * M.filled(u))} प्रासंगिक टुकड़े अपनी जगह पर
${M.filled(u) >= 1 ? 'sufficient' : "अभी पर्याप्त नहीं"}`; }
      case 'factop': return M.STATEMENTS[M.sortAt(M.U(s, 'factop'))].fact ? "तथ्य: इसे जाँचा जा सकता है" : "राय: लोग असहमत हो सकते हैं";
      case 'bias': return M.omitU(M.U(s, 'bias')) > 0.5 ? `एक पक्ष छूट गया
तराज़ू झुक जाती है` : "दोनों पक्ष तौले गए";
      case 'fallacy': { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return `${f.name}\n${f.flaw}`; }
    }
    return '';
  },
});
