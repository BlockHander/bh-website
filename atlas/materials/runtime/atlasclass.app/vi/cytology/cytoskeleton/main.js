// Chapter 5: the cytoskeleton, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the microtubule growing with its cap, kinesin mid-step
  state: (clock, reduced) => ({ c: reduced ? 14 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'fil': return "actin 7 nm   sợi trung gian 10 nm\nvi ống 25 nm";
      case 'tread': return `Cc⁺ ${f(M.CC_PLUS)} µM   Cc⁻ ${f(M.CC_MINUS)} µM
chạy băng chuyền ở ${f(M.C_TREAD)} µM`;
      case 'dyn': { const u = M.phase(c, M.DYN.run); return `chiều dài ${f(M.lengthAt(u))} µm
${M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : "đã biến mất; một vi ống mới bắt đầu"}`; }
      case 'kin': return `bước ${M.kinStepAt(c) % 8 + 1}: 8 nm, 1 ATP
${M.STEPS_S} bước/s với ${M.KIN.speed} µm/s`;
      case 'cil': return `trục sợi 9 + 2
${M.phase(c, M.CIL.run) < 0.4 ? "nhịp đẩy" : "nhịp hồi phục"}`;
    }
    return '';
  },
});
