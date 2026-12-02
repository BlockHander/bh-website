// Chapter 6: first-order circuits, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': case 'step': { const t = M.cursor(c, 500); return `t ${f(t, 0)} ms   v_C ${f(M.vST(t))} V
i ${f(M.iST(t))} mA`; }
      case 'capacitor': { const t = M.scroll1(c); return `v ${f(M.triV(t))} V
i = C dv/dt ${f(M.capI(t))} mA`; }
      case 'inductor': { const t = M.scroll2(c); return `i ${f(M.triI(t))} A
v = L di/dt ${f(M.indV(t))} V`; }
      case 'combine': return `song song ${M.SUMP} µF
nối tiếp ${f(M.RECIP)} µF`;
      case 'rcnat': { const t = M.cursor(c, 50); return `t ${f(t, 1)} ms = ${f(t / M.TAU_RC)}τ
v ${f(M.vRC(t))} V   i ${f(M.iRC(t))} mA`; }
      case 'rlnat': { const t = M.cursor(c, 25); return `t ${f(t, 1)} ms = ${f(t / M.TAU_RL)}τ
i ${f(M.iRL(t))} A   v_L ${f(M.vRL(t), 1)} V`; }
      case 'square': { const t = M.scroll7(c); return `v_in ${f(M.sqIn(t + 1e-9), 0)} V
v_C ${f(M.sqC(t))} V`; }
    }
    return '';
  },
});
