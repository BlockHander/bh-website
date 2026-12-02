// Chapter 4 of Modern Physics: light as particles, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: photoelectrons flying, the Compton photon on its way out, the pair spiralling apart
  state: (clock, reduced) => ({ c: reduced ? 5.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'blackbody': { const T = M.bbT(c); return `T ${T.toFixed(0)} K   λmax ${M.peakUm(T).toFixed(3)} μm
σT⁴ ${(M.SIGMA * T ** 4 / 1e6).toFixed(1)} MW/m²`; }
      case 'photo': { const f = M.peF(c), k = M.kmax(f); return `hf ${(M.H_EV * f).toFixed(2)} eV   φ ${M.NA.phi} eV
${k > 0 ? `Kmax ${k.toFixed(2)} eV` : "không có electron"}`; }
      case 'xray': { const kv = M.xrV(c); return `V ${kv.toFixed(1)} kV
λmin ${(M.lmin(kv) * 1000).toFixed(1)} pm`; }
      case 'compton': { const a = M.coAngle(c); return `θ ${a}°   Δλ ${M.dLam(a).toFixed(2)} pm
λ′ ${(M.EX4.lam + M.dLam(a)).toFixed(2)} pm`; }
      case 'pair': return M.ppU(c) < M.PP.ann ? `γ ${M.EX5.E.toFixed(2)} MeV → e⁻ + e⁺
động năng chia sẻ ${M.EX5_K.toFixed(3)} MeV` : `e⁺ + e⁻ → γ + γ
mỗi photon ${M.ANN_E.toFixed(0)} keV`;
      default: return '';
    }
  },
});
