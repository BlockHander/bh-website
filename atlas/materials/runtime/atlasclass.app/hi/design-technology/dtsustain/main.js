// Chapter 4 of Design Technology: sustainability, the circular economy and evaluation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'life': return `${M.STAGES[M.cycle(s, 'life', 5).k]}
5 में से चरण ${M.cycle(s, 'life', 5).k + 1}`;
      case 'obsolete': return `वर्ष ${f(M.OBS.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)}
${M.OBS.years} वर्षों में ${M.OBS.cShort} बनाम ${M.OBS.cLong} kg CO₂e`;
      case 'repair': return `मरम्मत-योग्यता A ${f(M.RIX.A, 1)}, B ${f(M.RIX.B, 1)}
10 में से`;
      case 'pillars': return "पर्यावरणीय, सामाजिक, आर्थिक\nधारणीय वहाँ जहाँ तीनों मिलते हैं";
      case 'energy': return `भरी हुई ${r0(M.KET.Qfull / 1000)} kJ, एक मग ${r0(M.KET.Qcup / 1000)} kJ
Q = mcΔT`;
      case 'flow': return `${M.FLOW.n} उत्पादों के लिए नई सामग्री
रैखिक ${M.FLOW.n}, चक्रीय ${f(M.FLOW.virgin, 2)}`;
      case 'butterfly': return "तकनीकी चक्र, जैविक चक्र\nभीतरी चक्र अधिक मूल्य बचाते हैं";
      case 'disasm': return `बैटरी बाहर: A ${M.DIS.tA} s, B ${M.DIS.tB} s
पेच, स्नैप-फ़िट, एक कनेक्टर`;
      case 'analysis': return `कुल X ${f(M.OVERALL.X, 2)}, Y ${f(M.OVERALL.Y, 2)}
पैनल के माध्य अंक, 1–5`;
      case 'stages': return `PET बोतल: ${f(M.LCA.petEach, 2)} MJ
गर्भ से कब्र तक`;
      case 'compare': return `${f(M.LCA.even, 1)} उपयोगों पर सम-विच्छेद
ऊर्जा, MJ`;
      case 'eco': return `${f(M.ECO.even, 1)} उपयोगों पर सम-विच्छेद
इको-इंडिकेटर, mPt`;
    }
    return '';
  },
});
