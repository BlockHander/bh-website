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
      case 'bilayer': return `D = ${M.BI.D} µm²/s
1 s 内的均方根距离:${M.RMS_1S} µm`;
      case 'prot': return `一条螺旋在 ${M.RESIDUES} 个残基中跨越 ${M.HELIX.core} nm
窗口位于第 ${Math.round(M.HYD.n * M.phase(c, M.PROT.run))} 个残基`;
      case 'pump': { const n = M.pumpCycles(c); return `${M.pumpStep(c)}
Na⁺ 出 ${M.PUMP.na * n}   K⁺ 进 ${M.PUMP.k * n}   ATP ${n}`; }
      case 'nernst': { const r = M.ratioAt(c); return `[K⁺] 外/内 = ${f(r, 3)}
E_K = ${f(M.SLOPE * Math.log10(r))} mV`; }
      case 'ghk': { const p = M.pNaAt(c); return `P_Na/P_K = ${f(p, 2)}
V_m = ${f(M.ghk(p))} mV`; }
      case 'chan': return `${M.isOpen(M.phase(c, M.CH.run)) ? 'open' : 'shut'}   V = ${M.CH.V * 1000} mV
开启时 i = ${f(M.I1 * 1e12, 2)} pA`;
    }
    return '';
  },
});
