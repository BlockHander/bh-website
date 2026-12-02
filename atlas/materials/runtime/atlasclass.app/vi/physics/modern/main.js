// Chapter 4: modern physics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : ' ') + Math.abs(x).toFixed(n);
const e = x => { const k = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** k).toFixed(2)} × 10${String(k).replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`; };

startBook({
  no: 4, PAGES, PLATES,
  lookKeys: [],
  buildWorld,
  // the still moment: the fringes mostly built, the red photon just out, the photoelectrons flying, the fragments apart
  state: (clock, reduced) => ({ c: reduced ? 11.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'dual': return `electron ${M.dualN(c)}
photon ${M.PH.lam} nm   E ${f(M.PH_E, 2)} eV`;
      case 'bohr': { const n = M.bohrN(c); return `n = ${n}   r ${e(M.bohrR(n))} m
E ${f(M.lev(n), 2)} eV   2πr = ${n}λ`; }
      case 'spec': { const x = M.specLevel(c); return `mức ${Math.round(x)}   E ${f(M.levE(x), 2)} eV
hf = ΔE:  λ = ${M.HC}/ΔE nm`; }
      case 'bb': { const T = M.bbT(c); return `T ${T.toFixed(0)} K   λmax ${(M.wien(T) * 1e9).toFixed(0)} nm
σT⁴ ${(M.SIGMA * T ** 4 / 1e6).toFixed(1)} MW/m²`; }
      case 'photo': { const fr = M.peF(c), k = M.kmax(fr); return `f ${e(fr)} Hz   hf ${f(M.H_EV * fr, 2)} eV
K_max ${k > 0 ? `${f(k, 2)} eV` : " không có (f < f₀)"}`; }
      case 'comp': return `λ ${M.CO.lam.toFixed(4)} → ${M.CO_LAM2.toFixed(5)} nm
electron ${f(M.CO_KE)} keV tại ${f(M.CO_PHI)}°`;
      case 'nuc': return `phân hạch  Δm ${M.FI_DM.toFixed(4)} u   ${f(M.FI_E, 0)} MeV
nhiệt hạch  Δm ${M.FU_DM.toFixed(4)} u   ${f(M.FU_E)} MeV`;
      case 'dec': { const t = M.decT(c); return `t ${f(t)} h   đếm được ${M.decCount(t)}
N₀e^(−λt) ${f(M.decN(t))}`; }
      case 'types': return "số nucleon và điện tích\nnhư nhau trước và sau";
      default: return '';
    }
  },
});
