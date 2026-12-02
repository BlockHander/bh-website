// Chapter 4 of AP European History: scientific, philosophical and political developments, c. 1648–1815, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),   // every run is 30 s; 24 s is late in each period, all drawn, Mars mid-loop
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.yearOf(c), a = M.ACADEMIES.filter(v => v.y <= y).pop(); return `${Math.round(y)}
${M.ACADEMIES.length} में से ${M.academiesBy(y)} अकादमियाँ स्थापित${a ? `
नवीनतम: ${a.name}, ${a.city} (${a.y})` : ''}`; }
      case 'context': { const y = M.yearOf(c, M.STRIP.from, M.STRIP.to), w = M.workIn(y); return `${Math.round(y)}${w ? `\n${w.y}: ${w.text}` : ''}`; }
      case 'science': return `पृथ्वी का वर्ष ${1 + Math.floor(M.frac((c - M.SKY.t0) / M.RUN) * M.RUN / M.SKY.earth)} / ${M.RUN / M.SKY.earth}
पृथ्वी से देखा गया मंगल: ${M.retrograde(c) ? "पीछे लौटता हुआ (वक्री)" : "तारों के बीच पूर्व की ओर चलता हुआ"}`;
      case 'salon': { const y = M.yearOf(c, M.ENCY_RUN.from, M.ENCY_RUN.to), e = M.encyBy(y); return `Encyclopédie, ${Math.round(y)}
पाठ के ${M.ENCY.textVols} खंडों में से ${e.text} · चित्र-खंडों के ${M.ENCY.plateVols} में से ${e.plates}`; }
      case 'society': { const f = M.farmNow(c), y = M.yearOf(c, M.TOWN.from, M.TOWN.to), e = M.latest(M.ENGLAND, y); return `4 में से वर्ष ${f.k + 1}: ${f.crops.map(k => M.CROPS[k].key).join(' · ')}
${e ? `इंग्लैंड, ${e[0]}: ${e[1]} मिलियन` : ''}`; }
      case 'arts': return `फ़्रांस, हस्ताक्षर कर सकने वाले (${M.LITERACY.periods.join(' → ')})
पुरुष ${M.LITERACY.men.join('% → ')}% · महिलाएँ ${M.LITERACY.women.join('% → ')}%`;
      case 'power': { const y = M.yearOf(c, M.POWER.from, M.POWER.to), r = M.rulersAt(y); return `${Math.round(y)}\n${r.map(m => `${m.name}`).join(' · ')}`; }
      case 'cause': { const { k } = M.causeNow(c); return ["पहले के परिवर्तन → वैज्ञानिक क्रांति", "वैज्ञानिक क्रांति → ज्ञानोदय", "ज्ञानोदय → उसके प्रभाव"][k]; }
      default: return '';
    }
  },
});
