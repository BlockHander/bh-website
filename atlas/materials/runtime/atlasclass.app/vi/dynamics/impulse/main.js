// Chapter 4: impulse and momentum, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': { const t = M.batT(u); return `F ${f(M.batF(t) / 1000, 1)} kN   J ${f(M.batJ(t))} N·s
v ${f(M.batV(t), 1)} m/s
`; }
      case 'crate': { const t = M.crT(u); return `t ${f(t)} s   P ${f(M.CR.k * t, 0)} N
v ${f(M.crV(t))} m/s
`; }
      case 'couple': { const after = u >= M.TC; return `v₁ ${f(after ? M.V_CPL : M.CPL.u1, 3)}   v₂ ${f(after ? M.V_CPL : 0, 3)} m/s
L ${M.CPL.m1 * M.CPL.u1} kg·m/s
`; }
      case 'central': { const after = u >= 0.45; return `v_A ${f(after ? M.CI_OUT.v1 : M.CI.uA)}   v_B ${f(after ? M.CI_OUT.v2 : 0)} m/s
e ${M.CI.e}
`; }
      case 'oblique': { const after = u >= 0.42; return `|v_A| ${f(after ? M.VA_OB : M.OB.u, 3)}   |v_B| ${f(after ? M.VB_OB : 0, 3)} m/s
e ${M.OB.e}
`; }
      case 'string': { const r = M.stR(u); return `r ${f(r, 3)} m   v ${f(M.H_ST / (M.ST.m * r))} m/s
H_O ${f(M.H_ST)} kg·m²/s
`; }
      case 'rocket': { const fr = M.rkF(u); return `khối lượng ${f(M.rkM(fr) * 100, 0)}%
v ${f(M.rkV(fr), 0)} m/s
`; }
    }
    return '';
  },
});
