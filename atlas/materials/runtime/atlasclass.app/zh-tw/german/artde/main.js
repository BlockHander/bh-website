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
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? `${M.SITES.length} 個藝術地點` : `${M.SITES[k].name}\n${M.SITES[k].where}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "產物 · 做法 · 觀點" : p.c > 0.5 ? `觀點：藝術與工藝合為一體，${M.BAUHAUS.unity}` : p.b > 0.5 ? "實踐：在工坊中學習" : `產物：一把鋼管椅，${M.BAUHAUS.chair}`; }
      case 'chart': return `${M.SURVEY.n} 維也納年輕人（虛構）
${M.SURVEY.rows[0][0]} ${M.SURVEY.rows[0][1]}% · ${M.SURVEY.rows[M.CHART_KEY][0]} ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'trend': return `低點：${T.years[M.lowest()]}，${T.v[M.lowest()]} 千人
${T.years[M.passed()]} 年再度高於 ${T.years[0]}`;
      case 'article': { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return `第 ${k + 1} 句：${M.ARTICLE.roles[k][0]}
${M.ARTICLE.roles[k][1]}`; }
      case 'poem': { const k = M.turn(s, 'poem', 3).k; return `里爾克，Der Panther · 第 ${k + 1} 節
${M.POEM.roles[k][1]}`; }
      case 'poster': return "標題 · 細節 · 號召行動\n為 Atlas 撰寫";
      case 'rel': { const p = M.relU(M.U(s, 'rel')); return p.go > 0.5 ? `${M.REL.joined}
動詞放到句尾` : `${M.REL.a}\n${M.REL.b}`; }
      case 'comp': { const k = M.turn(s, 'comp', M.COMP.rights.length).k; return `${M.COMP.sentences[k]}\n${M.COMP.en[k]}`; }
      case 'reg': { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return `${r.who}：${r.form}
${r.de}`; }
      case 'research': return `${M.RESEARCH.sources.length} 個資料來源 → ${M.RESEARCH.factors.length} 項因素
${M.RESEARCH.topic}`;
      case 'pres': { const f = M.presU(M.U(s, 'pres')); let k = -1; f.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PRES.talk} 分鐘 · ${M.PRES.points} 分
${k < 0 ? 'prepare: ' + M.PRES.prep + ' minutes' : `${M.PRES.parts[k][0]}: ${M.PRES.parts[k][1]}`}`; }
      case 'inton': return M.tonU(M.U(s, 'inton')) > 0.5 ? `${M.TONE.forms[1]}
句尾上升：疑問句` : `${M.TONE.forms[0]}
句尾下降：陳述句`;
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}：重音在 ${w.syl[w.at]}
${w.why}`; }
    }
    return '';
  },
});
