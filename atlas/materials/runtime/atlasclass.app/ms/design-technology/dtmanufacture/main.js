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
      case 'wasting': { const c = M.cutAt(M.U(s, 'wasting')); return `potong ${r0(100 * c)}% panjang
      sisa ${k(c * M.TURN.Vcut)} mm³ (${f(100 * M.TURN.frac, 1)}% bar)`; }
      case 'additive': { const p = M.printAt(M.U(s, 'additive')); return `lapisan ${r0(p * M.PRINT.layers)} daripada ${r0(M.PRINT.layers)}
      ${f(p * M.PRINT.time, 2)} j daripada ${f(M.PRINT.time, 1)} j`; }
      case 'molding': return `${M.stageAt(M.U(s, 'molding'))}
      kitar ${M.INJ.cycle} s × ${M.INJ.cavities} rongga = ${r0(M.INJ.perHour)} bahagian/j`;
      case 'vacuum': return `penyemperitan pada ${M.EXT.speed} m/min
      = ${r0(M.EXT.perHour)} m sejam`;
      case 'joining': return `sambungan lap ${f(M.GLUE.A, 1)} mm² × ${M.GLUE.tau} MPa
      menahan ${k(M.GLUE.F)} N`;
      case 'cnc': { const t = M.U(s, 'cnc') * M.CNC.time; return `laluan ${Math.min(M.CNC.passes, 1 + Math.floor(t / M.CNC.time * M.CNC.passes))} daripada ${M.CNC.passes}
      ${f(t, 2)} daripada ${f(M.CNC.time, 1)} min`; }
      case 'scales': return "sekali-sekala → kelompok → jisim → berterusan";
      case 'breakeven': { const n = M.nAt(M.U(s, 'breakeven')); return `${k(n)} bahagian
      pencetakan $${f(M.perUnit(M.COST.fdm, n), 2)} · pengacuan $${f(M.perUnit(M.COST.inj, n), 2)} setiap satu`; }
      case 'lean': return `takt ${f(M.TAKT.shift, 1)} j × 3600 ÷ ${M.TAKT.demand}
      = ${r0(M.TAKT.t)} s seunit`;
      case 'dfm': return `${M.DFA.nBefore} bahagian, ${M.DFA.tBefore} s → ${M.DFA.nAfter} bahagian, ${M.DFA.tAfter} s
      menjimatkan ${k(M.DFA.hours)} j setahun`;
    }
    return '';
  },
});
