// Chapter 1 of Thermodynamics: systems and properties, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the piston partway up, the box split, the manometer mid-swing, the cycle on its expansion
  state: (clock, reduced) => ({ c: reduced ? 10.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'kinds': return `封閉:${M.sysRate(c) > 0 ? "Q 進,W 出" : "Q 出,W 進"}
開放:流入質量 = 流出質量   孤立:沒有任何東西穿過`;
      case 'split': return M.blkSplit(c) > 0.5 ? `每一半:m ${f(M.BLK_M / 2, 3)} kg   V ${f(M.BLK.V / 2, 3)} m³
T ${M.BLK.T} K   P ${M.BLK.P} kPa(不變)` : `m ${f(M.BLK_M, 3)} kg   V ${f(M.BLK.V, 3)} m³
T ${M.BLK.T} K   P ${M.BLK.P} kPa`;
      case 'mano': { const P = M.manoP(c); return `P_abs ${f(P)} kPa   P_gage ${f(P - M.PATM)} kPa
h ${f(M.manoH(P) * 100)} cm 水銀柱`; }
      case 'scales': { const C = M.scaleC(c); return `${f(C)} °C = ${f(M.toK(C), 2)} K
${f(M.toF(C))} °F = ${f(M.toR(C), 2)} R`; }
      case 'path': { const [v, P] = M.cycAt(c); return `${M.LEGS[M.cycLeg(c)].name}
P ${f(P, 0)} kPa   v ${f(v, 3)} m³/kg   T ${f(M.Tof(P, v), 0)} K`; }
      default: return '';
    }
  },
});
