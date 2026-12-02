// Chapter 1: families and communities, on the shared book.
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
      case 'map': { const k = M.regionNow(M.U(s, 'map')); return `Spanish is official in ${M.COUNTRIES} countries and Puerto Rico\n${k < 0 ? 'the regions light in turn' : `${M.REGIONS[k].name}: ${M.REGIONS[k].es}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? 'product · practice · perspective' : p.c > 0.5 ? 'perspective: why they do it' : p.b > 0.5 ? 'practice: what they do' : 'product: what they make'; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `main idea: sentence ${M.ARTICLE.main + 1}\n${p.det > 0.5 && p.back < 0.5 ? `details: sentences ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}` : 'details: what shows it'}`; }
      case 'chart': return `${M.SURVEY.n} families (hypothetical)\n${M.SURVEY.rows[M.CHART_KEY][0]}: ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${f.g === 'f' ? 'feminine' : 'masculine'} · ${f.n === 'p' ? 'plural' : 'singular'}`; }
      case 'board': { const k = M.turn(s, 'board', 6).k; return `${M.PERSONS[k]}\nser: ${M.SER[k]} · estar: ${M.ESTAR[k]}`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `from yo: ${t.es}\n${t.en}`; }
      case 'gustar': { const p = M.gustarU(M.U(s, 'gustar')), g = M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}\nthe sentence goes on` : `no word for “${M.GAP.missing}”\ndescribe it`; }
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}: stress on ${w.syl[w.at]}\n${w.why}`; }
      case 'qa': return `question ${M.qaU(M.U(s, 'qa')).k + 1} of ${M.QA.qs.length}\nheard ${M.QA.plays} times · ${M.QA.seconds} s to answer`;
      case 'sets': return `${M.EXAM.sets} sets × ${M.EXAM.per} questions\nlistening ${M.EXAM.listening.n} · reading ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
