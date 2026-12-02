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
      case 'wasting': { const c = M.cutAt(M.U(s, 'wasting')); return `長さの ${r0(100 * c)}% を切削
廃棄 ${k(c * M.TURN.Vcut)} mm³（棒の ${f(100 * M.TURN.frac, 1)}%）`; }
      case 'additive': { const p = M.printAt(M.U(s, 'additive')); return `${r0(M.PRINT.layers)} 層中 ${r0(p * M.PRINT.layers)} 層目
${f(M.PRINT.time, 1)} 時間中 ${f(p * M.PRINT.time, 2)} 時間`; }
      case 'molding': return `${M.stageAt(M.U(s, 'molding'))}
サイクル ${M.INJ.cycle} 秒 × ${M.INJ.cavities} キャビティ = ${r0(M.INJ.perHour)} 個/時`;
      case 'vacuum': return `押出し速度 ${M.EXT.speed} m/分
= 1 時間に ${r0(M.EXT.perHour)} m`;
      case 'joining': return `重ね継手 ${f(M.GLUE.A, 1)} mm² × ${M.GLUE.tau} MPa
${k(M.GLUE.F)} N を保持`;
      case 'cnc': { const t = M.U(s, 'cnc') * M.CNC.time; return `パス ${Math.min(M.CNC.passes, 1 + Math.floor(t / M.CNC.time * M.CNC.passes))}/${M.CNC.passes}
${f(M.CNC.time, 1)} 分中 ${f(t, 2)} 分`; }
      case 'scales': return "1個ずつの製造 → バッチ → 大量 → 連続";
      case 'breakeven': { const n = M.nAt(M.U(s, 'breakeven')); return `${k(n)} 個
プリント $${f(M.perUnit(M.COST.fdm, n), 2)} · 成形 1 個 $${f(M.perUnit(M.COST.inj, n), 2)}`; }
      case 'lean': return `タクト ${f(M.TAKT.shift, 1)} 時間 × 3600 ÷ ${M.TAKT.demand}
= 1 個あたり ${r0(M.TAKT.t)} 秒`;
      case 'dfm': return `${M.DFA.nBefore} 個、${M.DFA.tBefore} 秒 → ${M.DFA.nAfter} 個、${M.DFA.tAfter} 秒
1 年に ${k(M.DFA.hours)} 時間の節約`;
    }
    return '';
  },
});
