// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'day': { const h = M.hourAt(M.U(s, 'day')); return `${M.clock(h)}
${M.MEALS.fr.name}: déjeuner ${M.clock(M.MEALS.fr.meals[1][1])} · ${M.MEALS.us.name}: दोपहर का खाना ${M.clock(M.MEALS.us.meals[1][1])}`; }
      case 'infer': return `कहा गया: ${M.STORY.infer[0].says}
अनुमानित: ${M.STORY.infer[0].means}`;
      case 'chart': return `${M.SPORT.rows[0][0]}: ${M.SPORT.rows[0][1]}% → ${M.SPORT.rows.at(-1)[0]}: ${M.SPORT.rows.at(-1)[1]}%
${M.SPORT.n} युवा (काल्पनिक)`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${M.STEPS.length} में से ${n} चरण
${n > M.STEP_INFER ? "चरण 3: कारण का अनुमान लगाएँ" : "आदेश, क्रम से"}`; }
      case 'doubt': { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return `${d.t} ${M.CLAUSE.subj} ${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${d.mood === 'subj' ? "संदेह या इनकार: subjunctive" : "निश्चय: indicative"}`; }
      case 'emotion': { const p = M.emoU(M.U(s, 'emotion')); return p.b > 0.5 ? `${M.EMOTION.one.words.join(' ')}
एक कर्ता: infinitive` : `${M.EMOTION.two.words.join(' ')}
दो कर्ता: que + subjunctive`; }
      case 'future': return `भविष्य: ${M.FUT[0]} · conditional: ${M.COND[0]}
रेखा पर योजनाएँ, उसके ऊपर एक परिकल्पना`;
      case 'depuis': return "pendant: के दौरान · il y a: पहले · depuis: अब भी चल रहा\nवर्षों में, आज 0 पर";
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.form}`; }
      case 'fix': { const p = M.fixU(M.U(s, 'fix')); return p.repair > 0.5 && p.back < 0.5 ? `${M.FIX.words.join(' ')}\nrepaired` : "एक चूक\nसुनी गई, फिर सुधारी गई"; }
      case 'cite': return `${M.CITES[M.citeU(M.U(s, 'cite')).k][0]}
जैसे ही स्रोत का प्रयोग करें, उसका नाम लें`;
      case 'compare': return `${M.COMPARE.left} · ${M.COMPARE.right}
उत्पाद · प्रथा · दृष्टिकोण`;
      case 'qa': { const q = M.qaU(M.U(s, 'qa')); return `प्रश्न ${M.QA.qs.length} में से ${q.k + 1} · ${M.QA.seconds} में से ${Math.round(M.QA.seconds * q.sweep)} सेकंड
${M.QA.plays} बार सुना गया`; }
    }
    return '';
  },
});
