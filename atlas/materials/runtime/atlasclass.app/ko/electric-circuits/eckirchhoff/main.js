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
      case 'open': return `노드 ${f(M.V1)}, ${f(M.V2)}, ${f(M.V3)} V
전원 전류 ${f(M.I1)} A`;
      case 'nodes': return `b ${M.COUNT.b}   n ${M.COUNT.n}
독립 루프 b − n + 1 = ${M.LOOPS}`;
      case 'kcl': return `노드 2: 들어옴 ${f(M.I1)} A
나감 ${f(M.I2)} + ${f(M.I3)} = ${f(M.I2 + M.I3)} A`;
      case 'kvl': { const s = M.walkS(c); return `거리 ${f(M.WALK_L, 1)} 중 ${f(s, 1)}
전위 ${f(M.walkV(s))} V`; }
      case 'divider': { const r = M.r2(c); return `R₂ ${f(r)} kΩ
v_out ${f(M.vout(r))} V   i ${f(M.DIV.V / (M.DIV.R1 + r))} mA`; }
      case 'cdivider': return `v ${f(M.CDIV_V)} V
${M.CDIV.Ra} Ω: ${f(M.IA)} A   ${M.CDIV.Rb} Ω: ${f(M.IB)} A`;
      case 'reduce': return `R_eq = ${M.LAD.R1} + ${M.LAD.R2} ∥ (${M.LAD.R3} + ${M.LAD.R4}) = ${f(M.REQ)} Ω
i = ${M.LAD.V}/${f(M.REQ)} = ${f(M.I1)} A`;
      case 'deltay': return `Y: ${f(M.Y.R1)}, ${f(M.Y.R2)}, ${f(M.Y.R3)} Ω
어느 쪽이든 R_ab ${f(M.RAB_DELTA)} Ω`;
    }
    return '';
  },
});
