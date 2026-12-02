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
限度 ${M.sugarLimit(t).toFixed(1)} wt% の砂糖`; }
      case 'cuni': { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return st.phase === 'α + L' ? `T = ${r0(t)} °C   α + L
C_L ${st.cL.toFixed(1)}   C_α ${st.cA.toFixed(1)}   W_α ${st.wA.toFixed(2)}` : `T = ${r0(t)} °C
${st.phase === 'L' ? "すべて液体" : "すべて固体の α"}`; }
      case 'pbsn': { const t = M.pbsnT(M.U(s, 'pbsn')); return `${r0(t)} °C で ${M.PBSN_EX.c0} wt% Sn
${M.pbsnState(t).stage}`; }
      case 'fec': { const t = M.fecT(M.U(s, 'fec')); return `${r0(t)} °C で ${M.FEC_C0} wt% C
${M.fecState(t).stage}`; }
      case 'pearlite': return `パーライト：フェライト ${pc(1 - M.PEARL_C)}
セメンタイト ${pc(M.PEARL_C)}`;
      case 'ttt': return `${M.HOLD.t} °C に保持：パーライト
M_s より下に焼入れ：マルテンサイト`;
    }
    return '';
  },
});
