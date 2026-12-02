// Chapter 8: acids and bases, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => x.toFixed(n);

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'titr': { const V = M.titrV(s); return `NaOH मिलाया गया ${f(V, 1)} mL   pH ${f(M.titrPH(V))}
समतुल्यता बिंदु ${f(M.VEQ, 1)} mL पर`; }
      case 'water': { const pH = M.scalePH(s); return `pH ${f(pH)}   pOH ${f(14 - pH)}
[H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴`; }
      case 'ion': return `HCl: 40 में से 40 आयनित   pH ${f(M.STRONG_PH)}
CH₃COOH: अभी 40 में से ${M.ionizedNow(s)}, औसतन ${f(M.WEAK_PCT, 1)}%   pH ${f(M.WEAK_PH)}`;
      case 'react': return M.reactState(s).hop < 0.5 ? "CH₃COOH + OH⁻" : "CH₃COO⁻ + H₂O";
      case 'struct': return M.structOff(s) > 0.5 ? "ClO⁻   ClO₂⁻   ClO₃⁻" : "HOCl   HClO₂   HClO₃";
      case 'dist': { const pH = M.distPH(s), a = M.fracHA(pH); return `pH ${f(pH)}   pKa ${f(M.PKA)}
CH₃COOH ${f(100 * a, 0)}%   CH₃COO⁻ ${f(100 * (1 - a), 0)}%`; }
      case 'buffer': { const b = M.bufNow(s); return `CH₃COOH ${f(b.HA * M.BUF.mol, 3)} mol   CH₃COO⁻ ${f(b.A * M.BUF.mol, 3)} mol
बफर pH ${f(b.pH)}   जल pH ${f(b.water)}`; }
      case 'hh': { const L = M.hhLog(s); return `[A⁻]/[HA] ${f(10 ** L)}   log ${f(L)}
pH ${f(M.PKA + L)}`; }
      case 'cap': { const x = M.capX(s); return `मिलाया गया HCl ${f(x, 3)} mol/L
0.050 M बफर pH ${f(M.capPH(M.CAP.lo, x))}   0.50 M बफर pH ${f(M.capPH(M.CAP.hi, x))}`; }
    }
    return '';
  },
});
