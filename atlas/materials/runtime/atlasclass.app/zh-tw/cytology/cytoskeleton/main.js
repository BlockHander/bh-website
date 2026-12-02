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
      case 'fil': return "肌動蛋白 7 nm   中間絲 10 nm\n微管 25 nm";
      case 'tread': return `Cc⁺ ${f(M.CC_PLUS)} µM   Cc⁻ ${f(M.CC_MINUS)} µM
在 ${f(M.C_TREAD)} µM 時踏車`;
      case 'dyn': { const u = M.phase(c, M.DYN.run); return `長度 ${f(M.lengthAt(u))} µm
${M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : "消失了；新的一條開始生長"}`; }
      case 'kin': return `第 ${M.kinStepAt(c) % 8 + 1} 步：8 nm，1 個 ATP
每秒 ${M.STEPS_S} 步，速度 ${M.KIN.speed} µm/s`;
      case 'cil': return `9 + 2 軸絲
${M.phase(c, M.CIL.run) < 0.4 ? "動力衝程" : "恢復衝程"}`;
    }
    return '';
  },
});
