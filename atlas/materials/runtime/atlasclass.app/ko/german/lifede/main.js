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
상점: 평일 ${M.clock(M.DAYS.work.shops[0])}–${M.clock(M.DAYS.work.shops[1])} · 일요일은 휴무`; }
      case 'infer': return `서술됨: ${M.STORY.infer[0].says}
추론됨: ${M.STORY.infer[0].means}`;
      case 'chart': return `${M.BIKE.rows[0][0]}: ${M.BIKE.rows[0][1]}% → ${M.BIKE.rows.at(-1)[0]}: ${M.BIKE.rows.at(-1)[1]}%
그라츠 학교들(가상)`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${M.STEPS.length}단계 중 ${n}단계
${n > M.STEP_INFER ? `${M.STEP_INFER + 1}단계: 이유를 추론하세요` : "순서대로 나열된 격식 있는 명령문"}`; }
      case 'clause': { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return `${M.MAIN} ${j.w} ${(j.end ? [M.CLAUSE[0], M.CLAUSE[2], M.CLAUSE[1]] : M.CLAUSE).join(' ')}.\n${j.kind}`; }
      case 'modal': { const k = M.turn(s, 'modal', 6).k; return `${M.PERSONS[k]}: ${M.MODALS.map(m => m.f[k]).join(' · ')}
조동사 두 번째, 부정사 마지막`; }
      case 'wechsel': { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return `${q.words.join(' ')}\n${q.q} ${q.kase}`; }
      case 'future': return `현재 + 시간 표현: ${M.PLANS[0].de}
werden + 부정사: ${M.PLANS[2].de}`;
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.open} … ${t.close}`; }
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
