// Chapter 7: the argument essay (free-response question 3), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mm = m => `${Math.floor(m)}`.padStart(2, '0') + ':' + `${Math.floor(60 * (m % 1))}`.padStart(2, '0');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'building': return M.windStep(M.U(s, 'building'));
      case 'prompt': return `${M.STABLE}\n${M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject}`;
      case 'terms': return "मुख्य शब्द: value · simplifying\nइन्हें परिभाषित करें, तो स्थिति अपने आप निकल आती है";
      case 'roofs': { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return `“${t.text}”
पंक्ति A: ${t.verdict}`; }
      case 'sources': return `प्रमाण के ${M.SOURCES.length} खाने
अभी: ${M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k].name}`;
      case 'footing': return M.footU(M.U(s, 'footing')).crack > 0.5 && M.footU(M.U(s, 'footing')).back < 0.5 ? "सामान्य नींव दरक जाती है\nविशिष्ट नींव टिकी रहती है" : "दोनों नींवों पर एक जैसा भार";
      case 'plan': { const m = M.planMin(M.U(s, 'plan')); return `${M.PLAN_MIN}:00 में से ${mm(m)}
${M.planStep(m)}`; }
      case 'column': return M.colStep(M.U(s, 'column'));
      case 'trim': { const p = M.trimU(M.U(s, 'trim')); return p.wide > 0.2 ? `“${M.QUAL.absolute}”
अपने दावों से बड़ी` : `अपने दावों के अनुरूप सीमित की गई`; }
      case 'bands': { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return `पंक्ति B, 4 में से ${b.pts}: प्रमाण ${b.evidence}
टिप्पणी ${b.commentary}`; }
      case 'context': return "पंक्ति C: परिष्कृत विचार, 0 या 1\nतर्क एक बड़े संदर्भ में";
      case 'essay': return `लगभग ${M.PLAN[1].min} मिनट के लेखन में ${M.PARTS.length} अनुच्छेद
थीसिस पहले अनुच्छेद में और, विस्तार के साथ, आख़िरी में`;
      case 'score': { const n = M.scoreN(M.U(s, 'score')); return `नमूना निबंध: ${M.MAX} में से ${n}
A ${M.SAMPLE.A} · B ${M.SAMPLE.B} · C ${M.SAMPLE.C}`; }
    }
    return '';
  },
});
