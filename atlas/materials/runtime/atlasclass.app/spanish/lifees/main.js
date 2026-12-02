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
      case 'day': { const h = M.hourAt(M.U(s, 'day')); return `${M.clock(h)}\n${M.MEALS.es.name}: comida ${M.clock(M.MEALS.es.meals[1][1])} · ${M.MEALS.us.name}: lunch ${M.clock(M.MEALS.us.meals[1][1])}`; }
      case 'infer': return `stated: ${M.STORY.infer[0].says}\ninferred: ${M.STORY.infer[0].means}`;
      case 'chart': return `${M.SPORT.rows[0][0]}: ${M.SPORT.rows[0][1]}% → ${M.SPORT.rows.at(-1)[0]}: ${M.SPORT.rows.at(-1)[1]}%\n${M.SPORT.n} young people (hypothetical)`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${n} of ${M.STEPS.length} steps\n${n > M.STEP_INFER ? 'step 3: infer the reason' : 'commands, in order'}`; }
      case 'doubt': { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return `${d.t} ${M.CLAUSE.subj} ${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${d.mood === 'subj' ? 'doubt or denial: subjunctive' : 'certainty: indicative'}`; }
      case 'emotion': { const p = M.emoU(M.U(s, 'emotion')); return p.b > 0.5 ? `${M.EMOTION.one.words.join(' ')}\none subject: infinitive` : `${M.EMOTION.two.words.join(' ')}\ntwo subjects: que + subjunctive`; }
      case 'future': return `future: ${M.FUT[0]} · conditional: ${M.COND[0]}\nplans on the line, a hypothesis above it`;
      case 'porpara': return 'por: the path · para: the goal\nPaseamos por el centro · Salgo para Lima';
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.form}`; }
      case 'fix': { const p = M.fixU(M.U(s, 'fix')); return p.repair > 0.5 && p.back < 0.5 ? `${M.FIX.words.join(' ')}\nrepaired` : 'a slip\nheard, then repaired'; }
      case 'cite': return `${M.CITES[M.citeU(M.U(s, 'cite')).k][0]}\nname each source as you use it`;
      case 'compare': return `${M.COMPARE.left} · ${M.COMPARE.right}\nproduct · practice · perspective`;
      case 'qa': { const q = M.qaU(M.U(s, 'qa')); return `question ${q.k + 1} of ${M.QA.qs.length} · ${Math.round(M.QA.seconds * q.sweep)} of ${M.QA.seconds} s\nheard ${M.QA.plays} times`; }
    }
    return '';
  },
});
