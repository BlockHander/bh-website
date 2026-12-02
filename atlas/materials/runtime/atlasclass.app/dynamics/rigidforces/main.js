// Chapter 6: planar kinetics of a rigid body, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': { const t = M.raceT(u); return `t ${f(t)} s\nsphere ${f(M.raceS(0, t))} m   disk ${f(M.raceS(1, t))} m   hoop ${f(M.raceS(2, t))} m`; }
      case 'inertia': return `ω middle ${f(M.inW(M.AL_G, u))} rad/s\nω end ${f(M.inW(M.AL_END, u))} rad/s`;
      case 'tip': { const a = M.tipOn(u) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return `a ${f(a)} m/s²\nN rear ${f(nr, 1)} N   N front ${f(M.CAB.m * M.G - nr, 1)} N`; }
      case 'pinned': { const th = M.pinTh(u); return `θ ${f(th * 180 / Math.PI, 1)}°   ω ${f(M.pinW(th))} rad/s\npin ${f(Math.hypot(M.pinAn(th), M.pinAt(th)))} N`; }
      case 'incline': { const t = M.dkT(u); return `v_G ${f(M.A_DK * t)} m/s   a_G ${f(M.A_DK)} m/s²\nF ${f(M.F_DK)} N`; }
      case 'strike': return u < M.HIT_U ? `ball ${f(M.HIT.v)} m/s\nH_O ${f(M.H_HIT)} kg·m²/s` : `θ ${f(M.strikeTh(u) * 180 / Math.PI, 1)}°\nH_O just after ${f(M.H_HIT)} kg·m²/s`;
    }
    return '';
  },
});
