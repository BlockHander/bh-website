// Chapter 8 of Design Technology: manufacture and production, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0, k = M.k;
startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 3,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wasting': { const c = M.cutAt(M.U(s, 'wasting')); return `길이의 ${r0(100 * c)}% 절삭
폐기물 ${k(c * M.TURN.Vcut)} mm³(봉의 ${f(100 * M.TURN.frac, 1)}%)`; }
      case 'additive': { const p = M.printAt(M.U(s, 'additive')); return `${r0(M.PRINT.layers)}층 중 ${r0(p * M.PRINT.layers)}층
${f(M.PRINT.time, 1)} h 중 ${f(p * M.PRINT.time, 2)} h`; }
      case 'molding': return `${M.stageAt(M.U(s, 'molding'))}
${M.INJ.cycle} s 주기 × 캐비티 ${M.INJ.cavities}개 = 시간당 부품 ${r0(M.INJ.perHour)}개`;
      case 'vacuum': return `압출 속도 ${M.EXT.speed} m/min
= 시간당 ${r0(M.EXT.perHour)} m`;
      case 'joining': return `겹치기 이음 ${f(M.GLUE.A, 1)} mm² × ${M.GLUE.tau} MPa
버티는 힘 ${k(M.GLUE.F)} N`;
      case 'cnc': { const t = M.U(s, 'cnc') * M.CNC.time; return `${M.CNC.passes}회 중 ${Math.min(M.CNC.passes, 1 + Math.floor(t / M.CNC.time * M.CNC.passes))}회째
${f(M.CNC.time, 1)}분 중 ${f(t, 2)}분`; }
      case 'scales': return "단품 → 배치 → 대량 → 연속";
      case 'breakeven': { const n = M.nAt(M.U(s, 'breakeven')); return `부품 ${k(n)}개
프린팅 $${f(M.perUnit(M.COST.fdm, n), 2)} · 성형 개당 $${f(M.perUnit(M.COST.inj, n), 2)}`; }
      case 'lean': return `택트 ${f(M.TAKT.shift, 1)} h × 3600 ÷ ${M.TAKT.demand}
= 개당 ${r0(M.TAKT.t)} s`;
      case 'dfm': return `부품 ${M.DFA.nBefore}개, ${M.DFA.tBefore} s → 부품 ${M.DFA.nAfter}개, ${M.DFA.tAfter} s
연간 ${k(M.DFA.hours)} h 절약`;
    }
    return '';
  },
});
