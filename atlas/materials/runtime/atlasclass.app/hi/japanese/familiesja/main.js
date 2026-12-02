// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.regionNow(M.U(s, 'map')); return `जापान: लगभग ${M.PEOPLE} million लोग
${k < 0 ? "क्षेत्र बारी-बारी से रोशन होते हैं" : `${M.REGIONS[k].name}: ${M.REGIONS[k].ja}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "उत्पाद · प्रथा · दृष्टिकोण" : p.c > 0.5 ? "दृष्टिकोण: वे ऐसा क्यों करते हैं" : p.b > 0.5 ? "व्यवहार: वे क्या करते हैं" : "उत्पाद: वे क्या बनाते हैं"; }
      case 'scripts': { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return `${M.SCRIPTS[k].name}: ${M.SCRIPTS[k].ja}\n${M.SCRIPT.filter(w => w.s === M.SCRIPTS[k].key).map(w => w.w).join(' · ')}`; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `उद्देश्य: वाक्य ${M.LETTER.main + 1}
${p.det > 0.5 && p.back < 0.5 ? `विवरण: वाक्य ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}` : "विवरण: यह आपको क्या बताता है"}`; }
      case 'gomi': { const d = Math.min(Math.floor(7 * M.smooth(0.02, 0.88, M.U(s, 'gomi'))), 6), g = M.GOMI.find(x => x.day === d); return `${M.DAYS_EN[d]} (${M.DAYS[d]})\n${g ? `${g.en}: ${M.BY}:00 तक बाहर` : "कोई संग्रह नहीं"}`; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')} विद्यार्थी (काल्पनिक)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'order': { const k = M.turn(s, 'order', M.ORDERS.length).k; return `${M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')}
क्रिया अंत में ही रहती है`; }
      case 'waga': { const w = M.WAGA[M.wagaU(M.U(s, 'waga')).k]; return `${w.q} → ${w.a.join('')}\n${w.en}`; }
      case 'family': return M.familyU(M.U(s, 'family')).soto > 0.5 ? "किसी और का परिवार (soto)\nお母さん, お父さん …" : "मेरा परिवार (uchi)\n母, 父 …";
      case 'suki': { const p = M.sukiU(M.U(s, 'suki')), g = M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join('')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join('')}
वाक्य आगे चलता है` : `“${M.GAP.missing}” के लिए कोई शब्द नहीं
उसका वर्णन करें`; }
      case 'mora': { const m = M.MORA[M.turn(s, 'mora', M.MORA.length).k]; return `${m.a.join('')} ${m.a.length} धड़कनें · ${m.b.join('')} ${m.b.length}
${m.why}`; }
      case 'qa': return `प्रश्न ${M.qaU(M.U(s, 'qa')).k + 1} में से ${M.QA.qs.length}
${M.QA.plays} बार सुना · उत्तर के लिए ${M.QA.seconds} s`;
      case 'sets': return `${M.EXAM.sets} सेट × ${M.EXAM.per} प्रश्न
श्रवण ${M.EXAM.listening.n} · पठन ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
