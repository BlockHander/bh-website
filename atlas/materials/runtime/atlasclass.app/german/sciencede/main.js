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
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return k < 0 ? 'five places of science\nGermany, Austria, Switzerland' : `${M.PLACES[k].name}, ${M.PLACES[k].city}\nsince ${M.PLACES[k].year}`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `bewässern = ${M.CONTEXT.gloss}\nread from its neighbors` : `${p.cue.filter(v => v > 0.5).length} of ${M.CONTEXT.cues.length} cues\nthe unknown word: bewässern`; }
      case 'compound': { const p = M.compoundU(M.U(s, 'compound')); return p.art > 0.5 ? M.COMPOUNDS.map(c => `${c.art} ${c.word}`).join(' · ') + '\nthe last noun sets the article' : 'two nouns, two articles\nthey close into one word'; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? 'German word → English look-alike' : `${M.COGNATES[k].de}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? 'a true cognate' : 'a false friend'}`; }
      case 'chart': return `“vier von fünf” = ${M.SURVEY.rows[M.CHART_KEY][1]} %\n${M.SURVEY.rows[M.CHART_KEY][0]} (hypothetical survey)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `turn ${q.k + 1} of ${M.INTERVIEW.length}\n${M.INTERVIEW[q.k][0] === 'A' ? 'the host asks' : 'the researcher answers'}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? 'five steps, in order' : `step ${k + 1}: ${M.STEPS[k].verb}\n${M.STEPS[k].neg ? 'what not to do' : 'a Sie command'}`; }
      case 'imper': { const k = M.turn(s, 'imper', 3).k; return `${M.IMP_ROWS[k]}\n${M.IMPS[k].join(' · ')}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return p.s > 0.5 ? `${M.SPLIT[0].sentence}\nthe prefix at the end` : `${M.SPLIT.map(v => v.infinitive).join(' · ')}\nthe infinitive, in one piece`; }
      case 'passive': { const p = M.passiveU(M.U(s, 'passive')); return p.s > 0.5 ? 'Das Handy wird im Werk recycelt.\npassive: wird … recycelt' : 'Das Werk recycelt das Handy.\nactive'; }
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `${n} of 3 sources tied to a claim\nRow B: ${n >= 3 ? 2 : n >= 2 ? 1 : 0} of 2 points`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? 'five paragraphs' : `${M.PARAS[k].name}\n${M.PARAS[k].de}`; }
      case 'cohesion': { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return `${t.text}\n${t.c ? `after ${t.c}` : 'no connector'}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `sample essay: ${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)} of ${M.ESSAY.points}\nposition 1 · sources 2 · argument 2 · organization 2 · language 3`; }
    }
    return '';
  },
});
