// Chapter 2: protein function (binding oxygen), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f2 = x => x.toFixed(2), pc = x => `${Math.round(x * 100)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment (reduced motion): half-way up the curves, three O₂ bound and the dimers turned
  state: (clock, reduced) => ({ c: reduced ? 7.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'kd': { const L = M.kdL(c); return `[L] ${L.toFixed(1)} µM   Kd ${M.KD.Kd} µM
θ = ${f2(M.theta(L, M.KD.Kd))}`; }
      case 'curves': { const p = M.pNow(c); return `pO₂ ${Math.round(p)} torr
मायोग्लोबिन ${pc(M.thMb(p))}   हीमोग्लोबिन ${pc(M.thHb(p))}`; }
      case 'tr': return `O₂ बंधित ${LIVE.bound} / 4
${M.rState(c) > 0.5 ? "R अवस्था: उच्च बंधुता" : "T अवस्था: निम्न बंधुता"}`;
      case 'hill': return `nH: मायोग्लोबिन 1, हीमोग्लोबिन ${M.O2.n}`;
      case 'bohr': { const pH = M.pHNow(c); return `pH ${f2(pH)}   P50 ${M.p50pH(pH).toFixed(1)} torr
${M.O2.tissue} torr पर θ ${pc(M.thHb(M.O2.tissue, M.p50pH(pH)))}`; }
    }
    return '';
  },
});
