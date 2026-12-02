// Chapter 5 of Statics: trusses, frames and machines, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const st = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v, 2)} T` : `${f(-v, 2)} C`;

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const A = M.SOL_A;
    switch (page.scene) {
      case 'truss': return M.trussAt(t(s, 'truss')).load > 0.5 ? `U1U2 ${st(A.F.U1U2)}   L1L2 ${st(A.F.L1L2)} kN
反力各 ${f(A.R0, 0)} kN` : "未受載重\n每根桿件都是 0";
      case 'joints': return `L0：反力 ${f(M.J0.R, 0)} kN
L0U1 ${st(M.J0.L0U1)}   L0L1 ${st(M.J0.L0L1)} kN`;
      case 'zero': return `L2 處 40 kN
零力桿：${M.ZEROS_B.join(', ')}`;
      case 'sections': return `U1U2 ${st(M.SEC.U1U2)}   L1L2 ${st(M.SEC.L1L2)}
U1L2 ${st(M.SEC.U1L2)} kN`;
      case 'pliers': { const q = M.squeezeAt(t(s, 'pliers')); return `手各 ${f(M.PLI.F * q, 0)} N
夾力 ${f(M.PLI.grip * q, 0)} N   銷 ${f(M.PLI.pin * q, 0)} N`; }
    }
    return '';
  },
});
