// Chapter 7 of Thermodynamics: power and refrigeration cycles, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pv = (legs, run, c, eta) => { const s = M.cycleAt(legs, c, run); return `${['compression', "calor suministrado", 'expansion', "calor de salida"][s.i]}   T ${s.T.toFixed(0)} K   P ${s.P.toFixed(0)} kPa
η ${f(100 * eta, 1)}%`; };

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'otto': return pv(M.OT_LEGS, M.OT.run, c, M.OT_ETA);
      case 'diesel': return pv(M.DI_LEGS, M.DI.run, c, M.DI_ETA);
      case 'brayton': return `w_T ${f(M.BR_WT)}   w_C ${f(M.BR_WC)}   w_neto ${f(M.BR_W)} kJ/kg
η ${f(100 * M.BR_ETA)}%   ${f(M.BR_POWER, 2)} MW`;
      case 'rankine': return `q_ent ${f(M.RK_QIN)}   w_neto ${f(M.RK_W)} kJ/kg   x₄ ${f(M.RK_X4, 3)}
η ${f(100 * M.RK_ETA)}%   ${f(M.RK_POWER)} MW`;
      case 'vcr': return `Q̇_L ${f(M.VC_QL, 2)}   Ẇ ${f(M.VC_W, 2)}   Q̇_H ${f(M.VC_QH, 2)} kW
COP_R ${f(M.VC_COP, 2)}`;
      default: return '';
    }
  },
});
