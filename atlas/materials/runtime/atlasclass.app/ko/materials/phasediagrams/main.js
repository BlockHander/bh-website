// Chapter 5 of Materials Science: phase diagrams, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const r0 = x => x.toFixed(0), pc = x => (x * 100).toFixed(0) + '%';

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 7,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sugar': { const t = M.sweep(M.U(s, 'sugar'), 80, 20); return `T = ${r0(t)} °C
한계 ${M.sugarLimit(t).toFixed(1)} wt% 설탕`; }
      case 'cuni': { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return st.phase === 'α + L' ? `T = ${r0(t)} °C   α + L
C_L ${st.cL.toFixed(1)}   C_α ${st.cA.toFixed(1)}   W_α ${st.wA.toFixed(2)}` : `T = ${r0(t)} °C
${st.phase === 'L' ? "모두 액체" : "모두 고체 α"}`; }
      case 'pbsn': { const t = M.pbsnT(M.U(s, 'pbsn')); return `${r0(t)} °C에서 ${M.PBSN_EX.c0} wt% Sn
${M.pbsnState(t).stage}`; }
      case 'fec': { const t = M.fecT(M.U(s, 'fec')); return `${r0(t)} °C에서 ${M.FEC_C0} wt% C
${M.fecState(t).stage}`; }
      case 'pearlite': return `펄라이트: 페라이트 ${pc(1 - M.PEARL_C)}
시멘타이트 ${pc(M.PEARL_C)}`;
      case 'ttt': return `${M.HOLD.t} °C에서 유지: 펄라이트
M_s 아래로 담금질: 마텐자이트`;
    }
    return '';
  },
});
