// Chapter 7 of Optics: polarization, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'states': { const p = M.phiOf(t(s, 'states')); return `φ ${(p / Math.PI).toFixed(2)}π
${M.stateName(p)}`; }
      case 'malus': { const th = M.malusAngle(t(s, 'malus')); return `θ ${th.toFixed(0)}°   cos² θ ${M.malus(th).toFixed(3)}
melalui keduanya: ${(0.5 * M.malus(th)).toFixed(3)} I₀`; }
      case 'brewster': { const th = M.brTheta(t(s, 'brewster')), r = M.fresnel(th); return `θ ${th.toFixed(1)}°   Brewster ${M.TH_B.toFixed(1)}°
s memantul ${(r.Rs * 100).toFixed(1)}%   p ${(r.Rp * 100).toFixed(1)}%`; }
      case 'plate': { const g = M.gammaOf(t(s, 'plate')); return `Γ ${(g / (2 * Math.PI)).toFixed(3)} λ
kuarsa setebal ${M.thickOf(g).toFixed(1)} µm`; }
      case 'scatter': { const l = M.lamOf(t(s, 'scatter')); return `λ ${l.toFixed(0)} nm
hamburan ${M.rayleighRel(l).toFixed(2)}× sebanyak pada 700 nm`; }
    }
    return '';
  },
});
