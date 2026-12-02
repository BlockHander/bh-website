// Chapter 1: families and communities (AP Italian), on the shared book.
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
      case 'map': { const k = M.areaNow(M.U(s, 'map')); return `इतालवी ${M.OFFICIAL.length} राज्यों में आधिकारिक है
${k < 0 ? "क्षेत्र बारी-बारी से रोशन होते हैं" : `${M.AREAS[k].name}: ${M.AREAS[k].it}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "उत्पाद · प्रथा · दृष्टिकोण" : p.c > 0.5 ? "दृष्टिकोण: वे ऐसा क्यों करते हैं" : p.b > 0.5 ? "व्यवहार: वे क्या करते हैं" : "उत्पाद: वे क्या बनाते हैं"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `मुख्य विचार: वाक्य ${M.ARTICLE.main + 1}
${p.det > 0.5 && p.back < 0.5 ? `विवरण: वाक्य ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}` : "विवरण: जो इसे दिखाता है"}`; }
      case 'chart': return `${M.SURVEY.n} परिवार (काल्पनिक)
${M.SURVEY.rows[M.CHART_KEY][0]}: ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${f.g === 'f' ? 'feminine' : 'masculine'} · ${f.n === 'p' ? 'plural' : 'singular'}`; }
      case 'board': { const k = M.turn(s, 'board', 6).k; return `${M.PERSONS[k]}
essere: ${M.ESSERE[k]} · avere: ${M.AVERE[k]}`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `io से: ${t.mine}
${t.en}`; }
      case 'piacere': { const p = M.piacereU(M.U(s, 'piacere')), g = M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}
वाक्य आगे चलता है` : `“${M.GAP.missing}” के लिए कोई शब्द नहीं
उसका वर्णन करें`; }
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}: ${w.syl[w.at]} पर बल
${w.why}`; }
      case 'qa': return `प्रश्न ${M.qaU(M.U(s, 'qa')).k + 1} में से ${M.QA.qs.length}
${M.QA.plays} बार सुना · उत्तर के लिए ${M.QA.seconds} s`;
      case 'sets': return `${M.EXAM.sets} सेट × ${M.EXAM.per} प्रश्न
श्रवण ${M.EXAM.listening.n} · पठन ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
