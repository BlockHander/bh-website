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
      case 'reynolds': { const re = M.dyeRe(u); return `Re ${big(re)}   V ${f(M.dyeV(re) * 100, 1)} cm/s\n${M.regime(re)}`; }
      case 'pi': return `${M.PI.vars} variables − ${M.PI.dims} dimensions\n= ${M.piGroups()} groups`;
      case 'model': return `Fr ${f(M.Fr(M.SHIP.V, M.SHIP.L), 3)} both\nmodel ${f(M.modelVFr(), 2)} m/s`;
      case 'entrance': return `Re ${M.ENT.Re}\nℓ_e ${M.entLam(M.ENT.Re)} D`;
      case 'poiseuille': { const V = M.poiVAt(u); return `V ${f(V, 2)} m/s   u_max ${f(2 * V, 2)} m/s\nRe ${f(M.poiRe({ ...M.POI, V }), 1)}   f ${f(64 / M.poiRe({ ...M.POI, V }), 2)}`; }
      case 'turbulent': return `Re ${big(M.turbRe())}   f ${f(M.turbF(), 4)}\nh_L ${f(M.turbHL(), 2)} m per ${M.TURB.L} m`;
      case 'moody': { const re = M.moodyRe(u); return `Re ${big(re)}\nf ${f(M.colebrook(re, 1e-3), 4)} (ε/D 0.001)`; }
      case 'minor': return `friction ${f(M.minorMajor(), 2)} m   fittings ${f(M.minorMinor(), 2)} m\ntotal ${f(M.minorTotal(), 2)} m`;
    }
    return '';
  },
});
