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
      case 'flex': { const st = M.flexAt(M.U(s, 'flex')); return st.broken ? `F = ${M.BEND.F} N에서 파괴
σ_fs = ${r0(M.BEND_S)} MPa` : `F = ${r0(M.BEND.F * st.load)} N
아랫면에서 σ = ${r0(M.BEND_S * st.load)} MPa`; }
      case 'chain': return `반복 단위 ${M.MER.polyethylene.toFixed(2)} g/mol
DP = M̄n/m = ${r0(M.PE_DP)} (${M.PE_MN.toLocaleString('en-US')} g/mol일 때)`;
      case 'structures': return "선형, 가지형: 열가소성 수지\n가교형, 망상: 열경화성 수지";
      case 'polyT': { const t = M.polyTAt(M.U(s, 'polyT')); return `T = ${r0(t)} °C   v = ${M.vSemi(t).toFixed(3)} cm³/g
T_g ${M.SV.tg} °C   T_m ${M.SV.tm} °C`; }
      case 'pss': return "취성 · 소성 · 탄성체\n(가상의 곡선)";
      case 'fibers': return `E_cl = ${M.E_CL.toFixed(1)} GPa   E_ct = ${M.E_CT.toFixed(2)} GPa
F_f/F_m = ${M.LOAD_RATIO.toFixed(1)}`;
    }
    return '';
  },
});
