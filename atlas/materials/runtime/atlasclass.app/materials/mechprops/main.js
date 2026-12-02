// Chapter 3 of Materials Science: mechanical properties, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const r0 = x => x.toFixed(0);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 9.5,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'tensile': { const u = M.U(s, 'tensile'), e = M.tensE(u); return M.broken(u) ? `fractured at ε = ${M.ST.ef.toFixed(2)}\n%EL ${r0(M.PCT_EL)}%` : `ε = ${e.toFixed(3)}   σ = ${r0(M.sigmaEng(e))} MPa\n${e > M.EU ? 'necking' : e > M.EY ? 'plastic, hardening' : 'elastic'}`; }
      case 'loads': return 'σ = F/A₀   ε = Δl/l₀\nτ = F/A₀   γ = tan θ';
      case 'elastic': return `σ = ${M.ELAST.sigma} MPa on all three\nε = σ/E: Al ${(M.elastStrain('aluminum') * 1000).toFixed(2)}, Cu ${(M.elastStrain('copper') * 1000).toFixed(2)}, steel ${(M.elastStrain('steel') * 1000).toFixed(2)} × 10⁻³`;
      case 'poisson': return `ν = −ε_x/ε_z = ${M.EX2.nu}\nσ = ${M.EX2.sigma.toFixed(1)} MPa, F = ${r0(M.EX2.F)} N`;
      case 'curve': return `σ_y ${r0(M.SY)} MPa (0.2% offset)\nTS ${r0(M.SU)} MPa   fracture at ε ${M.ST.ef}`;
      case 'areas': return `resilience ${M.RESIL.toFixed(3)} MJ/m³\ntoughness ${r0(M.TOUGH)} MJ/m³`;
      case 'true': return `σ_T = σ(1 + ε)   ε_T = ln(1 + ε)\nσ_T = ${M.ST.K} ε_T^${M.ST.n}`;
      case 'hardness': return `HB = ${r0(M.HB_VAL)}\nTS ≈ ${M.TS_HB} × HB = ${r0(M.TS_HB * M.HB_VAL)} MPa`;
      case 'design': return `σ_w = ${M.DES.sy}/${M.DES.N} = ${M.DES.sw} MPa\nd = ${M.DES.d.toFixed(1)} mm`;
    }
    return '';
  },
});
