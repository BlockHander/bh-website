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
      case 'exo': return `냉찜질 팩 ${f(M.packT('cold', c))} °C   q ${f(M.packQ('cold') * M.packU(c), 2)} kJ 흡수
온찜질 팩 ${f(M.packT('hot', c))} °C   q ${f(-M.packQ('hot') * M.packU(c), 2)} kJ 방출`;
      case 'diag': return `메테인 연소   ΔH ${f(M.DH_COMB)} kJ
N₂ + O₂ → 2 NO   ΔH ${f(M.DH_NO)} kJ`;
      case 'equil': return `구리 ${f(M.tCu(c))} °C   물 ${f(M.tW(c))} °C
전달된 열 ${f(M.eqQ(c), 0)} J`;
      case 'cal': { const T = M.calT(c); return `T ${f(T)} °C   ΔT ${f(T - M.CAL.Ti)} °C
q = mcΔT ${f(M.CAL_MASS * M.C_WATER * (T - M.CAL.Ti), 0)} J`; }
      case 'phase': { const q = M.heatQ(c); return `q ${f(q)} kJ   T ${f(M.heatT(q))} °C
${M.heatStage(q)}`; }
      case 'rxn': { const n = M.rxnDone(c); return `반응 몰수 ${f(n, 2)}
방출된 열 ${f(-M.DH_H2 * n)} kJ`; }
      case 'bond': { const s = M.bondStep(c); return `끊어진 결합 ${Math.min(Math.floor(s), 6)}   만들어진 결합 ${Math.max(Math.floor(s) - 6, 0)}
H ${f(M.bondH(s), 0)} kJ`; }
      case 'form': return `ΔH° = Σ ΔH°f(생성물) − Σ ΔH°f(반응물)
${f(M.DHF.CO2 + 2 * M.DHF.H2Ol)} − (${f(M.DHF.CH4).trim()}) = ${f(M.DH_COMB).trim()} kJ`;
      case 'hess': return `${f(M.HESS.co)} + (${f(M.HESS_2).trim()}) = ${f(M.HESS.co2).trim()} kJ`;
      default: return '';
    }
  },
});
