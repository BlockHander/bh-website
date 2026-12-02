// Chapter 3: national income and price determination, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 0) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const eqLine = q => `실질 GDP $${f(q.y)} bn   물가 수준 ${f(q.p, 1)}
갭 ${f(q.gap)} ($ bn)`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'open': return eqLine(M.eq(M.openA(c), 0));
      case 'why': { const p = M.whyP(c), d = M.demand(p); return `물가 수준 ${f(p, 1)}   수요되는 실질 GDP $${f(M.yOf(p))} bn
C ${f(d.C)}   I ${f(d.I)}   G ${d.G}   NX ${f(d.NX, 1)}`; }
      case 'mult': { const n = Math.max(Math.min(Math.ceil(M.multN(c) - 0.4), M.ROUNDS), 0); return `MPC ${M.MPC}   라운드 ${n}
ΔG에서 ${f(M.sumG(n), 1)} → ${f(M.DY_G)}   감세에서 ${f(M.sumT(n), 1)} → ${f(M.DY_T)}`; }
      case 'sras': { const p = M.srP(c); return `물가 수준 ${f(p, 1)}   명목임금 ${M.W0}   실질임금 ${f(M.realW(p), 1)}
공급되는 실질 GDP $${f(M.srY(p))} bn`; }
      case 'lras': { const u = M.lrU(c); return `잠재 산출량 $${f(M.E.YF + (M.YF2 - M.E.YF) * u)} bn
성장률 ${f(100 * M.GROW * u, 1)}%`; }
      case 'shock': return eqLine(M.eq(0, M.shockS(c)));
      case 'adj': return eqLine(M.eq(M.adjA(c), M.adjS(c)));
      case 'fis': return `ΔG ${f(M.fisG(c))} ($ bn)   ${M.fisPhase(c)}
${eqLine(M.eq(M.fisA(c), 0)).replace('\n', '   ')}`;
      case 'stab': { const g = M.gapAt(M.stabT(c)); return `GDP 갭 ${f(g)} ($ bn)
세금 ${f(M.taxes(g) - M.taxes(0), 1)}   이전지출 ${f(M.transfers(g) - M.transfers(0), 1)}`; }
    }
    return '';
  },
});
