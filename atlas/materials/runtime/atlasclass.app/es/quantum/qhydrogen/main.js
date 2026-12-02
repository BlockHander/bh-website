// Chapter 6 of quantum mechanics: the hydrogen atom, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const nm = x => (x < 1000 ? x.toFixed(1) : x.toFixed(0));
startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: L on the m = 1 cone, the electron mid-way down to 2p with its Hα photon, the marker past a₀
  state: (clock, reduced) => ({ c: reduced ? 19.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'orbitals': return "1s · 2p · 3d   (m = 0)\ncada punto se dibuja a partir de |ψ|²";
      case 'angmom': { const m = M.angM(c); return `ℓ = 2   |L| = √6 ħ = ${M.L_MAG.toFixed(2)}ħ
m = ${m}   Lz = ${m}ħ   θ = ${M.coneAngle(2, m).toFixed(1)}°`; }
      case 'levels': { const t = M.specAt(c), dE = Math.abs(M.hEr(t.from[0]) - M.hEr(t.to[0])); return `${t.from[0]}${'spdf'[t.from[1]]} → ${t.to[0]}${'spdf'[t.to[1]]}   ΔE ${dE.toFixed(2)} eV
λ = ${nm(M.HC / dE)} nm`; }
      case 'radial': { const r = M.radR(c); return `r = ${r.toFixed(2)} a₀
P(más cerca, 1s) = ${M.cumP(1, 0, r).toFixed(3)}`; }
      default: return '';
    }
  },
});
