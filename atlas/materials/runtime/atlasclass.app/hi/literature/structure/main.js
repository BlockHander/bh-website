// Chapter 3: plot and structure, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['reveal', 'irony'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'curve': { const k = M.curveAt(M.U(s, 'curve')); return k ? `दृश्य ${k} / ${M.OED.length}: ${M.OED[k - 1].name}
${k > M.CLIMAX ? "चरम बिंदु (climax) के बाद: तनाव गिरता है" : "तनाव बढ़ रहा है"}` : "Oedipus the King"; }
      case 'chain': { const p = M.chainP(M.U(s, 'chain')), k = Math.min(Math.round(p), M.NECK.length - 1); return `घटना ${k + 1} / ${M.NECK.length}: ${M.NECK[k].name}
हर घटना पिछली से पैदा हुई`; }
      case 'expo': return `${M.HOUR.paras.length} अनुच्छेद
1 में बोया गया, ${M.HOUR.end + 1} में फलित`;
      case 'conflict': return "बाहरी: पुरुष बनाम औरतें\nभीतरी: क़ानून बनाम सहानुभूति";
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "पृष्ठ पर क्रम: I, II, III\nभाग II एक फ्लैशबैक है" : "कहानी में क्रम: II, I, III\nIII पलक झपकते घटता है";
      case 'pace': return `${n0(M.OWL_WORDS)} में से ${n0(M.OWL[2].words)} शब्द
गिरने के उस एक क्षण के लिए`;
      case 'doors': return "दो दरवाज़े; एक खुलता है\nकहानी हमारे देखने से पहले ख़त्म हो जाती है";
      case 'fold': return "पंक्तियाँ 1–8: निराशा\nपंक्ति 9, “Yet”: पंक्तियाँ 9–14, आनंद";
      case 'contrast': return `प्रतिपक्ष (antithesis): ${M.TWO.length} संतुलित जोड़े
विरोधाभास (paradox): “${M.OXY[M.oxyAt(s).k].join(' ')}”`;
      case 'pattern': return `${M.S130.length} तुलनाएँ जिनमें वह हारती है
फिर “And yet”`;
      case 'lines': { const r = M.linesU(M.U(s, 'lines')); return `पंक्ति ${r.line + 1}: अंत “${M.stopOf(M.FROST[r.line])}”
${M.FROST.length} पंक्तियों में ${M.FROST.filter(M.FULL).length} पूर्ण विराम`; }
      case 'sonnet': return `बंद: ${M.SON73.length} पंक्तियाँ, 4 + 4 + 4 + 2
खुला: ${M.WHIT.length} पंक्तियाँ, कोई तय ढाँचा नहीं`;
    }
    return '';
  },
});
