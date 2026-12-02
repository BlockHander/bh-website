// Chapter 4 of Design Technology: sustainability, the circular economy and evaluation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'life': return `${M.STAGES[M.cycle(s, 'life', 5).k]}
5단계 중 ${M.cycle(s, 'life', 5).k + 1}단계`;
      case 'obsolete': return `${f(M.OBS.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)}년째
${M.OBS.years}년 동안 ${M.OBS.cShort} 대 ${M.OBS.cLong} kg CO₂e`;
      case 'repair': return `수리 용이성 A ${f(M.RIX.A, 1)}, B ${f(M.RIX.B, 1)}
10점 만점`;
      case 'pillars': return "환경, 사회, 경제\n셋이 만나는 곳이 지속 가능";
      case 'energy': return `가득 ${r0(M.KET.Qfull / 1000)} kJ, 머그잔 한 잔 ${r0(M.KET.Qcup / 1000)} kJ
Q = mcΔT`;
      case 'flow': return `새 재료를 ${M.FLOW.n}개 제품에 사용
선형 ${M.FLOW.n}, 순환 ${f(M.FLOW.virgin, 2)}`;
      case 'butterfly': return "기술적 순환, 생물학적 순환\n안쪽 고리일수록 더 많은 가치를 유지";
      case 'disasm': return `배터리 분리: A ${M.DIS.tA} s, B ${M.DIS.tB} s
나사, 스냅 결합, 커넥터`;
      case 'analysis': return `전체 X ${f(M.OVERALL.X, 2)}, Y ${f(M.OVERALL.Y, 2)}
패널 평균 점수, 1–5`;
      case 'stages': return `PET 병: ${f(M.LCA.petEach, 2)} MJ
요람에서 무덤까지`;
      case 'compare': return `${f(M.LCA.even, 1)}번 사용에서 손익분기
에너지, MJ`;
      case 'eco': return `${f(M.ECO.even, 1)}번 사용에서 손익분기
에코 인디케이터, mPt`;
    }
    return '';
  },
});
