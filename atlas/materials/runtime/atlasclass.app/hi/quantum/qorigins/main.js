// Chapter 1 of quantum mechanics: the quantum idea, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const e = x => { const k = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** k).toFixed(2)} × 10${String(k).replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`; };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the fringes mostly built, the blackbody near its hottest, a photoelectron flying, the packet squeezed
  state: (clock, reduced) => ({ c: reduced ? 12.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'slits': return `इलेक्ट्रॉन ${M.dualN(c)}
λ ${M.SL_LAM.toFixed(4)} nm   Δy ${M.SL_DY.toFixed(1)} μm`;
      case 'bb': { const T = M.bbT(c); return `T ${T.toFixed(0)} K   λmax ${(M.WIEN / T * 1e9).toFixed(0)} nm
चिरसम्मत: प्रति विधा kT`; }
      case 'photo': { const fr = M.peF(c), k = M.kmax(fr); return `f ${e(fr)} Hz   hf ${(M.H_EV * fr).toFixed(2)} eV
K_max ${k > 0 ? `${k.toFixed(2)} eV` : "कोई नहीं (f < f₀)"}`; }
      case 'dg': return `θ ${M.dgTh(c).toFixed(0)}°   λ ${M.DG_LAM.toFixed(3)} nm
d sin θ ${(M.DG.d * Math.sin(M.dgTh(c) * Math.PI / 180)).toFixed(3)} nm`;
      case 'packet': { const s = M.pkS(c); return `σx ${s.toFixed(2)}   σk ${M.pkSk(s).toFixed(2)}
σx·σk = ${(s * M.pkSk(s)).toFixed(2)}`; }
      default: return '';
    }
  },
});
