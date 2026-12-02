// Chapter 3: development and learning, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f0 = x => `${Math.floor(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stairs': { const a = M.stairAge(M.U(s, 'stairs')); return `나이 ${f0(a)}
단계: ${M.PIAGET[M.piagetAt(a)].name.toLowerCase()}`; }
      case 'methods': { const p = M.methU(M.U(s, 'methods')); return p.long > 0.02 ? `종단: ${M.METH.born}년 출생
${M.METH.tests.join(', ')}에 검사` : `횡단: ${M.METH.year}에 검사
나이 ${M.METH.ages.join(', ')}`; }
      case 'prenatal': { const w = M.preWeek(M.U(s, 'prenatal')), p = M.PRENATAL[M.preStage(w)]; return `${f0(w)}주: ${p.name.toLowerCase()}
${p.text}`; }
      case 'motor': { const m = M.motorMonth(M.U(s, 'motor')); return `${m.toFixed(1)}개월
열린 창: ${M.MOTOR.length}개 중 ${M.MOTOR.filter(x => x.from <= m).length}개`; }
      case 'brain': return `나이 ${f0(M.brainAge(M.U(s, 'brain')))}
도식적 표현, 실측값 아님`;
      case 'gender': return "생물학 · 사회 학습 · 성 도식\n→ 성 정체성";
      case 'piaget': { const k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, M.U(s, 'piaget')))), p = M.PIAGET[k]; return `${p.name}, ${p.to ? `${p.from}–${p.to}` : `${p.from}+`}세
${p.text}`; }
      case 'conserve': { const p = M.consU(M.U(s, 'conserve')); return p.pour < 0.02 ? "물이 같은 양인 두 컵" : p.pour < 0.98 ? 'pouring' : `같은 물, 높이는 ${M.CONS_RATIO}배`; }
      case 'zpd': return "혼자서 · 도움을 받아(ZPD) · 아직 못함\n기술이 늘수록 비계는 내려간다";
      case 'fluid': return `나이 ${f0(M.fluidAge(M.U(s, 'fluid')))}
도식적 표현, 실측값 아님`;
      case 'language': { const m = M.langMonth(M.U(s, 'language')), k = M.langAt(m); return `${f0(m)} months\n${k < 0 ? "쿠잉, 울음" : M.LANG[k].name.toLowerCase()}`; }
      case 'eco': return "부모의 직업(외체계)\n→ 가족(미시체계) → 아이";
      case 'attach': { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return t > 0.5 ? "철사 어미에게서 먹기" : p.fright > 0.3 ? "겁먹음: 헝겊 어미에게 매달림" : "헝겊 어미와 함께"; }
      case 'erikson': { const e = M.ERIKSON[M.eriksonAt(s).k]; return `${e.name}\n${e.age}`; }
      case 'pavlov': return M.trialText(M.TRIALS[M.pavAt(s).k]);
      case 'acq': return `${M.acqPhase(M.acqT(M.U(s, 'acq')))}\nillustrative`;
      case 'quad': return "자극을 더한다(+) 또는 없앤다(−)\n행동 증가: 강화 · 감소: 처벌";
      case 'sched': { const t = M.schedT(M.U(s, 'sched')); return `${f0(t)}초 · ${Object.entries(M.SCH).map(([k, c]) => `${k} ${f0(c.y(t))}`).join(' · ')}
누적 반응 수(예시)`; }
      case 'bandura': return M.banU(M.U(s, 'bandura')).walk > 0.5 ? "아이가 모델을 모방한다" : "아이가 모델을 지켜본다";
      case 'latent': { const d = M.latDay(M.U(s, 'latent')); return `${f0(d)}일째 · 오류: 매일 ${M.latRewarded(d).toFixed(1)}, 전혀 없음 ${M.latNever(d).toFixed(1)}
${M.LAT.rewardDay}일째부터 ${M.latDelayed(d).toFixed(1)} (예시)`; }
    }
    return '';
  },
});
