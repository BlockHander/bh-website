// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `Mandarin: official in ${M.PLACES.filter(p => p.official).length} places\n${k < 0 ? 'the places light in turn' : `${M.PLACES[k].name}: ${M.PLACES[k].says} (${M.PLACES[k].en})`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? 'product · practice · perspective' : p.c > 0.5 ? 'perspective: why they do it' : p.b > 0.5 ? 'practice: what they do' : 'product: what they make'; }
      case 'read': return `purpose: sentence ${M.LETTER.main + 1}\ndetails: sentences ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}`;
      case 'guide': { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.GUIDE.steps.length} steps\n${k < 0 ? 'the purpose first' : `step ${k + 1}: ${M.GUIDE.steps[k][1]}`}`; }
      case 'chart': return `${M.SURVEY.n} families (hypothetical)\n${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'tones': { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return `${pinyin(m.py)}: ${m.en}\n${m.tone ? `tone ${m.tone}, pitch ${m.chao}` : 'neutral tone'}`; }
      case 'sandhi': { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return `written ${pinyin(e.py.join(' '))}\nsaid ${pinyin(e.said)}`; }
      case 'kin': { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return `${pinyin(t.py)}\n${t.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'order': return 'subject · time · place · with whom · verb';
      case 'circ': { const p = M.circU(M.U(s, 'circ')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.en}\nthe sentence goes on` : 'no word for it\ndescribe it'; }
      case 'qa': return `question ${M.qaU(M.U(s, 'qa')).k + 1} of ${M.QA.qs.length}\nheard ${M.QA.plays} times · ${M.QA.seconds} s to answer`;
      case 'sets': return `${M.EXAM.sets} sets × ${M.EXAM.per} questions\nlistening ${M.EXAM.listening.n} · reading ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
