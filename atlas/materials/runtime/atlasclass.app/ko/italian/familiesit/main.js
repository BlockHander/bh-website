// Chapter 1: families and communities (AP Italian), on the shared book.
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
      case 'map': { const k = M.areaNow(M.U(s, 'map')); return `이탈리아어는 ${M.OFFICIAL.length}개 국가에서 공용어입니다
${k < 0 ? "지역이 차례로 밝아집니다" : `${M.AREAS[k].name}: ${M.AREAS[k].it}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "산물 · 실천 · 관점" : p.c > 0.5 ? "관점: 왜 하는가" : p.b > 0.5 ? "관행: 무엇을 하는가" : "산물: 무엇을 만드는가"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `중심 생각: ${M.ARTICLE.main + 1}번 문장
${p.det > 0.5 && p.back < 0.5 ? `세부 내용: ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}번 문장` : "세부 내용: 그것을 보여 주는 것"}`; }
      case 'chart': return `가족 ${M.SURVEY.n}곳(가상)
${M.SURVEY.rows[M.CHART_KEY][0]}: ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${f.g === 'f' ? 'feminine' : 'masculine'} · ${f.n === 'p' ? 'plural' : 'singular'}`; }
      case 'board': { const k = M.turn(s, 'board', 6).k; return `${M.PERSONS[k]}
essere: ${M.ESSERE[k]} · avere: ${M.AVERE[k]}`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `io에서: ${t.mine}
${t.en}`; }
      case 'piacere': { const p = M.piacereU(M.U(s, 'piacere')), g = M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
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
