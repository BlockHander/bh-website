// Chapter 6: thermochemistry, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : ' ') + Math.abs(x).toFixed(n);

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the packs dissolved, the calorimeter risen, the water boiling, the products' bonds forming
  state: (clock, reduced) => ({ c: reduced ? 9.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'exo': return `compresa fría ${f(M.packT('cold', c))} °C   q ${f(M.packQ('cold') * M.packU(c), 2)} kJ absorbido
compresa caliente ${f(M.packT('hot', c))} °C   q ${f(-M.packQ('hot') * M.packU(c), 2)} kJ liberado`;
      case 'diag': return `combustión del metano   ΔH ${f(M.DH_COMB)} kJ
N₂ + O₂ → 2 NO   ΔH ${f(M.DH_NO)} kJ`;
      case 'equil': return `cobre ${f(M.tCu(c))} °C   agua ${f(M.tW(c))} °C
calor transferido ${f(M.eqQ(c), 0)} J`;
      case 'cal': { const T = M.calT(c); return `T ${f(T)} °C   ΔT ${f(T - M.CAL.Ti)} °C
q = mcΔT ${f(M.CAL_MASS * M.C_WATER * (T - M.CAL.Ti), 0)} J`; }
      case 'phase': { const q = M.heatQ(c); return `q ${f(q)} kJ   T ${f(M.heatT(q))} °C
${M.heatStage(q)}`; }
      case 'rxn': { const n = M.rxnDone(c); return `mol de reacción ${f(n, 2)}
calor liberado ${f(-M.DH_H2 * n)} kJ`; }
      case 'bond': { const s = M.bondStep(c); return `enlaces rotos ${Math.min(Math.floor(s), 6)}   formados ${Math.max(Math.floor(s) - 6, 0)}
H ${f(M.bondH(s), 0)} kJ`; }
      case 'form': return `ΔH° = Σ ΔH°f(productos) − Σ ΔH°f(reactivos)
${f(M.DHF.CO2 + 2 * M.DHF.H2Ol)} − (${f(M.DHF.CH4).trim()}) = ${f(M.DH_COMB).trim()} kJ`;
      case 'hess': return `${f(M.HESS.co)} + (${f(M.HESS_2).trim()}) = ${f(M.HESS.co2).trim()} kJ`;
      default: return '';
    }
  },
});
