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
      case 'map': { const u = M.U(s, 'map'), k = M.regionNow(u); return `French is official in ${M.COUNTRIES} countries\n${M.wideU(u) > 0.5 ? 'blue: widely spoken, not official' : k < 0 ? 'the regions light in turn' : `${M.REGIONS[k].name}: ${M.REGIONS[k].fr}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? 'product · practice · perspective' : p.c > 0.5 ? 'perspective: why they do it' : p.b > 0.5 ? 'practice: what they do' : 'product: what they make'; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `main idea: sentence ${M.ARTICLE.main + 1}\n${p.det > 0.5 && p.back < 0.5 ? `details: sentences ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}` : 'details: what shows it'}`; }
      case 'chart': return `${M.SURVEY.n} families (hypothetical)\n${M.SURVEY.rows[M.CHART_KEY][0]}: ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${f.g === 'f' ? 'feminine' : 'masculine'} · ${f.n === 'p' ? 'plural' : 'singular'}`; }
      case 'board': { const k = M.turn(s, 'board', 6).k; return `${M.PERSONS[k]}\nêtre: ${M.ETRE[k]} · avoir: ${M.AVOIR[k]}`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `from moi: ${t.fr}\n${t.en}`; }
      case 'opinion': { const p = M.likeU(M.U(s, 'opinion')), g = M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}\nthe sentence goes on` : `no word for “${M.GAP.missing}”\ndescribe it`; }
      case 'sound': { const w = M.SOUNDS[M.turn(s, 'sound', M.SOUNDS.length).k]; return `${w.word}: ${w.rule}\n${w.why}`; }
      case 'qa': return `question ${M.qaU(M.U(s, 'qa')).k + 1} of ${M.QA.qs.length}\nheard ${M.QA.plays} times · ${M.QA.seconds} s to answer`;
      case 'sets': return `${M.EXAM.sets} sets × ${M.EXAM.per} questions\nlistening ${M.EXAM.listening.n} · reading ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
