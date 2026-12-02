// Chapter 2: membranes and potentials, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the pump with its 3 Na⁺ bound, K⁺ outside a tenth of inside, P_Na/P_K near rest
  state: (clock, reduced) => ({ c: reduced ? 2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'bilayer': return `D = ${M.BI.D} µm²/s\nrms distance in 1 s: ${M.RMS_1S} µm`;
      case 'prot': return `a helix spans ${M.HELIX.core} nm in ${M.RESIDUES} residues\nwindow at residue ${Math.round(M.HYD.n * M.phase(c, M.PROT.run))}`;
      case 'pump': { const n = M.pumpCycles(c); return `${M.pumpStep(c)}\nNa⁺ out ${M.PUMP.na * n}   K⁺ in ${M.PUMP.k * n}   ATP ${n}`; }
      case 'nernst': { const r = M.ratioAt(c); return `[K⁺] out/in = ${f(r, 3)}\nE_K = ${f(M.SLOPE * Math.log10(r))} mV`; }
      case 'ghk': { const p = M.pNaAt(c); return `P_Na/P_K = ${f(p, 2)}\nV_m = ${f(M.ghk(p))} mV`; }
      case 'chan': return `${M.isOpen(M.phase(c, M.CH.run)) ? 'open' : 'shut'}   V = ${M.CH.V * 1000} mV\ni = ${f(M.I1 * 1e12, 2)} pA when open`;
    }
    return '';
  },
});
