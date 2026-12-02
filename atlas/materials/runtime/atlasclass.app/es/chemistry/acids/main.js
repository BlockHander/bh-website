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
      case 'titr': { const V = M.titrV(s); return `NaOH agregado ${f(V, 1)} mL   pH ${f(M.titrPH(V))}
equivalencia en ${f(M.VEQ, 1)} mL`; }
      case 'water': { const pH = M.scalePH(s); return `pH ${f(pH)}   pOH ${f(14 - pH)}
[H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴`; }
      case 'ion': return `HCl: 40 de 40 ionizadas   pH ${f(M.STRONG_PH)}
CH₃COOH: ${M.ionizedNow(s)} de 40 ahora, ${f(M.WEAK_PCT, 1)}% en promedio   pH ${f(M.WEAK_PH)}`;
      case 'react': return M.reactState(s).hop < 0.5 ? "CH₃COOH + OH⁻" : "CH₃COO⁻ + H₂O";
      case 'struct': return M.structOff(s) > 0.5 ? "ClO⁻   ClO₂⁻   ClO₃⁻" : "HOCl   HClO₂   HClO₃";
      case 'dist': { const pH = M.distPH(s), a = M.fracHA(pH); return `pH ${f(pH)}   pKa ${f(M.PKA)}
CH₃COOH ${f(100 * a, 0)}%   CH₃COO⁻ ${f(100 * (1 - a), 0)}%`; }
      case 'buffer': { const b = M.bufNow(s); return `CH₃COOH ${f(b.HA * M.BUF.mol, 3)} mol   CH₃COO⁻ ${f(b.A * M.BUF.mol, 3)} mol
pH del búfer ${f(b.pH)}   pH del agua ${f(b.water)}`; }
      case 'hh': { const L = M.hhLog(s); return `[A⁻]/[HA] ${f(10 ** L)}   log ${f(L)}
pH ${f(M.PKA + L)}`; }
      case 'cap': { const x = M.capX(s); return `HCl agregado ${f(x, 3)} mol/L
pH del búfer 0.050 M ${f(M.capPH(M.CAP.lo, x))}   pH del búfer 0.50 M ${f(M.capPH(M.CAP.hi, x))}`; }
    }
    return '';
  },
});
