// Chapter 6: dimensional analysis and pipe flow, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const big = x => Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'reynolds': { const re = M.dyeRe(u); return `Re ${big(re)}   V ${f(M.dyeV(re) * 100, 1)} cm/s
${M.regime(re)} `; }
      case 'pi': return `${M.PI.vars} 個の変数 − ${M.PI.dims} 個の次元
= ${M.piGroups()} 個の群 `;
      case 'model': return `Fr ${f(M.Fr(M.SHIP.V, M.SHIP.L), 3)} 両方
模型 ${f(M.modelVFr(), 2)} m/s `;
      case 'entrance': return `Re ${M.ENT.Re}
ℓ_e ${M.entLam(M.ENT.Re)} D `;
      case 'poiseuille': { const V = M.poiVAt(u); return `V ${f(V, 2)} m/s   u_max ${f(2 * V, 2)} m/s
Re ${f(M.poiRe({ ...M.POI, V }), 1)}   f ${f(64 / M.poiRe({ ...M.POI, V }), 2)} `; }
      case 'turbulent': return `Re ${big(M.turbRe())}   f ${f(M.turbF(), 4)}
h_L ${f(M.turbHL(), 2)} m(${M.TURB.L} m あたり) `;
      case 'moody': { const re = M.moodyRe(u); return `Re ${big(re)}
f ${f(M.colebrook(re, 1e-3), 4)} (ε/D 0.001) `; }
      case 'minor': return `摩擦 ${f(M.minorMajor(), 2)} m   継手 ${f(M.minorMinor(), 2)} m
合計 ${f(M.minorTotal(), 2)} m `;
    }
    return '';
  },
});
