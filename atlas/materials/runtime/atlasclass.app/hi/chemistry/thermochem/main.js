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
      case 'exo': return `ठंडा पैक ${f(M.packT('cold', c))} °C   q ${f(M.packQ('cold') * M.packU(c), 2)} kJ अंदर
गर्म पैक ${f(M.packT('hot', c))} °C   q ${f(-M.packQ('hot') * M.packU(c), 2)} kJ बाहर`;
      case 'diag': return `मीथेन का दहन   ΔH ${f(M.DH_COMB)} kJ
N₂ + O₂ → 2 NO   ΔH ${f(M.DH_NO)} kJ`;
      case 'equil': return `तांबा ${f(M.tCu(c))} °C   जल ${f(M.tW(c))} °C
प्रवाहित ऊष्मा ${f(M.eqQ(c), 0)} J`;
      case 'cal': { const T = M.calT(c); return `T ${f(T)} °C   ΔT ${f(T - M.CAL.Ti)} °C
q = mcΔT ${f(M.CAL_MASS * M.C_WATER * (T - M.CAL.Ti), 0)} J`; }
      case 'phase': { const q = M.heatQ(c); return `q ${f(q)} kJ   T ${f(M.heatT(q))} °C
${M.heatStage(q)}`; }
      case 'rxn': { const n = M.rxnDone(c); return `अभिक्रिया के मोल ${f(n, 2)}
निकली ऊष्मा ${f(-M.DH_H2 * n)} kJ`; }
      case 'bond': { const s = M.bondStep(c); return `टूटे बंध ${Math.min(Math.floor(s), 6)}   बने ${Math.max(Math.floor(s) - 6, 0)}
H ${f(M.bondH(s), 0)} kJ`; }
      case 'form': return `ΔH° = Σ ΔH°f(उत्पाद) − Σ ΔH°f(अभिकारक)
${f(M.DHF.CO2 + 2 * M.DHF.H2Ol)} − (${f(M.DHF.CH4).trim()}) = ${f(M.DH_COMB).trim()} kJ`;
      case 'hess': return `${f(M.HESS.co)} + (${f(M.HESS_2).trim()}) = ${f(M.HESS.co2).trim()} kJ`;
      default: return '';
    }
  },
});
