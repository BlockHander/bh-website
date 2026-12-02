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
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `3 में से ${n} स्रोत एक दावे से बंधे
Row B: 2 में से ${n >= 3 ? 2 : n >= 2 ? 1 : 0} अंक`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `${M.CONTEXT.words[M.CONTEXT.unknown]} = ${M.CONTEXT.gloss}
पड़ोसी शब्दों से पढ़ा` : `${p.cue.filter(v => v > 0.5).length} / ${M.CONTEXT.cues.length} संकेत
अज्ञात शब्द: ${M.CONTEXT.words[M.CONTEXT.unknown]}`; }
      case 'parts': { const w = M.PARTS[M.turn(s, 'parts', M.PARTS.length).k]; return `${w.bits.join(' + ')}\n${w.en}`; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "फ़्रेंच शब्द → अंग्रेज़ी जैसा दिखने वाला शब्द" : `${M.COGNATES[k].fr}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "एक सच्चा सजातीय शब्द" : "एक faux ami"}`; }
      case 'chart': return `“plus de deux clients sur trois” = ${M.SURVEY.rows[M.CHART_KEY][1]}%
${M.SURVEY.rows[M.CHART_KEY][0]} (काल्पनिक सर्वे)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `बारी ${q.k + 1} / ${M.INTERVIEW.length}
${M.INTERVIEW[q.k][0] === 'A' ? "होस्ट पूछता है" : "इंजीनियर जवाब देती है"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "पाँच चरण, क्रम से" : `चरण ${k + 1}: ${M.STEPS[k].verb}
${M.STEPS[k].neg ? "निषेधात्मक: क्रिया के चारों ओर ne … jamais" : "विधिवाचक tu आदेश"}`; }
      case 'commands': { const k = M.turn(s, 'commands', 4).k; return `${M.CMD_ROWS[k]}\n${M.CMDS[k].join(' · ')}`; }
      case 'subj': { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return `${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${t.subj ? 'subjunctive' : 'indicative'}: ${t.why}`; }
      case 'se': { const p = M.seU(M.U(s, 'se')), g = M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "पाँच अनुच्छेद" : `${M.PARAS[k].name}\n${M.PARAS[k].fr}`; }
      case 'cohesion': { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return `${p.c} (${p.en})
यह ${p.does}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `नमूना निबंध: ${M.ESSAY.points} में से ${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)}
राय 1 · स्रोत 2 · तर्क 2 · संगठन 2 · भाषा 3`; }
    }
    return '';
  },
});
