// Chapter 3 of Statics: moments and equivalent systems, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const v = a => `(${a.map(c => f(c, 0)).join(', ')})`;

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 3.5,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wrench': { const w = M.wrenchAt(t(s, 'wrench')); return `F ${M.WR.F} N pada ${f(w.th, 0)}° terhadap gagang
d ${f(w.d, 3)} m   M ${f(w.M)} N·m`; }
      case 'varignon': return `xFy ${f(M.VAR.MFy, 0)}   −yFx ${f(M.VAR.MFx, 0)} N·m
MO ${f(M.VAR.M, 0)} N·m (berlawanan arah jarum jam)`;
      case 'cross': return `r ${v(M.CR.r.map(c => c * 10))}/10 m   F ${v(M.CR.F)} N
MO ${v(M.CR.M)} N·m`;
      case 'axis': return `r × F ${v(M.AX.MO)} N·m
terhadap garis engsel ${f(M.AX.Ma, 0)} N·m`;
      case 'couple': return `F ${M.CPL.F} N masing-masing, d ${M.CPL.D} m
M ${f(M.CPL.M)} N·m, di mana pun tangan berada`;
      case 'equiv': return `FR ${f(M.EQ.FR, 0)} kN   MO ${f(M.EQ.MO, 0)} kN·m
satu gaya pada ${f(M.EQ.d, 3)} m`;
      case 'distributed': return `w0 ${M.DL.w0} kN/m sepanjang ${M.DL.L} m
FR ${f(M.DL.F)} kN pada x̄ ${f(M.DL.xbar, 0)} m`;
    }
    return '';
  },
});
