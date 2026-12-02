// Chapter 5 of Modern Physics: the atom, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the alphas past the nucleus, the photon on its way out of the atom
  state: (clock, reduced) => ({ c: reduced ? 7.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'rutherford': return `α ${M.RU.K} MeV pada emas, Z = ${M.RU.Z}
pendekatan terdekat secara bersemuka ${M.D_HEAD.toFixed(1)} fm`;
      case 'spectra': { const j = M.spIndex(c); return M.SERIES.map(s => `${s.name} ${s.ns[j]}→${s.lo}: ${M.lineNm(s.lo, s.ns[j]).toFixed(1)} nm`).join('\n'); }
      case 'bohr': { const n = M.boU(c) > M.BO.jump ? 2 : 3; return `n = ${n}   E ${M.En(n).toFixed(2)} eV
r ${M.rn(n).toFixed(3)} nm`; }
      case 'franck': { const v = M.fhV(c); return `V ${v.toFixed(1)} V
${Math.floor(v / M.FH.ex)} × 4.9 eV dilepaskan`; }
      case 'waves': return `n = ${M.dbN(c)} panjang gelombang mengelilingi
54 eV: λ = ${M.DG_L.toFixed(3)} nm`;
      default: return '';
    }
  },
});
