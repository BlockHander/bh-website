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
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return k < 0 ? "lima tempat sains\nJerman, Austria, Switzerland" : `${M.PLACES[k].name}, ${M.PLACES[k].city}
sejak ${M.PLACES[k].year}`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `bewässern = ${M.CONTEXT.gloss}
dibaca daripada jirannya` : `${p.cue.filter(v => v > 0.5).length} daripada ${M.CONTEXT.cues.length} petunjuk
perkataan tidak dikenali: bewässern`; }
      case 'compound': { const p = M.compoundU(M.U(s, 'compound')); return p.art > 0.5 ? M.COMPOUNDS.map(c => `${c.art} ${c.word}`).join(' · ') + "\nkata nama terakhir menetapkan artikel" : "dua kata nama, dua artikel\nia menutup menjadi satu perkataan"; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "perkataan Jerman → perkataan Inggeris yang serupa" : `${M.COGNATES[k].de}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "kognat sebenar" : "kawan palsu"}`; }
      case 'chart': return `“vier von fünf” = ${M.SURVEY.rows[M.CHART_KEY][1]} %
${M.SURVEY.rows[M.CHART_KEY][0]} (tinjauan rekaan)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `giliran ${q.k + 1} daripada ${M.INTERVIEW.length}
${M.INTERVIEW[q.k][0] === 'A' ? "hos bertanya" : "penyelidik menjawab"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "lima langkah, mengikut urutan" : `langkah ${k + 1}: ${M.STEPS[k].verb}
${M.STEPS[k].neg ? "apa yang tidak perlu dilakukan" : "perintah Sie"}`; }
      case 'imper': { const k = M.turn(s, 'imper', 3).k; return `${M.IMP_ROWS[k]}\n${M.IMPS[k].join(' · ')}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return p.s > 0.5 ? `${M.SPLIT[0].sentence}
awalan di hujung` : `${M.SPLIT.map(v => v.infinitive).join(' · ')}
infinitif, dalam satu bahagian`; }
      case 'passive': { const p = M.passiveU(M.U(s, 'passive')); return p.s > 0.5 ? "Das Handy wird im Werk recycelt.\npasif: wird … recycelt" : "Das Werk recycelt das Handy.\naktif"; }
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `${n} daripada 3 sumber diikat kepada tuntutan
Baris B: ${n >= 3 ? 2 : n >= 2 ? 1 : 0} daripada 2 mata`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "lima perenggan" : `${M.PARAS[k].name}\n${M.PARAS[k].de}`; }
      case 'cohesion': { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return `${t.text}\n${t.c ? `after ${t.c}` : "tiada penghubung"}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `esei contoh: ${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)} daripada ${M.ESSAY.points}
pendirian 1 · sumber 2 · hujah 2 · organisasi 2 · bahasa 3`; }
    }
    return '';
  },
});
