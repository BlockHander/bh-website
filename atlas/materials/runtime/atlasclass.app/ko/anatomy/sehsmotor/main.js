// Chapter 13: motor learning, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 13, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ability': { const k = M.SKILLS[M.cycle(s, 'ability', M.SKILLS.length).k]; return `${k.name}
${k.uses.map(i => M.ABILITIES[i].toLowerCase()).join(', ')}을 바탕으로 함`; }
      case 'classify': { const k = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return `${k.name}\n${M.CONTINUA.map((c, i) => k.at[i] < 0.5 ? c.ends[0] : c.ends[1]).join(' · ')}`; }
      case 'ipm': return "입력 → 지각 → 결정 → 출력\n피드백이 입력으로 돌아옴";
      case 'hick': { const n = Math.round(M.hickN(M.U(s, 'hick'))); return `N = ${n}: RT = ${M.HICK.a} + ${M.HICK.b} × ${f(Math.log2(n), 2)} = ${f(M.rt(n), 2)} s
단순 RT ${f(M.rt(1), 2)} s`; }
      case 'memory': return `감각 저장소: 1초 미만 · 단기 기억: ${M.STM_ITEMS} ± 2개, 20–30 s
장기 기억: 사실상 무제한`;
      case 'stages': { const n = M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages')); return `${f(n)}회 세션: ${M.STAGES[M.stageOf(n)].name.toLowerCase()} 단계
수행 수준은 최대의 ${f(100 * M.perfAt(n))}% (예시)`; }
      case 'practice': return `집중 ${M.total(M.MASSED)}분 · 분산 ${M.DIST.blocks} × ${M.DIST.work}분
휴식 ${M.DIST.rest}분 포함 (총 ${M.total(M.DIST)}분)`;
      case 'transfer': { const t = M.TRANSFER[M.cycle(s, 'transfer', 3).k]; return `${t.name} transfer\n${t.is}`; }
      case 'feedback': return `KR: ${f(100 * M.PUTT.short)} cm 짧음
KP: 임팩트 때 페이스가 ${M.PUTT.face}° 열림`;
      case 'curves': { const c = M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k]; return `${c.name}\n${c.is}`; }
      case 'selective': return `관련 단서 ${M.CUES.filter(c => c.on).length}개 통과
무관한 단서 ${M.CUES.filter(c => !c.on).length}개 걸러짐`;
      case 'nideffer': { const n = M.NIDEFFER[M.cycle(s, 'nideffer', 4).k]; return `${n.name}\n${n.ex}`; }
    }
    return '';
  },
});
