// Chapter 2: Pliny's letters on the eruption of Vesuvius, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bay': { const p = M.bayU(M.U(s, 'bay')); return p.nephew > 0.05 ? `भतीजा: मिसेनम से बाहर
पैदल, अपनी माँ के साथ` : `बड़ा प्लिनी: मिसेनम से स्टाबिए
खाड़ी के पार लगभग ${M.CROSS_KM} किमी`; }
      case 'letter': return `पत्र 6.16: ${M.nSec(M.L16)} खंड
${M.total(M.WORDS16)} शब्द`;
      case 'cloud': return `${M.DATE} अगस्त, hora fere septima
एक रोमन घंटा ≈ ${Math.round(M.HOUR_MIN)} मिनट`;
      case 'court': { const p = M.courtU(M.U(s, 'court')); return p.shore > 0.5 ? "तट पर, चादर पर\n“frigidam aquam poposcit”" : `आँगन भर रहा है: ${Math.round(100 * p.fill)}%
“exitus negaretur”`; }
      case 'flight': { const p = M.flightU(M.U(s, 'flight')); return p.dark > 0.5 && p.light < 0.5 ? "रात, “lumine exstincto”\nराख बार-बार झाड़ी गई" : `प्लिनी, ${M.AGE}, और उसकी माँ
“addere gradum cogo”`; }
      case 'grammar': return "कृदंत · अप्रत्यक्ष प्रश्न\nअप्रत्यक्ष आज्ञा · आज्ञार्थ";
    }
    return '';
  },
});
