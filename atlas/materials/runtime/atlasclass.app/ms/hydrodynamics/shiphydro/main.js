// Chapter 3: bodies in water, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wake': return `V ${M.KELVIN.V} m/s   λ ${f(M.KELVIN.L, 1)} m
baji ±${f(M.KELVIN.half * 180 / Math.PI, 1)}°`;
      case 'hull': { const V = M.hullV(M.T(s, 'hull')); return `V ${f(V)} m/s   Fn ${f(M.froudeN(V), 3)}
gelombang ${f(M.waveLen(V), 1)} m = ${f(M.waveLen(V) / M.HULL.L)} L`; }
      case 'resist': { const V = M.resistV(M.T(s, 'resist')), Re = M.reynolds(V, M.SHIP.L); return `V ${f(V)} m/s   C_F ${f(M.ittc(Re), 5)}
R_F ${f(M.friction(V), 0)} N`; }
      case 'scale': return `Fn ${f(M.MODEL.Fn, 3)} kedua-duanya
nisbah Re ${f(M.MODEL.reRatio, 0)}×`;
      case 'cav': { const sg = M.sigmaAt(M.T(s, 'cav')); return `σ ${f(sg)}   puncak −C_p ${f(M.CP_PEAK)}
${sg < M.CP_PEAK ? 'cavitating' : "tiada kavitasi"}`; }
    }
    return '';
  },
});
