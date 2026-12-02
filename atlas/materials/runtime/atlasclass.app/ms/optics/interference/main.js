// Chapter 5 of Optics: interference, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'superpose': { const d = M.deltaOf(t(s, 'superpose')); return `δ ${(d / Math.PI).toFixed(2)}π
I = 4I₀ cos²(δ/2) = ${M.intensity(d).toFixed(2)} I₀`; }
      case 'young': { const y = M.probeY(t(s, 'young')); return `beza lintasan ${Math.abs(M.pathDiff(y)).toFixed(2)} λ
kecerahan ${(M.youngI(y) * 100).toFixed(0)}%`; }
      case 'film': { const th = M.filmT(t(s, 'film')); return `salutan ${th.toFixed(0)} nm   paling rendah pada ${M.filmMin(th).toFixed(0)} nm
R pada 550 nm ${(M.filmR(th, 550) * 100).toFixed(2)}%   tanpa salutan ${(M.R_BARE * 100).toFixed(2)}%`; }
      case 'michelson': { const d = M.michD(t(s, 'michelson')); return `cermin digerakkan ${d.toFixed(2)} λ   pinggir ${(2 * d).toFixed(2)}
kecerahan ${(M.michI(d) * 100).toFixed(0)}%`; }
      case 'rings': { const l = M.ringLam(t(s, 'rings')); return `λ ${l.toFixed(0)} nm
r₁ ${M.ringR(1, l).toFixed(3)} mm   r₂ ${M.ringR(2, l).toFixed(3)} mm`; }
    }
    return '';
  },
});
