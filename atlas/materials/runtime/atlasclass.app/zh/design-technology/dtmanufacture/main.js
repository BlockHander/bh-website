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
      case 'wasting': { const c = M.cutAt(M.U(s, 'wasting')); return `切掉长度的 ${r0(100 * c)}%
废料 ${k(c * M.TURN.Vcut)} mm³(棒料的 ${f(100 * M.TURN.frac, 1)}%)`; }
      case 'additive': { const p = M.printAt(M.U(s, 'additive')); return `第 ${r0(p * M.PRINT.layers)} 层，共 ${r0(M.PRINT.layers)} 层
${f(p * M.PRINT.time, 2)} h / ${f(M.PRINT.time, 1)} h`; }
      case 'molding': return `${M.stageAt(M.U(s, 'molding'))}
${M.INJ.cycle} s 周期 × ${M.INJ.cavities} 个型腔 = ${r0(M.INJ.perHour)} 件/h`;
      case 'vacuum': return `挤出速度 ${M.EXT.speed} m/min
= 每小时 ${r0(M.EXT.perHour)} m`;
      case 'joining': return `搭接接头 ${f(M.GLUE.A, 1)} mm² × ${M.GLUE.tau} MPa
承载 ${k(M.GLUE.F)} N`;
      case 'cnc': { const t = M.U(s, 'cnc') * M.CNC.time; return `第 ${Math.min(M.CNC.passes, 1 + Math.floor(t / M.CNC.time * M.CNC.passes))} 刀，共 ${M.CNC.passes} 刀
${f(t, 2)} / ${f(M.CNC.time, 1)} min`; }
      case 'scales': return "单件 → 批量 → 大量 → 连续";
      case 'breakeven': { const n = M.nAt(M.U(s, 'breakeven')); return `${k(n)} 个零件
3D 打印 $${f(M.perUnit(M.COST.fdm, n), 2)} · 注塑 每个 $${f(M.perUnit(M.COST.inj, n), 2)}`; }
      case 'lean': return `节拍 ${f(M.TAKT.shift, 1)} h × 3600 ÷ ${M.TAKT.demand}
= 每件 ${r0(M.TAKT.t)} s`;
      case 'dfm': return `${M.DFA.nBefore} 个零件,${M.DFA.tBefore} s → ${M.DFA.nAfter} 个零件,${M.DFA.tAfter} s
每年节省 ${k(M.DFA.hours)} h`;
    }
    return '';
  },
});
