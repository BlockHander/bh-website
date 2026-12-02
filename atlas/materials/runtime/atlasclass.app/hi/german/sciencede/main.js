// Chapter 4: science and technology, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return k < 0 ? "विज्ञान के पाँच स्थान\nजर्मनी, ऑस्ट्रिया, स्विट्ज़रलैंड" : `${M.PLACES[k].name}, ${M.PLACES[k].city}
${M.PLACES[k].year} से`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `bewässern = ${M.CONTEXT.gloss}
पड़ोसी शब्दों से पढ़ा गया` : `${M.CONTEXT.cues.length} में से ${p.cue.filter(v => v > 0.5).length} संकेत
अज्ञात शब्द: bewässern`; }
      case 'compound': { const p = M.compoundU(M.U(s, 'compound')); return p.art > 0.5 ? M.COMPOUNDS.map(c => `${c.art} ${c.word}`).join(' · ') + "\nअंतिम संज्ञा उपपद तय करती है" : "दो संज्ञाएँ, दो उपपद\nवे एक शब्द में बंद हो जाती हैं"; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "जर्मन शब्द → अंग्रेज़ी का मिलता-जुलता शब्द" : `${M.COGNATES[k].de}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "एक सच्चा सजातीय शब्द" : "एक झूठा मित्र"}`; }
      case 'chart': return `“vier von fünf” = ${M.SURVEY.rows[M.CHART_KEY][1]} %
${M.SURVEY.rows[M.CHART_KEY][0]} (काल्पनिक सर्वेक्षण)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `बारी ${q.k + 1} / ${M.INTERVIEW.length}
${M.INTERVIEW[q.k][0] === 'A' ? "होस्ट पूछता है" : "शोधकर्ता उत्तर देता है"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "पाँच चरण, क्रम से" : `चरण ${k + 1}: ${M.STEPS[k].verb}
${M.STEPS[k].neg ? "क्या नहीं करना है" : "एक Sie आदेश"}`; }
      case 'imper': { const k = M.turn(s, 'imper', 3).k; return `${M.IMP_ROWS[k]}\n${M.IMPS[k].join(' · ')}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return p.s > 0.5 ? `${M.SPLIT[0].sentence}
उपसर्ग अंत में` : `${M.SPLIT.map(v => v.infinitive).join(' · ')}
क्रिया का मूल रूप, एक टुकड़े में`; }
      case 'passive': { const p = M.passiveU(M.U(s, 'passive')); return p.s > 0.5 ? "Das Handy wird im Werk recycelt.\nकर्मवाच्य: wird … recycelt" : "Das Werk recycelt das Handy.\nकर्तृवाच्य"; }
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `3 में से ${n} स्रोत एक दावे से बंधे
Row B: 2 में से ${n >= 3 ? 2 : n >= 2 ? 1 : 0} अंक`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "पाँच अनुच्छेद" : `${M.PARAS[k].name}\n${M.PARAS[k].de}`; }
      case 'cohesion': { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return `${t.text}\n${t.c ? `after ${t.c}` : "कोई संयोजक नहीं"}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `नमूना निबंध: ${M.ESSAY.points} में से ${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)}
राय 1 · स्रोत 2 · तर्क 2 · संगठन 2 · भाषा 3`; }
    }
    return '';
  },
});
