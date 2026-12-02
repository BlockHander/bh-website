// Chapter 3: art and creativity, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const T = M.TREND;
startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? `${M.SITES.length} places of art and festivals` : `${M.SITES[k].name}\n${M.SITES[k].where}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? 'product · practice · perspective' : p.c > 0.5 ? 'perspective: memory in the spoken word' : p.b > 0.5 ? 'practice: the griot sings a lineage' : `product: the kora, ${M.KORA.strings} strings`; }
      case 'chart': return `${M.SURVEY.n} young people (hypothetical)\n${M.SURVEY.rows[0][0]} ${M.SURVEY.rows[0][1]}% · ${M.SURVEY.rows[M.CHART_KEY][0]} ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'trend': return `low: ${T.years[M.lowest()]}, ${T.v[M.lowest()]} thousand\nabove ${T.years[0]} again in ${T.years[M.passed()]}`;
      case 'article': { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return `sentence ${k + 1}: ${M.ARTICLE.roles[k][0]}\n${M.ARTICLE.roles[k][1]}`; }
      case 'poem': { const r = M.poemU(M.U(s, 'poem')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return `Hugo, « Demain, dès l’aube… »\n${k < 0 ? 'three stanzas, one walk' : `stanza ${k + 1}: ${M.POEM.stage[k]}`}`; }
      case 'poster': return 'headline · details · call to act\nwritten for Atlas';
      case 'rel': { const p = M.relU(M.U(s, 'rel')); return p.que > 0.5 && p.back < 0.5 ? `${M.REL.joined.join(' ')}\none sentence` : `${M.REL.a}\n${M.REL.b}`; }
      case 'trans': { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return `${t.job}\n${t.fr.join(' · ')}`; }
      case 'comp': { const k = M.turn(s, 'comp', M.COMP.rights.length).k; return `${M.COMP.sentences[k]}\n${M.COMP.en[k]}`; }
      case 'reg': { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return `to ${r.who}: ${r.form}\n${r.fr}`; }
      case 'research': return `${M.RESEARCH.sources.length} sources → ${M.RESEARCH.factors.length} factors\n${M.RESEARCH.topic}`;
      case 'pres': { const f = M.presU(M.U(s, 'pres')); let k = -1; f.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PRES.talk} minutes · ${M.PRES.points} points\n${k < 0 ? 'prepare: ' + M.PRES.prep + ' minutes' : `${M.PRES.parts[k][0]}: ${M.PRES.parts[k][1]}`}`; }
      case 'inton': return M.tonU(M.U(s, 'inton')) > 0.5 ? `${M.TONE.forms[1]}\nrises at the end: a question` : `${M.TONE.forms[0]}\nfalls at the end: a statement`;
    }
    return '';
  },
});
