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
      case 'map': { const k = M.stepNow(M.U(s, 'map')); return `독일어는 ${M.COUNTRIES}개국과 남티롤에서 공용어
${k < 0 ? "장소가 차례로 밝아진다" : `${M.placeOf(k).name}: ${M.placeOf(k).de}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "산물 · 실천 · 관점" : p.c > 0.5 ? "관점: 왜 하는가" : p.b > 0.5 ? "관행: 무엇을 하는가" : "산물: 무엇을 만드는가"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `중심 생각: ${M.ARTICLE.main + 1}번 문장
${p.det > 0.5 && p.back < 0.5 ? `세부 내용: ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}번 문장` : "세부 내용: 그것을 보여 주는 것"}`; }
      case 'chart': return `가족 ${M.SURVEY.n}곳(가상)
${M.SURVEY.rows[M.CHART_KEY][0]}: ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${M.GENDER[f.g]}`; }
      case 'cases': { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}: ${M.CASE_EN[r.c]}\n${r.role}`; }
      case 'v2': { const k = M.turn(s, 'v2', M.V2.orders.length).k; return `${M.V2.orders[k].map(i => M.V2.words[i]).join(' ')}
맨 앞: ${M.V2.first[k]} · 동사는 2번 자리`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `ich에서: ${t.de}
${t.en}`; }
      case 'gefallen': { const p = M.gefallenU(M.U(s, 'gefallen')), g = M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}
문장이 이어짐` : `“${M.GAP.missing}”에 해당하는 말이 없음
설명하기`; }
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}: ${w.syl[w.at]}에 강세
${w.why}`; }
      case 'qa': return `${M.QA.qs.length}문제 중 ${M.qaU(M.U(s, 'qa')).k + 1}번
${M.QA.plays}번 듣고 · 답하는 시간 ${M.QA.seconds}초`;
      case 'sets': return `${M.EXAM.sets}묶음 × ${M.EXAM.per}문제
듣기 ${M.EXAM.listening.n} · 읽기 ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
