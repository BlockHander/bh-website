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
      case 'wasting': { const c = M.cutAt(M.U(s, 'wasting')); return `cut ${r0(100 * c)}% of the length\nwaste ${k(c * M.TURN.Vcut)} mm³ (${f(100 * M.TURN.frac, 1)}% of the bar)`; }
      case 'additive': { const p = M.printAt(M.U(s, 'additive')); return `layer ${r0(p * M.PRINT.layers)} of ${r0(M.PRINT.layers)}\n${f(p * M.PRINT.time, 2)} h of ${f(M.PRINT.time, 1)} h`; }
      case 'molding': return `${M.stageAt(M.U(s, 'molding'))}\n${M.INJ.cycle} s cycle × ${M.INJ.cavities} cavities = ${r0(M.INJ.perHour)} parts/h`;
      case 'vacuum': return `extrusion at ${M.EXT.speed} m/min\n= ${r0(M.EXT.perHour)} m an hour`;
      case 'joining': return `lap joint ${f(M.GLUE.A, 1)} mm² × ${M.GLUE.tau} MPa\nholds ${k(M.GLUE.F)} N`;
      case 'cnc': { const t = M.U(s, 'cnc') * M.CNC.time; return `pass ${Math.min(M.CNC.passes, 1 + Math.floor(t / M.CNC.time * M.CNC.passes))} of ${M.CNC.passes}\n${f(t, 2)} of ${f(M.CNC.time, 1)} min`; }
      case 'scales': return 'one-off → batch → mass → continuous';
      case 'breakeven': { const n = M.nAt(M.U(s, 'breakeven')); return `${k(n)} parts\nprinting $${f(M.perUnit(M.COST.fdm, n), 2)} · molding $${f(M.perUnit(M.COST.inj, n), 2)} each`; }
      case 'lean': return `takt ${f(M.TAKT.shift, 1)} h × 3600 ÷ ${M.TAKT.demand}\n= ${r0(M.TAKT.t)} s a unit`;
      case 'dfm': return `${M.DFA.nBefore} parts, ${M.DFA.tBefore} s → ${M.DFA.nAfter} parts, ${M.DFA.tAfter} s\nsaves ${k(M.DFA.hours)} h a year`;
    }
    return '';
  },
});
