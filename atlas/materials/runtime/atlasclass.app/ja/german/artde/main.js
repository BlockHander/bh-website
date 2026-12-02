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
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? `芸術の場所${M.SITES.length}か所` : `${M.SITES[k].name}\n${M.SITES[k].where}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "産物 · 慣習 · 視点" : p.c > 0.5 ? `見方：芸術と工芸は一体、${M.BAUHAUS.unity}` : p.b > 0.5 ? "実践：工房での学び" : `産物：鋼管の椅子、${M.BAUHAUS.chair}`; }
      case 'chart': return `${M.SURVEY.n}（ウィーンの若者、架空）
${M.SURVEY.rows[0][0]} ${M.SURVEY.rows[0][1]}% · ${M.SURVEY.rows[M.CHART_KEY][0]} ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'trend': return `低：${T.years[M.lowest()]}、${T.v[M.lowest()]}千人
${T.years[M.passed()]}年に再び${T.years[0]}を上回る`;
      case 'article': { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return `${k + 1}文目：${M.ARTICLE.roles[k][0]}
${M.ARTICLE.roles[k][1]}`; }
      case 'poem': { const k = M.turn(s, 'poem', 3).k; return `リルケ、Der Panther · 第${k + 1}連
${M.POEM.roles[k][1]}`; }
      case 'poster': return "見出し · 詳細 · 行動の呼びかけ\nAtlasのために書かれたもの";
      case 'rel': { const p = M.relU(M.U(s, 'rel')); return p.go > 0.5 ? `${M.REL.joined}
動詞は末尾へ` : `${M.REL.a}\n${M.REL.b}`; }
      case 'comp': { const k = M.turn(s, 'comp', M.COMP.rights.length).k; return `${M.COMP.sentences[k]}\n${M.COMP.en[k]}`; }
      case 'reg': { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return `${r.who}へ：${r.form}
${r.de}`; }
      case 'research': return `${M.RESEARCH.sources.length}の資料 → ${M.RESEARCH.factors.length}の要因
${M.RESEARCH.topic}`;
      case 'pres': { const f = M.presU(M.U(s, 'pres')); let k = -1; f.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PRES.talk}分 · ${M.PRES.points}点
${k < 0 ? 'prepare: ' + M.PRES.prep + ' minutes' : `${M.PRES.parts[k][0]}: ${M.PRES.parts[k][1]}`}`; }
      case 'inton': return M.tonU(M.U(s, 'inton')) > 0.5 ? `${M.TONE.forms[1]}
終わりで上がる：疑問文` : `${M.TONE.forms[0]}
終わりで下がる：平叙文`;
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}：アクセントは${w.syl[w.at]}
${w.why}`; }
    }
    return '';
  },
});
