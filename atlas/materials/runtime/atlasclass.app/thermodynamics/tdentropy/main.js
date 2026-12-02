// Chapter 6 of Thermodynamics: entropy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 6.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'transfer': { const F = M.xferF(c); return `Q ${(M.XFER.Q * F).toFixed(0)} kJ from ${M.XFER.TH} K to ${M.XFER.TL} K\nΔS ${f(M.DS_H * F, 3)} + ${f(M.DS_L * F, 3)} = S_gen ${f(M.S_GEN * F, 3)} kJ/K`; }
      case 'boil': { const x = M.boilX(c); return `1 atm, ${M.B1.T} °C   x ${x.toFixed(2)}\ns ${f(M.B1.sf + x * M.B1.sfg, 4)} kJ/(kg·K)   q ${(M.B1.hfg * x).toFixed(0)} kJ/kg`; }
      case 'ts': { const [s, T] = M.ctAt(c); return `T ${T.toFixed(0)} K   s − s₁ ${f(s, 4)} kJ/(kg·K)\nq_H ${f(M.CT_QH, 2)}   q_L ${f(M.CT_QL, 2)}   w ${f(M.CT_W, 2)} kJ/kg`; }
      case 'gas': { const st = M.gsAt(c); return `T ${st.T.toFixed(0)} K   P ${st.P.toFixed(0)} kPa\ns − s₁ ${f(st.s, 4)} kJ/(kg·K)`; }
      case 'isen': { const P = M.isP(c); return `P ${P.toFixed(0)} kPa   T ${M.isT(P).toFixed(1)} K\nv ${f(M.isV(P), 3)} m³/kg   s constant`; }
      case 'eff': return `w_s ${f(M.IS_W, 1)}   w_a ${f(M.EFF_WA, 1)} kJ/kg\nT₂s ${f(M.IS_T2, 1)} K   T₂a ${f(M.EFF_T2, 1)} K`;
      default: return '';
    }
  },
});
