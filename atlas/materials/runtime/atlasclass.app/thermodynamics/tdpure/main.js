// Chapter 2 of Thermodynamics: pure substances, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const vv = v => v < 0.01 ? v.toFixed(6) : v.toFixed(4);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the water boiling, partway across the dome
  state: (clock, reduced) => ({ c: reduced ? 7.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'heat': { const s = M.heatState(M.heatU(c)); return `P 101.325 kPa   T ${f(s.T, 2)} °C   v ${vv(s.v)} m³/kg\n${s.phase}${s.x === null ? '' : `, x = ${s.x.toFixed(2)}`}`; }
      case 'psat': { const P = M.psatNow(c); return `P ${f(P, 1)} kPa\nwater boils at ${f(M.tsat(P), 1)} °C`; }
      case 'dome': { const i = M.domeIsobar(c), [v, T] = M.isobarAt(i, M.domeU(c)); return `${M.ISOBARS[i].name}   T ${f(T, 1)} °C\nv ${vv(v)} m³/kg`; }
      case 'quality': { const x = M.qualX(c), Q = M.Q2; return `200 kPa, ${Q.T} °C   x ${x.toFixed(2)}\nv ${M.mix(x, Q.vf, Q.vg - Q.vf).toFixed(4)} m³/kg   h ${f(M.mix(x, Q.hf, Q.hfg), 1)} kJ/kg`; }
      case 'z': { const P = M.zP(c); return `steam at 400 °C   P ${f(P, 1)} MPa\nZ ${M.zAt(P).toFixed(3)}`; }
      default: return '';
    }
  },
});
