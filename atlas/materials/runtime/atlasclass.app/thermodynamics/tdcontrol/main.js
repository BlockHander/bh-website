// Chapter 4 of Thermodynamics: control volumes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 3.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'turbine': return `ṁ ${M.TURB.m} kg/s   h₁ ${M.T_IN.h} → h₂ ${f(M.H2)} kJ/kg\nẆ_out ${f(M.POWER, 2)} MW`;
      case 'mass': return `ṁ ${f(M.MDOT, 3)} kg/s in both pipes\nV₁ ${f(M.PIPE.V1)} m/s   V₂ ${f(M.V2)} m/s`;
      case 'flow': return `w_flow = Pv\nair at ${M.FW.T} K: ${f(M.FLOWWORK)} kJ/kg`;
      case 'nozzle': return `T ${M.NOZ.T1} → ${f(M.NOZ_T2)} K\nV ${M.NOZ.V1} → ${M.NOZ.V2} m/s`;
      case 'valve': return `${M.THR.P1} → ${M.THR.P2} kPa   h ${M.THR_H} kJ/kg\nT ${f(M.THR_T1)} → ${f(M.THR_T2)} °C   x₂ ${f(M.THR_X, 3)}`;
      case 'mixer': return `${M.MIX.mc} kg/s at ${M.MIX.Tc} °C + ${f(M.MIX_MH, 2)} kg/s at ${M.MIX.Th} °C\n= ${f(M.MIX_M3, 2)} kg/s at ${M.MIX.T3} °C`;
      default: return '';
    }
  },
});
