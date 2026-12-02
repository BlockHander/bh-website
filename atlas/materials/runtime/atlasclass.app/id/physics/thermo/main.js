// Chapter 1 of AP Physics 2: thermodynamics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10${[...String(e)].map(d => SUP[d]).join('')}`; };

startBook({
  no: 1, PAGES, PLATES,
  lookKeys: [],
  buildWorld,
  // the still moment: the piston halfway up, the warm curve past 300 K, the blocks closing, the gas half spread
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'kin': return `T ${M.KIN.T} K   v_rms ${f(M.V_KIN, 0)} m/s
satu pantulan tegak lurus: Δp = ${sci(M.DP_KIN)} kg·m/s`;
      case 'mb': { const T = M.mbT(c); return `T ${f(T, 0)} K   v_rms ${f(M.vrms(T), 0)} m/s
K_rata ${sci(M.kAvg(T))} J`; }
      case 'law': { const T = M.lawT(c); return `T ${f(T, 0)} °C = ${f(T + M.K0, 0)} K   P ${f(M.lawP(T) / 1000)} kPa
V ${f(M.LAW.V)} L   n ${f(M.LAW.n, 3)} mol`; }
      case 'equil': return `A ${f(M.tA(c))} °C   B ${f(M.tB(c))} °C
${M.tA(c) - M.tB(c) > 0.5 ? "kalor bersih A → B" : "kesetimbangan: tidak ada kalor bersih"}`;
      case 'piston': { const v = M.pistV(c); return `P ${f(M.PIST.P / 1000, 0)} kPa   V ${f(v)} L   T ${f(M.pistT(c), 0)} K
Q ${f(M.pistQ(v), 0)} J   W ${f(M.pistW(v), 0)} J   ΔU ${f(M.pistDU(v), 0)} J`; }
      case 'pv': { const p = M.PROC[M.pvStage(c)], u = M.pvU(c), [V, P] = M.pvAt(p, u); return `${p.name}   P ${f(P, 0)} kPa   V ${f(V)} L
W ${f(M.pvWork(p, u), 0)} J   (seluruhnya: ${f(p.W, 0)} J)`; }
      case 'cond': { const Q = M.heatQ(c); return `Q ${f(Q / 1000, 2)} kJ   air ΔT ${f(M.heatDT(Q, 'water'))} K   aluminium ΔT ${f(M.heatDT(Q, 'aluminum'))} K
batang tembaga Q/Δt ${f(M.ROD_RATE)} W`; }
      case 'entropy': { const n = M.entLeft(c); return `kiri ${n}   kanan ${M.ENT.n - n}
entropi naik, lalu tetap pada nilai maksimumnya`; }
      default: return '';
    }
  },
});
