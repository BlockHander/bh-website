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
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? `${M.SITES.length} lugares de arte` : `${M.SITES[k].name}\n${M.SITES[k].where}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "produto · prática · perspectiva" : p.c > 0.5 ? `perspectiva: arte e artesanato como um só, ${M.BAUHAUS.unity}` : p.b > 0.5 ? "prática: aprender na oficina" : `produto: uma cadeira de aço tubular, ${M.BAUHAUS.chair}`; }
      case 'chart': return `${M.SURVEY.n} jovens vienenses (hipotético)
${M.SURVEY.rows[0][0]} ${M.SURVEY.rows[0][1]}% · ${M.SURVEY.rows[M.CHART_KEY][0]} ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'trend': return `mínimo: ${T.years[M.lowest()]}, ${T.v[M.lowest()]} mil
acima de ${T.years[0]} de novo em ${T.years[M.passed()]}`;
      case 'article': { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return `frase ${k + 1}: ${M.ARTICLE.roles[k][0]}
${M.ARTICLE.roles[k][1]}`; }
      case 'poem': { const k = M.turn(s, 'poem', 3).k; return `Rilke, Der Panther · estrofe ${k + 1}
${M.POEM.roles[k][1]}`; }
      case 'poster': return "título · detalhes · chamado à ação\nescrito para o Atlas";
      case 'rel': { const p = M.relU(M.U(s, 'rel')); return p.go > 0.5 ? `${M.REL.joined}
o verbo vai para o fim` : `${M.REL.a}\n${M.REL.b}`; }
      case 'comp': { const k = M.turn(s, 'comp', M.COMP.rights.length).k; return `${M.COMP.sentences[k]}\n${M.COMP.en[k]}`; }
      case 'reg': { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return `para ${r.who}: ${r.form}
${r.de}`; }
      case 'research': return `${M.RESEARCH.sources.length} fontes → ${M.RESEARCH.factors.length} fatores
${M.RESEARCH.topic}`;
      case 'pres': { const f = M.presU(M.U(s, 'pres')); let k = -1; f.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PRES.talk} minutos · ${M.PRES.points} pontos
${k < 0 ? 'prepare: ' + M.PRES.prep + ' minutes' : `${M.PRES.parts[k][0]}: ${M.PRES.parts[k][1]}`}`; }
      case 'inton': return M.tonU(M.U(s, 'inton')) > 0.5 ? `${M.TONE.forms[1]}
sobe no fim: uma pergunta` : `${M.TONE.forms[0]}
cai no fim: uma afirmação`;
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}: acento em ${w.syl[w.at]}
${w.why}`; }
    }
    return '';
  },
});
