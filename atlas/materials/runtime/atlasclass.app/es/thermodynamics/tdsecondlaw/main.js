// Chapter 5 of Thermodynamics: the second law, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 3.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'engine': return `Q̇_H ${M.ENG.QH} MW de entrada   Ẇ ${M.ENG.W} MW de salida
Q̇_L ${M.ENG_QL} MW rechazados   η ${f(M.ENG_ETA * 100, 0)}%`;
      case 'fridge': return `Q̇_L ${M.FR.QL} W   Ẇ ${M.FR.W} W   Q̇_H ${M.FR_QH} W
COP_R ${f(M.COP_R)}   COP_HP ${f(M.COP_HP)}`;
      case 'irrev': return `${M.SLIDE.m} kg a ${M.SLIDE.V} m/s
EC ${f(M.SLIDE_KE)} J → energía interna, para siempre`;
      case 'carnot': {
        const s = M.carAt(M.legOf(c), M.legU(c));
        return `tramo ${M.legOf(c) + 1}: ${M.LEGS[M.legOf(c)].name}
T ${f(s.T, 0)} K   P ${f(s.P, 0)} kPa   v ${f(s.v, 3)} m³/kg`;
      }
      case 'limits': {
        const T = M.limT(c);
        return `T_H ${f(T, 0)} K   T_L ${M.LIM.TL} K
η_máx = 1 − T_L/T_H = ${f(M.etaMax(T) * 100)}%`;
      }
      default: return '';
    }
  },
});
