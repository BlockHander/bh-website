// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `मंदारिन: ${M.PLACES.filter(p => p.official).length} जगहों में आधिकारिक
${k < 0 ? "स्थान बारी-बारी से चमकते हैं" : `${M.PLACES[k].name}: ${M.PLACES[k].says} (${M.PLACES[k].en})`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "उत्पाद · प्रथा · दृष्टिकोण" : p.c > 0.5 ? "दृष्टिकोण: वे ऐसा क्यों करते हैं" : p.b > 0.5 ? "व्यवहार: वे क्या करते हैं" : "उत्पाद: वे क्या बनाते हैं"; }
      case 'read': return `उद्देश्य: वाक्य ${M.LETTER.main + 1}
ब्योरे: वाक्य ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}`;
      case 'guide': { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "पहले उद्देश्य" : `चरण ${k + 1}: ${M.GUIDE.steps[k][1]}`}`; }
      case 'chart': return `${M.SURVEY.n} परिवार (काल्पनिक)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'tones': { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return `${pinyin(m.py)}: ${m.en}\n${m.tone ? `स्वर ${m.tone}, सुर ${m.chao}` : "तटस्थ स्वर"}`; }
      case 'sandhi': { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return `लिखित ${pinyin(e.py.join(' '))}
बोला ${pinyin(e.said)}`; }
      case 'kin': { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return `${pinyin(t.py)}\n${t.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'order': return "कर्ता · समय · स्थान · किसके साथ · क्रिया";
      case 'circ': { const p = M.circU(M.U(s, 'circ')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.en}
वाक्य आगे चलता है` : "इसके लिए कोई शब्द नहीं\nउसे वर्णित कीजिए"; }
      case 'qa': return `प्रश्न ${M.qaU(M.U(s, 'qa')).k + 1} में से ${M.QA.qs.length}
${M.QA.plays} बार सुना · उत्तर के लिए ${M.QA.seconds} s`;
      case 'sets': return `${M.EXAM.sets} सेट × ${M.EXAM.per} प्रश्न
श्रवण ${M.EXAM.listening.n} · पठन ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
