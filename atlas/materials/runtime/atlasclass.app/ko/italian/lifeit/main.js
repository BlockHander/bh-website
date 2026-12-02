// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'day': { const h = M.hourAt(M.U(s, 'day')); return `${M.clock(h)}
${M.MEALS.it.name}: pranzo ${M.clock(M.MEALS.it.meals[1][1])} · ${M.MEALS.us.name}: 점심 ${M.clock(M.MEALS.us.meals[1][1])}`; }
      case 'infer': return `서술됨: ${M.STORY.infer[0].says}
추론됨: ${M.STORY.infer[0].means}`;
      case 'chart': return `${M.SPORT.rows[0][0]}: ${M.SPORT.rows[0][1]}% → ${M.SPORT.rows.at(-1)[0]}: ${M.SPORT.rows.at(-1)[1]}%
${M.SPORT.n} 젊은이들(가상)`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${M.STEPS.length}단계 중 ${n}단계
${n > M.STEP_INFER ? "3단계: 이유를 추론하기" : "순서대로 나열된 명령"}`; }
      case 'doubt': { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return `${d.t} ${M.CLAUSE.subj} ${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${d.mood === 'subj' ? "의견 또는 의심: congiuntivo" : "확신: 직설법"}`; }
      case 'emotion': { const p = M.emoU(M.U(s, 'emotion')); return p.b > 0.5 ? `${M.EMOTION.one.words.join(' ')}
주어 하나: di + 부정사` : `${M.EMOTION.two.words.join(' ')}
주어 둘: che + congiuntivo`; }
      case 'future': return `미래: ${M.FUT[0]} · 조건법: ${M.COND[0]}
시간선 위의 계획, 그 위의 가설`;
      case 'porpara': return "da Milano · per Firenze · a Napoli\n에서 · 을 지나 · 로";
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.form}`; }
      case 'fix': { const p = M.fixU(M.U(s, 'fix')); return p.repair > 0.5 && p.back < 0.5 ? `${M.FIX.words.join(' ')}\nrepaired` : "실수\n들리고, 그다음 고침"; }
      case 'cite': return `${M.CITES[M.citeU(M.U(s, 'cite')).k][0]}
자료를 쓸 때마다 이름을 밝히기`;
      case 'compare': return `${M.COMPARE.left} · ${M.COMPARE.right}
산물 · 실천 · 관점`;
      case 'qa': { const q = M.qaU(M.U(s, 'qa')); return `${M.QA.qs.length}문제 중 ${q.k + 1}번 · ${M.QA.seconds}초 중 ${Math.round(M.QA.seconds * q.sweep)}초
${M.QA.plays}번 들음`; }
    }
    return '';
  },
});
