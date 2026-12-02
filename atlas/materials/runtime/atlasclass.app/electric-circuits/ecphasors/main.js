// Chapter 8: sinusoids and phasors, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const ang = (z, n = 1) => `${f(M.abs(z), 2)}∠${f(M.deg(M.arg(z)), n)}°`;

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': case 'sinusoid': { const t = M.scrollM(c); return `t ${f(t)} ms   angle ${f(M.deg(M.thM(c)) % 360, 0)}°\nv ${f(M.vMains(t), 1)} V`; }
      case 'rms': { const t = M.scrollM(c); return `p ${f(M.pLamp(t), 1)} W\naverage ${f(M.P_LAMP, 0)} W`; }
      case 'phasors': { const t = M.scrollW(c); return `3 cos ωt + 4 sin ωt\n= ${f(M.at(M.SUM, t))}`; }
      case 'impedance': return `Z_R ${PART()}`;
      case 'analysis': return `I ${ang(M.I5)} A\nV_R ${ang(M.VR5)} V   V_L ${ang(M.VL5)} V`;
      case 'power': { const t = M.scrollW(c); return `p ${f(M.p6(t), 1)} W\nP ${f(M.P_AVG, 0)} W   Q ${f(M.Q, 0)} var   pf ${f(M.PF)}`; }
      case 'pfc': { const I = M.iSrc(M.pfK(c)); return `C fitted ${f(M.pfK(c) * 100, 0)}%\nI_source ${ang(I)} A   pf ${f(Math.cos(M.arg(I)))}`; }
    }
    return '';
  },
});
function PART() { return `${M.PART.R} Ω   Z_L j${f(M.Z_L[1], 0)} Ω   Z_C −j${f(-M.Z_C[1], 0)} Ω`; }
