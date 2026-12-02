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
      case 'ionic': return `NaCl: r_C/r_A = ${M.R_NACL.toFixed(3)} → 6
CsCl: r_C/r_A = ${M.R_CSCL.toFixed(3)} → 8`;
      case 'flex': { const st = M.flexAt(M.U(s, 'flex')); return st.broken ? `在 F = ${M.BEND.F} N 時斷裂
σ_fs = ${r0(M.BEND_S)} MPa` : `F = ${r0(M.BEND.F * st.load)} N
底面的 σ = ${r0(M.BEND_S * st.load)} MPa`; }
      case 'chain': return `重複單元 ${M.MER.polyethylene.toFixed(2)} g/mol
DP = M̄n/m = ${r0(M.PE_DP)},在 ${M.PE_MN.toLocaleString('en-US')} g/mol 時`;
      case 'structures': return "線型、支鏈:熱塑性塑膠\n交聯、網狀:熱固性塑膠";
      case 'polyT': { const t = M.polyTAt(M.U(s, 'polyT')); return `T = ${r0(t)} °C   v = ${M.vSemi(t).toFixed(3)} cm³/g
T_g ${M.SV.tg} °C   T_m ${M.SV.tm} °C`; }
      case 'pss': return "脆性 · 塑性 · 彈性體\n(假設的曲線)";
      case 'fibers': return `E_cl = ${M.E_CL.toFixed(1)} GPa   E_ct = ${M.E_CT.toFixed(2)} GPa
F_f/F_m = ${M.LOAD_RATIO.toFixed(1)}`;
    }
    return '';
  },
});
