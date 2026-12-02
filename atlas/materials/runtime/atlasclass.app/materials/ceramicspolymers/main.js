// Chapter 6 of Materials Science: ceramics, polymers and composites, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const r0 = x => x.toFixed(0);

startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ionic': return `NaCl: r_C/r_A = ${M.R_NACL.toFixed(3)} → 6\nCsCl: r_C/r_A = ${M.R_CSCL.toFixed(3)} → 8`;
      case 'flex': { const st = M.flexAt(M.U(s, 'flex')); return st.broken ? `broken at F = ${M.BEND.F} N\nσ_fs = ${r0(M.BEND_S)} MPa` : `F = ${r0(M.BEND.F * st.load)} N\nσ = ${r0(M.BEND_S * st.load)} MPa on the bottom face`; }
      case 'chain': return `repeat unit ${M.MER.polyethylene.toFixed(2)} g/mol\nDP = M̄n/m = ${r0(M.PE_DP)} at ${M.PE_MN.toLocaleString('en-US')} g/mol`;
      case 'structures': return 'linear, branched: thermoplastics\ncrosslinked, network: thermosets';
      case 'polyT': { const t = M.polyTAt(M.U(s, 'polyT')); return `T = ${r0(t)} °C   v = ${M.vSemi(t).toFixed(3)} cm³/g\nT_g ${M.SV.tg} °C   T_m ${M.SV.tm} °C`; }
      case 'pss': return 'brittle · plastic · elastomer\n(hypothetical curves)';
      case 'fibers': return `E_cl = ${M.E_CL.toFixed(1)} GPa   E_ct = ${M.E_CT.toFixed(2)} GPa\nF_f/F_m = ${M.LOAD_RATIO.toFixed(1)}`;
    }
    return '';
  },
});
