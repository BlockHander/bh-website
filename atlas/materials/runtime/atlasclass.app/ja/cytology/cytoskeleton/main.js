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
      case 'fil': return "アクチン 7 nm   中間径 10 nm\n微小管 25 nm";
      case 'tread': return `Cc⁺ ${f(M.CC_PLUS)} µM   Cc⁻ ${f(M.CC_MINUS)} µM
${f(M.C_TREAD)} µMでトレッドミル`;
      case 'dyn': { const u = M.phase(c, M.DYN.run); return `長さ ${f(M.lengthAt(u))} µm
${M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : "消えた。新しいものが始まる"}`; }
      case 'kin': return `歩み ${M.kinStepAt(c) % 8 + 1}：8 nm、ATP 1個
${M.KIN.speed} µm/sで毎秒${M.STEPS_S}歩`;
      case 'cil': return `9 + 2構造の軸糸
${M.phase(c, M.CIL.run) < 0.4 ? "有効打" : "回復打"}`;
    }
    return '';
  },
});
