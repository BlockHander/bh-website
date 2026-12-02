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
límite ${M.sugarLimit(t).toFixed(1)} % en masa de azúcar`; }
      case 'cuni': { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return st.phase === 'α + L' ? `T = ${r0(t)} °C   α + L
C_L ${st.cL.toFixed(1)}   C_α ${st.cA.toFixed(1)}   W_α ${st.wA.toFixed(2)}` : `T = ${r0(t)} °C
${st.phase === 'L' ? "todo líquido" : "todo sólido α"}`; }
      case 'pbsn': { const t = M.pbsnT(M.U(s, 'pbsn')); return `${M.PBSN_EX.c0} % en masa de Sn a ${r0(t)} °C
${M.pbsnState(t).stage}`; }
      case 'fec': { const t = M.fecT(M.U(s, 'fec')); return `${M.FEC_C0} % en masa de C a ${r0(t)} °C
${M.fecState(t).stage}`; }
      case 'pearlite': return `perlita: ${pc(1 - M.PEARL_C)} de ferrita
${pc(M.PEARL_C)} de cementita`;
      case 'ttt': return `mantener a ${M.HOLD.t} °C: perlita
temple por debajo de M_s: martensita`;
    }
    return '';
  },
});
