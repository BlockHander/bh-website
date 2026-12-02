// Chapter 3 of Thermodynamics: energy and the first law, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the air partway through its heating, the second expansion being run
  state: (clock, reduced) => ({ c: reduced ? 8.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'piston': { const T = M.pistT(c); return `T ${f(T, 0)} K   V ${f(M.pistV(T), 4)} m³   P ${M.PIST.P} kPa
Q ${f(M.pistQ(T))} kJ − W ${f(M.pistW(T))} kJ = ΔU ${f(M.pistDU(T))} kJ`; }
      case 'forms': return `KE ${f(M.KE, 2)} kJ   PE ${f(M.PE, 2)} kJ
ΔU (10 K lebih hangat) ${f(M.DU_W)} kJ`;
      case 'tank': return `masuk: ${M.W_ELEC} + ${M.W_SHAFT} kJ kerja   keluar: ${M.TANK.Qout} kJ kalor
ΔU ${M.DU_TANK} kJ dalam 10 menit`;
      case 'bw': { const p = M.POLY[M.bwStage(c)], u = M.bwU(c), V = M.BW.V1 + (M.BW.V2 - M.BW.V1) * u; return `n = ${p.n}   V ${f(V, 3)} m³   P ${f(p.P(V))} kPa
W_b ${f(M.bwWork(p, u))} kJ (seluruhnya: ${f(p.W)} kJ)`; }
      case 'cv': { const T = M.pistT(c), u = (T - 300) / 200; return `keduanya pada ${f(T, 0)} K
Q_v ${f(u * M.QV)} kJ   Q_p ${f(u * M.QP)} kJ`; }
      default: return '';
    }
  },
});
