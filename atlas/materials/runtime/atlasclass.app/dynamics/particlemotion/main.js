// Chapter 1: kinematics of a particle, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // one clock; each scene takes its own fraction of its own run (model.js phase), or its chosen still when reduced
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': { const th = 2 * Math.PI * u, [x, y] = M.opos(th); return `θ ${f(th)} rad\nr (${f(x)}, ${f(y)})`; }
      case 'rect': { const t = M.t1(u); return `t ${f(t)} s   s ${f(M.s1(t), 1)} m\nv ${f(M.v1(t), 1)} m/s   a ${f(M.a1(t), 1)} m/s²`; }
      case 'brake': { const t = M.tb(u); return `t ${f(Math.min(t, M.T_STOP))} s   s ${f(M.bs(t), 1)} m\nv ${f(M.bv(t), 1)} m/s`; }
      case 'erratic': { const t = M.te(u); return `t ${f(t, 1)} s   v ${f(M.ve(t), 1)} m/s\ns ${f(M.se(t), 0)} m   a ${f(M.ae(t), 0)} m/s²`; }
      case 'proj': { const t = M.tp(u); return `t ${f(t)} s   (${f(M.px(t), 1)}, ${f(M.py(t), 1)}) m\nvₓ ${f(M.VX0, 1)}   v_y ${f(M.pvy(t), 1)} m/s`; }
      case 'nt': return `v ${f(M.ntV(u))} m/s\naₜ ${f(M.ntAt(u))}   aₙ ${f(M.ntAn(u))} m/s²`;
      case 'polar': { const q = M.poRates(u); return `r ${f(q.r)} m   ṙ ${f(q.rd)} m/s\na_r ${f(q.ar)}   a_θ ${f(q.ath)} m/s²`; }
      case 'pulley': { const a = M.puA(u); return `A down ${f(a)} m\nB down ${f(M.puB(u))} m`; }
      case 'rel': return `v_B/A ⟨${M.VBA[0]}, ${M.VBA[1]}⟩ m/s\n|v_B/A| ${M.VBA_MAG} m/s`;
    }
    return '';
  },
});
