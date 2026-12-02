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
      case 'conserve': return M.coU(c) < M.CO.hit ? "विरामावस्था में n\nआवेश 0, B 1, L 0" : `p + e⁻ + ν̄ₑ, Q ${M.N_Q.toFixed(3)} MeV
आवेश 0, B 1, L 0`;
      case 'weak': return M.wkU(c) < M.WK.hit ? "udd: न्यूट्रॉन" : `uud: प्रोटॉन
W⁻ परास ${M.RANGE_W.toFixed(4)} fm`;
      case 'gravity': return `GPS घड़ी: +${M.GPS_GR.toFixed(1)} − ${(-M.GPS_SR).toFixed(1)}
= +${M.GPS_NET.toFixed(1)} μs प्रतिदिन`;
      case 'cosmos': return `पैमाना गुणक ${M.csA(c).toFixed(2)}
H₀ ${M.H0} km/s/Mpc`;
      default: return '';
    }
  },
});
