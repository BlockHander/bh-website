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
      case 'fil': return "액틴 7 nm   중간 필라멘트 10 nm\n미세소관 25 nm";
      case 'tread': return `Cc⁺ ${f(M.CC_PLUS)} µM   Cc⁻ ${f(M.CC_MINUS)} µM
${f(M.C_TREAD)} µM에서 트레드밀링`;
      case 'dyn': { const u = M.phase(c, M.DYN.run); return `길이 ${f(M.lengthAt(u))} µm
${M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : "사라짐. 새 것이 시작된다"}`; }
      case 'kin': return `${M.kinStepAt(c) % 8 + 1}걸음째: 8 nm, ATP 1개
${M.STEPS_S}걸음/초, ${M.KIN.speed} µm/s`;
      case 'cil': return `9 + 2 축사
${M.phase(c, M.CIL.run) < 0.4 ? "힘 행정" : "회복 행정"}`;
    }
    return '';
  },
});
