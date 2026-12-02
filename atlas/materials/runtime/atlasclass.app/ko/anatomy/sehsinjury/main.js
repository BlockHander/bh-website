// Chapter 12: injury, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 12, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'risk': { const r = M.RISKS[M.cycle(s, 'risk', M.RISKS.length).k]; return `${r.name}: ${r.kind}\n${r.why}`; }
      case 'overuse': { const d = Math.floor(M.DAYS * M.smooth(0.45, 0.9, M.U(s, 'overuse'))); return `급성: 한 번의 부하가 한계의 ${M.SPIKE}배
과사용: ${d}일째, 부하 ${M.REP.load}에 대해 한계는 ${f(M.capAfter(d), 2)}`; }
      case 'soft': { const g = M.GRADES[M.cycle(s, 'soft', 3).k]; return `grade ${g.g}\n${g.is}`; }
      case 'bone': { const x = M.FRACTURES[M.cycle(s, 'bone', M.FRACTURES.length).k]; return `${x.name} fracture\n${x.is}`; }
      case 'knee': { const t = M.transAt(M.U(s, 'knee')); return `경골 ${f(t.mm, 1)} mm 앞으로 이동(예시)
전방십자인대 ${t.torn ? 'torn' : 'intact'}`; }
      case 'concussion': return `${M.RTS.length}단계 점진적 복귀, 한 단계에 ${M.STEP_H} h 이상
의심스러우면 쉬게 하세요`;
      case 'warm': return `파괴 전까지 흡수한 에너지(예시)
차가울 때 ${f(M.E_COLD, 2)} · 따뜻할 때 ${f(M.E_WARM, 2)}: +${f(100 * M.E_GAIN)}%`;
      case 'acwr': { const w = M.weekAt(M.U(s, 'acwr')); return `${w + 1}주차: ${M.WEEKS[w]} ÷ ${f(M.chronicAt(w))} = ${f(M.acwrAt(w), 2)}
${M.zoneOf(M.acwrAt(w))}`; }
      case 'healing': { const d = M.dayAt(M.U(s, 'healing')); let b = M.PHASES[0]; for (const p of M.PHASES) if (M.activity(p, d) > M.activity(b, d)) b = p; return `${f(d, 1)}일째: ${b.name.toLowerCase()}
${b.is}`; }
      case 'rehab': { const k = M.stageAt(M.U(s, 'rehab')); return `${M.STAGES.length}단계 중 ${k + 1}단계: ${M.STAGES[k].name.toLowerCase()}
한발 뛰기 검사 LSI ${f(M.LSI, 1)}% (통과 기준 ≥ ${M.LSI_MIN}%)`; }
    }
    return '';
  },
});
