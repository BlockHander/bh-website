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
      case 'wasting': { const c = M.cutAt(M.U(s, 'wasting')); return `đã cắt ${r0(100 * c)}% chiều dài
phế liệu ${k(c * M.TURN.Vcut)} mm³ (${f(100 * M.TURN.frac, 1)}% của thanh)`; }
      case 'additive': { const p = M.printAt(M.U(s, 'additive')); return `lớp ${r0(p * M.PRINT.layers)} trên ${r0(M.PRINT.layers)}
${f(p * M.PRINT.time, 2)} h trên ${f(M.PRINT.time, 1)} h`; }
      case 'molding': return `${M.stageAt(M.U(s, 'molding'))}
chu kì ${M.INJ.cycle} s × ${M.INJ.cavities} lòng khuôn = ${r0(M.INJ.perHour)} chi tiết/h`;
      case 'vacuum': return `đùn ở ${M.EXT.speed} m/phút
= ${r0(M.EXT.perHour)} m mỗi giờ`;
      case 'joining': return `mối ghép chồng ${f(M.GLUE.A, 1)} mm² × ${M.GLUE.tau} MPa
chịu được ${k(M.GLUE.F)} N`;
      case 'cnc': { const t = M.U(s, 'cnc') * M.CNC.time; return `lượt ${Math.min(M.CNC.passes, 1 + Math.floor(t / M.CNC.time * M.CNC.passes))} trên ${M.CNC.passes}
${f(t, 2)} trên ${f(M.CNC.time, 1)} phút`; }
      case 'scales': return "đơn chiếc → từng lô → hàng loạt → liên tục";
      case 'breakeven': { const n = M.nAt(M.U(s, 'breakeven')); return `${k(n)} chi tiết
in $${f(M.perUnit(M.COST.fdm, n), 2)} · ép phun $${f(M.perUnit(M.COST.inj, n), 2)} mỗi chi tiết`; }
      case 'lean': return `takt ${f(M.TAKT.shift, 1)} h × 3600 ÷ ${M.TAKT.demand}
= ${r0(M.TAKT.t)} s mỗi sản phẩm`;
      case 'dfm': return `${M.DFA.nBefore} chi tiết, ${M.DFA.tBefore} s → ${M.DFA.nAfter} chi tiết, ${M.DFA.tAfter} s
tiết kiệm ${k(M.DFA.hours)} h mỗi năm`;
    }
    return '';
  },
});
