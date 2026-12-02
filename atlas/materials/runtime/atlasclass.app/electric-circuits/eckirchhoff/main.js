// Chapter 2: Kirchhoff's laws, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `nodes ${f(M.V1)}, ${f(M.V2)}, ${f(M.V3)} V\nsource current ${f(M.I1)} A`;
      case 'nodes': return `b ${M.COUNT.b}   n ${M.COUNT.n}\nindependent loops b − n + 1 = ${M.LOOPS}`;
      case 'kcl': return `node 2: in ${f(M.I1)} A\nout ${f(M.I2)} + ${f(M.I3)} = ${f(M.I2 + M.I3)} A`;
      case 'kvl': { const s = M.walkS(c); return `distance ${f(s, 1)} of ${f(M.WALK_L, 1)}\npotential ${f(M.walkV(s))} V`; }
      case 'divider': { const r = M.r2(c); return `R₂ ${f(r)} kΩ\nv_out ${f(M.vout(r))} V   i ${f(M.DIV.V / (M.DIV.R1 + r))} mA`; }
      case 'cdivider': return `v ${f(M.CDIV_V)} V\n${M.CDIV.Ra} Ω: ${f(M.IA)} A   ${M.CDIV.Rb} Ω: ${f(M.IB)} A`;
      case 'reduce': return `R_eq = ${M.LAD.R1} + ${M.LAD.R2} ∥ (${M.LAD.R3} + ${M.LAD.R4}) = ${f(M.REQ)} Ω\ni = ${M.LAD.V}/${f(M.REQ)} = ${f(M.I1)} A`;
      case 'deltay': return `Y: ${f(M.Y.R1)}, ${f(M.Y.R2)}, ${f(M.Y.R3)} Ω\nR_ab ${f(M.RAB_DELTA)} Ω either way`;
    }
    return '';
  },
});
