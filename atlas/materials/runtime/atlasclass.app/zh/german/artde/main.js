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
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? `${M.SITES.length} 处艺术地点` : `${M.SITES[k].name}\n${M.SITES[k].where}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "产品 · 实践 · 观念" : p.c > 0.5 ? `观点:艺术与手工艺合一,${M.BAUHAUS.unity}` : p.b > 0.5 ? "实践:在工坊中学习" : `产品:一把钢管椅,${M.BAUHAUS.chair}`; }
      case 'chart': return `${M.SURVEY.n} 位维也纳青少年(虚构)
${M.SURVEY.rows[0][0]} ${M.SURVEY.rows[0][1]}% · ${M.SURVEY.rows[M.CHART_KEY][0]} ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'trend': return `最低:${T.years[M.lowest()]} 年,${T.v[M.lowest()]} 千人
${T.years[M.passed()]} 年再次超过 ${T.years[0]}`;
      case 'article': { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return `第 ${k + 1} 句:${M.ARTICLE.roles[k][0]}
${M.ARTICLE.roles[k][1]}`; }
      case 'poem': { const k = M.turn(s, 'poem', 3).k; return `里尔克,Der Panther · 第 ${k + 1} 节
${M.POEM.roles[k][1]}`; }
      case 'poster': return "标题 · 细节 · 行动号召\n为 Atlas 撰写";
      case 'rel': { const p = M.relU(M.U(s, 'rel')); return p.go > 0.5 ? `${M.REL.joined}
动词放到末尾` : `${M.REL.a}\n${M.REL.b}`; }
      case 'comp': { const k = M.turn(s, 'comp', M.COMP.rights.length).k; return `${M.COMP.sentences[k]}\n${M.COMP.en[k]}`; }
      case 'reg': { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return `去 ${r.who}:${r.form}
${r.de}`; }
      case 'research': return `${M.RESEARCH.sources.length} 份资料 → ${M.RESEARCH.factors.length} 个因素
${M.RESEARCH.topic}`;
      case 'pres': { const f = M.presU(M.U(s, 'pres')); let k = -1; f.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PRES.talk} 分钟 · ${M.PRES.points} 分
${k < 0 ? 'prepare: ' + M.PRES.prep + ' minutes' : `${M.PRES.parts[k][0]}: ${M.PRES.parts[k][1]}`}`; }
      case 'inton': return M.tonU(M.U(s, 'inton')) > 0.5 ? `${M.TONE.forms[1]}
句末上升:疑问句` : `${M.TONE.forms[0]}
句末下降:陈述句`;
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}:重音在${w.syl[w.at]}
${w.why}`; }
    }
    return '';
  },
});
