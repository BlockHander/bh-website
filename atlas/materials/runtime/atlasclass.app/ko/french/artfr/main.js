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
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? `예술과 축제의 장소 ${M.SITES.length}곳` : `${M.SITES[k].name}\n${M.SITES[k].where}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "산물 · 실천 · 관점" : p.c > 0.5 ? "관점: 말 속의 기억" : p.b > 0.5 ? "관행: 그리오가 계보를 노래함" : `산물: 코라, 현 ${M.KORA.strings}개`; }
      case 'chart': return `청년 ${M.SURVEY.n}명(가상)
${M.SURVEY.rows[0][0]} ${M.SURVEY.rows[0][1]}% · ${M.SURVEY.rows[M.CHART_KEY][0]} ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'trend': return `가장 낮음: ${T.years[M.lowest()]}, ${T.v[M.lowest()]}천 명
${T.years[M.passed()]}년에 다시 ${T.years[0]} 위로`;
      case 'article': { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return `문장 ${k + 1}: ${M.ARTICLE.roles[k][0]}
${M.ARTICLE.roles[k][1]}`; }
      case 'poem': { const r = M.poemU(M.U(s, 'poem')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return `Hugo, « Demain, dès l’aube… »
${k < 0 ? "세 연, 한 번의 걸음" : `연 ${k + 1}: ${M.POEM.stage[k]}`}`; }
      case 'poster': return "표제 · 세부 사항 · 행동 촉구\nAtlas를 위해 씀";
      case 'rel': { const p = M.relU(M.U(s, 'rel')); return p.que > 0.5 && p.back < 0.5 ? `${M.REL.joined.join(' ')}
한 문장` : `${M.REL.a}\n${M.REL.b}`; }
      case 'trans': { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return `${t.job}\n${t.fr.join(' · ')}`; }
      case 'comp': { const k = M.turn(s, 'comp', M.COMP.rights.length).k; return `${M.COMP.sentences[k]}\n${M.COMP.en[k]}`; }
      case 'reg': { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return `${r.who}에게: ${r.form}
${r.fr}`; }
      case 'research': return `출처 ${M.RESEARCH.sources.length}개 → 요인 ${M.RESEARCH.factors.length}개
${M.RESEARCH.topic}`;
      case 'pres': { const f = M.presU(M.U(s, 'pres')); let k = -1; f.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PRES.talk}분 · ${M.PRES.points}점
${k < 0 ? 'prepare: ' + M.PRES.prep + ' minutes' : `${M.PRES.parts[k][0]}: ${M.PRES.parts[k][1]}`}`; }
      case 'inton': return M.tonU(M.U(s, 'inton')) > 0.5 ? `${M.TONE.forms[1]}
끝이 올라감: 의문문` : `${M.TONE.forms[0]}
끝이 내려감: 평서문`;
    }
    return '';
  },
});
