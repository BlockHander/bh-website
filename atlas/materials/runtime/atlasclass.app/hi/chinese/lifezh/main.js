// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

const lit = r => { let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'years': { const k = lit(M.yearsU(M.U(s, 'years'))); return `${M.YEARS.from}–${M.YEARS.to}\n${k < 0 ? "चिह्न बारी-बारी से ऊपर उठते हैं" : M.EVENTS[k].en}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "उत्पाद · प्रथा · दृष्टिकोण" : p.c > 0.5 ? "दृष्टिकोण: वे ऐसा क्यों करते हैं" : p.b > 0.5 ? "व्यवहार: वे क्या करते हैं" : "उत्पाद: वे क्या बनाते हैं"; }
      case 'story': return `सुराग: वाक्य ${M.STORY.clue.map(i => i + 1).join(', ')}
निहित: वाक्य ${M.STORY.infer + 1}`;
      case 'mail': return `उत्तर: वाक्य ${M.MAIL.turn + 1}
${M.MAIL.soft.map(i => i + 1).join(' and ')} से नरम किया गया`;
      case 'chart': return `${M.SURVEY.n} विद्यार्थी (काल्पनिक)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'guide': { const k = lit(M.guideU(M.U(s, 'guide'))); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "पहले व्यंजन" : `चरण ${k + 1}: ${M.GUIDE.steps[k][1]}`}`; }
      case 'dance': return "चौक-नृत्य\nस्वास्थ्य और साथ · शोर";
      case 'aspect': { const a = M.ASPECT.find(x => x.key === page.lit) ?? M.ASPECT[0]; return `${a.p} ${pinyin(a.py)}\n${a.name}`; }
      case 'compare': { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return `${c.form}\n${c.en}`; }
      case 'de': { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return `${pinyin(d.py)}\n${d.en}`; }
      case 'qa': return `प्रश्न ${M.qaU(M.U(s, 'qa')).k + 1} में से ${M.QA.qs.length}
${M.QA.plays} बार सुना · उत्तर के लिए ${M.QA.seconds} s`;
      case 'speak': return `तैयारी ${M.SPEAK.prep} मिनट · प्रस्तुति ${M.SPEAK.talk} मिनट
फिर 4 उत्तर × ${M.SPEAK.answer * 60} s`;
    }
    return '';
  },
});
