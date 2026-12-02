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
      case 'wasting': { const c = M.cutAt(M.U(s, 'wasting')); return `corte ${r0(100 * c)}% de la longitud
desperdicio ${k(c * M.TURN.Vcut)} mm³ (${f(100 * M.TURN.frac, 1)}% de la barra)`; }
      case 'additive': { const p = M.printAt(M.U(s, 'additive')); return `capa ${r0(p * M.PRINT.layers)} de ${r0(M.PRINT.layers)}
${f(p * M.PRINT.time, 2)} h de ${f(M.PRINT.time, 1)} h`; }
      case 'molding': return `${M.stageAt(M.U(s, 'molding'))}
ciclo de ${M.INJ.cycle} s × ${M.INJ.cavities} cavidades = ${r0(M.INJ.perHour)} piezas/h`;
      case 'vacuum': return `extrusión a ${M.EXT.speed} m/min
= ${r0(M.EXT.perHour)} m por hora`;
      case 'joining': return `unión traslapada ${f(M.GLUE.A, 1)} mm² × ${M.GLUE.tau} MPa
soporta ${k(M.GLUE.F)} N`;
      case 'cnc': { const t = M.U(s, 'cnc') * M.CNC.time; return `pasada ${Math.min(M.CNC.passes, 1 + Math.floor(t / M.CNC.time * M.CNC.passes))} de ${M.CNC.passes}
${f(t, 2)} de ${f(M.CNC.time, 1)} min`; }
      case 'scales': return "pieza única → lote → producción en masa → producción continua";
      case 'breakeven': { const n = M.nAt(M.U(s, 'breakeven')); return `${k(n)} piezas
impresión $${f(M.perUnit(M.COST.fdm, n), 2)} · moldeo $${f(M.perUnit(M.COST.inj, n), 2)} c/u`; }
      case 'lean': return `takt ${f(M.TAKT.shift, 1)} h × 3600 ÷ ${M.TAKT.demand}
= ${r0(M.TAKT.t)} s por unidad`;
      case 'dfm': return `${M.DFA.nBefore} piezas, ${M.DFA.tBefore} s → ${M.DFA.nAfter} piezas, ${M.DFA.tAfter} s
ahorra ${k(M.DFA.hours)} h al año`;
    }
    return '';
  },
});
