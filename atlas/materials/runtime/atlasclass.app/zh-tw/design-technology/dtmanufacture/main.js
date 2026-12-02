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
      case 'wasting': { const c = M.cutAt(M.U(s, 'wasting')); return `切掉長度的 ${r0(100 * c)}%
廢料 ${k(c * M.TURN.Vcut)} mm³（棒料的 ${f(100 * M.TURN.frac, 1)}%）`; }
      case 'additive': { const p = M.printAt(M.U(s, 'additive')); return `第 ${r0(p * M.PRINT.layers)} 層，共 ${r0(M.PRINT.layers)} 層
${f(p * M.PRINT.time, 2)} h / ${f(M.PRINT.time, 1)} h`; }
      case 'molding': return `${M.stageAt(M.U(s, 'molding'))}
${M.INJ.cycle} s 週期 × ${M.INJ.cavities} 個型腔 = ${r0(M.INJ.perHour)} 件/h`;
      case 'vacuum': return `擠出速度 ${M.EXT.speed} m/min
= 每小時 ${r0(M.EXT.perHour)} m`;
      case 'joining': return `搭接接頭 ${f(M.GLUE.A, 1)} mm² × ${M.GLUE.tau} MPa
承載 ${k(M.GLUE.F)} N`;
      case 'cnc': { const t = M.U(s, 'cnc') * M.CNC.time; return `第 ${Math.min(M.CNC.passes, 1 + Math.floor(t / M.CNC.time * M.CNC.passes))} 刀，共 ${M.CNC.passes} 刀
${f(t, 2)} / ${f(M.CNC.time, 1)} min`; }
      case 'scales': return "單件 → 批量 → 大量 → 連續";
      case 'breakeven': { const n = M.nAt(M.U(s, 'breakeven')); return `${k(n)} 個零件
3D 列印 $${f(M.perUnit(M.COST.fdm, n), 2)} · 射出成型 每個 $${f(M.perUnit(M.COST.inj, n), 2)}`; }
      case 'lean': return `節拍 ${f(M.TAKT.shift, 1)} h × 3600 ÷ ${M.TAKT.demand}
= 每件 ${r0(M.TAKT.t)} s`;
      case 'dfm': return `${M.DFA.nBefore} 個零件，${M.DFA.tBefore} s → ${M.DFA.nAfter} 個零件，${M.DFA.tAfter} s
每年節省 ${k(M.DFA.hours)} h`;
    }
    return '';
  },
});
