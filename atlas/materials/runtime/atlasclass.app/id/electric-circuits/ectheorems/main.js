// Chapter 4: circuit theorems, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `V_Th ${f(M.VTH)} V   R_Th ${f(M.RTH)} Ω
Beban ${M.RL_EX} Ω: ${f(M.iLoad(M.RL_EX))} A pada kedua rangkaian`;
      case 'superpos': return `v′ ${f(M.V_VS)} V + v″ ${f(M.V_IS)} V
v = ${f(M.V_BOTH)} V`;
      case 'transform': { const R = M.loadT(c); return `R_L ${f(R)} Ω
v_L ${f(M.vLoadV(R))} V   ${f(M.vLoadI(R))} V`; }
      case 'thevenin': { const R = M.loadTh(c), i = M.iLoad(R); return `R_L ${f(R)} Ω
i ${f(i)} A   v_ab ${f(M.vTerm(i))} V`; }
      case 'norton': return `i_N ${f(M.ISC)} A   R_N ${f(M.RTH)} Ω
hubungan pendek: ${f(M.ISC)} A pada kedua bentuk`;
      case 'dependent': return `v_T ${M.DS.vT} V   i_T ${f(M.DS_IT, 3)} A
R_Th ${f(M.DS_RTH)} Ω`;
      case 'maxpower': { const R = M.loadP(c); return `R_L ${f(R)} Ω   p_L ${f(M.pLoad(R))} W
efisiensi ${f(100 * M.eff(R), 0)}%`; }
    }
    return '';
  },
});
