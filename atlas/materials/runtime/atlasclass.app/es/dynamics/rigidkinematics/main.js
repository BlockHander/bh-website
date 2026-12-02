// Chapter 5: planar kinematics of a rigid body, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': return `v_G ${f(M.WH.v)} m/s   ω ${f(M.W_WH)} rad/s
v_sup ${f(M.V_TOP)} m/s`;
      case 'spin': { const w = M.fw(M.fwT(u)); return `ω ${f(w.w)} rad/s   α ${f(w.al)} rad/s²
θ ${f(w.th)} rad`; }
      case 'gears': return `ω_A ${f(M.GR.wA, 0)}   ω_B ${f(M.W_B, 0)} rad/s
v ${f(M.V_PITCH)} m/s en los dientes`;
      case 'crank': { const c = M.crank(M.scTh(u)); return `θ ${f(((M.scTh(u) * 180 / Math.PI) % 360), 0)}°   ω_AB ${f(c.wAB)} rad/s
v_B ${f(c.vB)} m/s`; }
      case 'ladder': { const th = M.ldTh(u), vb = M.ldVB(u), w = vb / (M.LD.L * Math.sin(th)); return `θ ${f(th * 180 / Math.PI, 1)}°   ω ${f(w)} rad/s
v_A ${f(Math.abs(w) * M.LD.L * Math.cos(th))} m/s`; }
      case 'crankacc': { const c = M.crank(M.scTh(u)); return `θ ${f(((M.scTh(u) * 180 / Math.PI) % 360), 0)}°   α_AB ${f(c.aAB, 1)} rad/s²
a_B ${f(c.aB)} m/s²`; }
      case 'roll': { const v = M.rlV(M.rlT(u)); return `v_G ${f(v)} m/s   a_G ${f(M.RL.a)} m/s²
a_contacto ${f(v * v / M.RL.r)} m/s² hacia arriba`; }
    }
    return '';
  },
});
