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
      case 'map': { const k = M.stepNow(M.U(s, 'map')); return `German is official in ${M.COUNTRIES} countries and South Tyrol\n${k < 0 ? 'the places light in turn' : `${M.placeOf(k).name}: ${M.placeOf(k).de}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? 'product · practice · perspective' : p.c > 0.5 ? 'perspective: why they do it' : p.b > 0.5 ? 'practice: what they do' : 'product: what they make'; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `main idea: sentence ${M.ARTICLE.main + 1}\n${p.det > 0.5 && p.back < 0.5 ? `details: sentences ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}` : 'details: what shows it'}`; }
      case 'chart': return `${M.SURVEY.n} families (hypothetical)\n${M.SURVEY.rows[M.CHART_KEY][0]}: ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${M.GENDER[f.g]}`; }
      case 'cases': { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}: ${M.CASE_EN[r.c]}\n${r.role}`; }
      case 'v2': { const k = M.turn(s, 'v2', M.V2.orders.length).k; return `${M.V2.orders[k].map(i => M.V2.words[i]).join(' ')}\nfirst: ${M.V2.first[k]} · verb in slot 2`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `from ich: ${t.de}\n${t.en}`; }
      case 'gefallen': { const p = M.gefallenU(M.U(s, 'gefallen')), g = M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}\nthe sentence goes on` : `no word for “${M.GAP.missing}”\ndescribe it`; }
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}: stress on ${w.syl[w.at]}\n${w.why}`; }
      case 'qa': return `question ${M.qaU(M.U(s, 'qa')).k + 1} of ${M.QA.qs.length}\nheard ${M.QA.plays} times · ${M.QA.seconds} s to answer`;
      case 'sets': return `${M.EXAM.sets} sets × ${M.EXAM.per} questions\nlistening ${M.EXAM.listening.n} · reading ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
