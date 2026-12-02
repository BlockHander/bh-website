// Chapter 5: operational amplifiers, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const bits = n => M.bitsOf(n).slice().reverse().join('');

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': case 'inverting': return `v_s ${f(M.vsT(c))} V
v_o ${f(M.G_INV * M.vsT(c))} V   độ lợi ${f(M.G_INV, 0)}`;
      case 'opamp': { const v = M.vd1(c); return `v_d ${f(v * 1e6, 1)} µV
v_o ${f(M.vOut(v))} V${Math.abs(v) > M.VD_LIN ? '   saturated' : ''}`; }
      case 'ideal': return `v₊ = v₋ = v_s ${f(M.vsT(c))} V
v_o ${f(M.vsT(c))} V`;
      case 'summing': { const n = M.code(c); return `mã ${bits(n)} (${n})
v_o ${f(M.CODES[n])} V`; }
      case 'noninv': { const v = M.NON_IN * M.vsT(c); return `v_s ${f(v)} V
v_o ${f(M.G_NON * v)} V   độ lợi ${f(M.G_NON, 0)}`; }
      case 'difference': { const d = M.dd6(c); return `chung ${f(M.cm6(c))} V   v₂ − v₁ ${f(d, 3)} V
v_o ${f(M.DIF.R2 / M.DIF.R1 * d)} V`; }
      case 'saturation': { const a = M.amp7(c); return `đỉnh đầu vào ${f(a)} V   yêu cầu ${f(Math.abs(M.G_INV) * a, 1)} V
đỉnh đầu ra ${f(Math.min(Math.abs(M.G_INV) * a, M.VCC), 1)} V`; }
    }
    return '';
  },
});
