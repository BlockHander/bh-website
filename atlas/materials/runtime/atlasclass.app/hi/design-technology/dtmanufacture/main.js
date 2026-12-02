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
      case 'wasting': { const c = M.cutAt(M.U(s, 'wasting')); return `लंबाई का ${r0(100 * c)}% काटा
बर्बादी ${k(c * M.TURN.Vcut)} mm³ (छड़ का ${f(100 * M.TURN.frac, 1)}%)`; }
      case 'additive': { const p = M.printAt(M.U(s, 'additive')); return `परत ${r0(M.PRINT.layers)} में से ${r0(p * M.PRINT.layers)}
${f(M.PRINT.time, 1)} h में से ${f(p * M.PRINT.time, 2)} h`; }
      case 'molding': return `${M.stageAt(M.U(s, 'molding'))}
${M.INJ.cycle} s चक्र × ${M.INJ.cavities} गुहिकाएँ = ${r0(M.INJ.perHour)} पुर्ज़े/h`;
      case 'vacuum': return `${M.EXT.speed} m/min पर एक्सट्रूज़न
= प्रति घंटे ${r0(M.EXT.perHour)} m`;
      case 'joining': return `लैप जोड़ ${f(M.GLUE.A, 1)} mm² × ${M.GLUE.tau} MPa
सहता है ${k(M.GLUE.F)} N`;
      case 'cnc': { const t = M.U(s, 'cnc') * M.CNC.time; return `पास ${M.CNC.passes} में से ${Math.min(M.CNC.passes, 1 + Math.floor(t / M.CNC.time * M.CNC.passes))}
${f(M.CNC.time, 1)} min में से ${f(t, 2)}`; }
      case 'scales': return "एकल-नग → बैच → बड़े पैमाने → सतत";
      case 'breakeven': { const n = M.nAt(M.U(s, 'breakeven')); return `${k(n)} पुर्ज़े
प्रिंटिंग $${f(M.perUnit(M.COST.fdm, n), 2)} · मोल्डिंग $${f(M.perUnit(M.COST.inj, n), 2)} प्रति पुर्ज़ा`; }
      case 'lean': return `टैक्ट ${f(M.TAKT.shift, 1)} h × 3600 ÷ ${M.TAKT.demand}
= प्रति इकाई ${r0(M.TAKT.t)} s`;
      case 'dfm': return `${M.DFA.nBefore} पुर्ज़े, ${M.DFA.tBefore} s → ${M.DFA.nAfter} पुर्ज़े, ${M.DFA.tAfter} s
साल में ${k(M.DFA.hours)} h बचते हैं`;
    }
    return '';
  },
});
