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
      case 'wasting': { const c = M.cutAt(M.U(s, 'wasting')); return `memotong ${r0(100 * c)}% panjang
limbah ${k(c * M.TURN.Vcut)} mm³ (${f(100 * M.TURN.frac, 1)}% batang)`; }
      case 'additive': { const p = M.printAt(M.U(s, 'additive')); return `lapisan ${r0(p * M.PRINT.layers)} dari ${r0(M.PRINT.layers)}
${f(p * M.PRINT.time, 2)} jam dari ${f(M.PRINT.time, 1)} jam`; }
      case 'molding': return `${M.stageAt(M.U(s, 'molding'))}
siklus ${M.INJ.cycle} detik × ${M.INJ.cavities} rongga = ${r0(M.INJ.perHour)} komponen/jam`;
      case 'vacuum': return `ekstrusi pada ${M.EXT.speed} m/menit
= ${r0(M.EXT.perHour)} m per jam`;
      case 'joining': return `sambungan tumpang ${f(M.GLUE.A, 1)} mm² × ${M.GLUE.tau} MPa
menahan ${k(M.GLUE.F)} N`;
      case 'cnc': { const t = M.U(s, 'cnc') * M.CNC.time; return `lintasan ${Math.min(M.CNC.passes, 1 + Math.floor(t / M.CNC.time * M.CNC.passes))} dari ${M.CNC.passes}
${f(t, 2)} dari ${f(M.CNC.time, 1)} menit`; }
      case 'scales': return "satuan → batch → massal → kontinu";
      case 'breakeven': { const n = M.nAt(M.U(s, 'breakeven')); return `${k(n)} komponen
cetak $${f(M.perUnit(M.COST.fdm, n), 2)} · cetak injeksi $${f(M.perUnit(M.COST.inj, n), 2)} per buah`; }
      case 'lean': return `takt ${f(M.TAKT.shift, 1)} jam × 3600 ÷ ${M.TAKT.demand}
= ${r0(M.TAKT.t)} detik per unit`;
      case 'dfm': return `${M.DFA.nBefore} komponen, ${M.DFA.tBefore} detik → ${M.DFA.nAfter} komponen, ${M.DFA.tAfter} detik
hemat ${k(M.DFA.hours)} jam setahun`;
    }
    return '';
  },
});
