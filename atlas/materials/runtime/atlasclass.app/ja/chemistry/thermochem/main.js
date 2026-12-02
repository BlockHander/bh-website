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
      case 'exo': return `冷却パック ${f(M.packT('cold', c))} °C   q ${f(M.packQ('cold') * M.packU(c), 2)} kJ 吸収
加熱パック ${f(M.packT('hot', c))} °C   q ${f(-M.packQ('hot') * M.packU(c), 2)} kJ 放出`;
      case 'diag': return `メタンの燃焼   ΔH ${f(M.DH_COMB)} kJ
N₂ + O₂ → 2 NO   ΔH ${f(M.DH_NO)} kJ`;
      case 'equil': return `銅 ${f(M.tCu(c))} °C   水 ${f(M.tW(c))} °C
移動した熱 ${f(M.eqQ(c), 0)} J`;
      case 'cal': { const T = M.calT(c); return `T ${f(T)} °C   ΔT ${f(T - M.CAL.Ti)} °C
q = mcΔT ${f(M.CAL_MASS * M.C_WATER * (T - M.CAL.Ti), 0)} J`; }
      case 'phase': { const q = M.heatQ(c); return `q ${f(q)} kJ   T ${f(M.heatT(q))} °C
${M.heatStage(q)}`; }
      case 'rxn': { const n = M.rxnDone(c); return `反応の物質量 ${f(n, 2)} mol
放出された熱 ${f(-M.DH_H2 * n)} kJ`; }
      case 'bond': { const s = M.bondStep(c); return `切れた結合 ${Math.min(Math.floor(s), 6)}   生成した結合 ${Math.max(Math.floor(s) - 6, 0)}
H ${f(M.bondH(s), 0)} kJ`; }
      case 'form': return `ΔH° = Σ ΔH°f(生成物) − Σ ΔH°f(反応物)
${f(M.DHF.CO2 + 2 * M.DHF.H2Ol)} − (${f(M.DHF.CH4).trim()}) = ${f(M.DH_COMB).trim()} kJ`;
      case 'hess': return `${f(M.HESS.co)} + (${f(M.HESS_2).trim()}) = ${f(M.HESS.co2).trim()} kJ`;
      default: return '';
    }
  },
});
