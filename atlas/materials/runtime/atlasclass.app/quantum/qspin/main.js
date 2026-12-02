// Chapter 7 of quantum mechanics: spin and entanglement, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: both spots half filled, atoms past the second magnet, Bob's analyzer at about 60°
  state: (clock, reduced) => ({ c: reduced ? 6.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'sg': return `atoms ${M.sgCount(c)}\nSz = ±ħ/2 only`;
      case 'seq': return 'z up → +x → z: ½ up, ½ down\nSx and Sz do not commute';
      case 'bloch': return `θ ${M.BLOCH.th}°   φ ${(M.blochPhi(c) * 180 / Math.PI).toFixed(0)}°\nP(↑) ${M.P_UP.toFixed(2)}`;
      case 'pair': { const x = M.pairS(c); return `x₁ = x₂ = ${x.toFixed(2)}L\nbosons ${M.pairD(x, x, 1).toFixed(2)}   fermions ${M.pairD(x, x, -1).toFixed(2)}`; }
      case 'bell': { const d = M.bobDeg(c); return `θ ${d.toFixed(0)}°   E ${M.E_Q(d).toFixed(2)}\nCHSH S = 2√2 > 2`; }
      default: return '';
    }
  },
});
