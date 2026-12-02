// Chapter 3: work and energy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': { const th = M.penTh(u); return `T ${f(M.penT(th))} J   V ${f(M.penV(th))} J
T + V ${f(M.PEN_E)} J`; }
      case 'work': { const sv = M.sprS(u); return `s ${f(sv, 3)} m   F ${f(M.SPR.k * sv, 1)} N
kerja setakat ini ${f(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2))} J`; }
      case 'ramp': { const sd = M.rampS(u), T = (M.U_W + M.U_F) * sd / M.RAMP.d; return `s ${f(sd)} m   T ${f(T, 1)} J
v ${f(Math.sqrt(2 * T / M.RAMP.m))} m/s`; }
      case 'hoist': return `P_keluar ${f(M.P_OUT / 1000)} kW
P_masuk ${f(M.P_IN / 1000)} kW`;
      case 'paths': { const t = M.pathsT(u); return `t ${f(Math.min(t, M.LINE.T))} s lurus   ${f(Math.min(t, M.CYC.T))} s melengkung
v pada B ${f(M.V_DROP)} m/s`; }
      case 'launch': { const [x, y] = M.lauPos(u); return `y ${f(y)} m
v ${f(M.lauV([x, y]))} m/s`; }
      case 'loop': { const [, y] = M.loopPos(u); return `y ${f(y)} m
v ${f(M.loopV([0, y]))} m/s`; }
    }
    return '';
  },
});
