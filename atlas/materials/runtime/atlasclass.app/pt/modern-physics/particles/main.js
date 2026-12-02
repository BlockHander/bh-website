// Chapter 7 of Modern Physics: particles and the cosmos, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the neutron just decayed, the W on its way, the galaxies spread
  state: (clock, reduced) => ({ c: reduced ? 6.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'model': { const k = M.smIndex(c); return `${M.QUARKS[k][1]} ${M.QUARKS[k][2]}\n${M.LEPTONS[k][1].replace(/<[^>]+>/g, '')} ${M.LEPTONS[k][2]}`; }
      case 'conserve': return M.coU(c) < M.CO.hit ? "n em repouso\ncarga 0, B 1, L 0" : `p + e⁻ + ν̄ₑ, Q ${M.N_Q.toFixed(3)} MeV
carga 0, B 1, L 0`;
      case 'weak': return M.wkU(c) < M.WK.hit ? "udd: nêutron" : `uud: próton
alcance do W⁻ ${M.RANGE_W.toFixed(4)} fm`;
      case 'gravity': return `Relógio do GPS: +${M.GPS_GR.toFixed(1)} − ${(-M.GPS_SR).toFixed(1)}
= +${M.GPS_NET.toFixed(1)} μs por dia`;
      case 'cosmos': return `fator de escala ${M.csA(c).toFixed(2)}
H₀ ${M.H0} km/s/Mpc`;
      default: return '';
    }
  },
});
