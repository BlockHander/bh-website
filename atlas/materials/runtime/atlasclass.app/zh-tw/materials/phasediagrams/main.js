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
極限 ${M.sugarLimit(t).toFixed(1)} wt% 糖`; }
      case 'cuni': { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return st.phase === 'α + L' ? `T = ${r0(t)} °C   α + L
C_L ${st.cL.toFixed(1)}   C_α ${st.cA.toFixed(1)}   W_α ${st.wA.toFixed(2)}` : `T = ${r0(t)} °C
${st.phase === 'L' ? "全是液體" : "全是固體 α"}`; }
      case 'pbsn': { const t = M.pbsnT(M.U(s, 'pbsn')); return `${M.PBSN_EX.c0} wt% Sn,${r0(t)} °C
${M.pbsnState(t).stage}`; }
      case 'fec': { const t = M.fecT(M.U(s, 'fec')); return `${M.FEC_C0} wt% C,${r0(t)} °C
${M.fecState(t).stage}`; }
      case 'pearlite': return `波來鐵:${pc(1 - M.PEARL_C)} 肥粒鐵
${pc(M.PEARL_C)} 雪明碳鐵`;
      case 'ttt': return `在 ${M.HOLD.t} °C 保溫:波來鐵
淬火到 M_s 以下:麻田散鐵`;
    }
    return '';
  },
});
