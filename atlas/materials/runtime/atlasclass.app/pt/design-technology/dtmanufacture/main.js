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
      case 'wasting': { const c = M.cutAt(M.U(s, 'wasting')); return `cortado ${r0(100 * c)}% do comprimento
desperdício ${k(c * M.TURN.Vcut)} mm³ (${f(100 * M.TURN.frac, 1)}% da barra)`; }
      case 'additive': { const p = M.printAt(M.U(s, 'additive')); return `camada ${r0(p * M.PRINT.layers)} de ${r0(M.PRINT.layers)}
${f(p * M.PRINT.time, 2)} h de ${f(M.PRINT.time, 1)} h`; }
      case 'molding': return `${M.stageAt(M.U(s, 'molding'))}
ciclo de ${M.INJ.cycle} s × ${M.INJ.cavities} cavidades = ${r0(M.INJ.perHour)} peças/h`;
      case 'vacuum': return `extrusão a ${M.EXT.speed} m/min
= ${r0(M.EXT.perHour)} m por hora`;
      case 'joining': return `junta sobreposta ${f(M.GLUE.A, 1)} mm² × ${M.GLUE.tau} MPa
suporta ${k(M.GLUE.F)} N`;
      case 'cnc': { const t = M.U(s, 'cnc') * M.CNC.time; return `passe ${Math.min(M.CNC.passes, 1 + Math.floor(t / M.CNC.time * M.CNC.passes))} de ${M.CNC.passes}
${f(t, 2)} de ${f(M.CNC.time, 1)} min`; }
      case 'scales': return "peça única → lote → produção em massa → contínua";
      case 'breakeven': { const n = M.nAt(M.U(s, 'breakeven')); return `${k(n)} peças
impressão $${f(M.perUnit(M.COST.fdm, n), 2)} · moldagem $${f(M.perUnit(M.COST.inj, n), 2)} cada`; }
      case 'lean': return `takt ${f(M.TAKT.shift, 1)} h × 3600 ÷ ${M.TAKT.demand}
= ${r0(M.TAKT.t)} s por unidade`;
      case 'dfm': return `${M.DFA.nBefore} peças, ${M.DFA.tBefore} s → ${M.DFA.nAfter} peças, ${M.DFA.tAfter} s
economiza ${k(M.DFA.hours)} h por ano`;
    }
    return '';
  },
});
