// Chapter 3: national income and price determination, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 0) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const eqLine = q => `實質 GDP $${f(q.y)} bn   物價水準 ${f(q.p, 1)}
缺口 ${f(q.gap)}($ bn)`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'open': return eqLine(M.eq(M.openA(c), 0));
      case 'why': { const p = M.whyP(c), d = M.demand(p); return `物價水準 ${f(p, 1)}   需求的實質 GDP $${f(M.yOf(p))} bn
C ${f(d.C)}   I ${f(d.I)}   G ${d.G}   NX ${f(d.NX, 1)}`; }
      case 'mult': { const n = Math.max(Math.min(Math.ceil(M.multN(c) - 0.4), M.ROUNDS), 0); return `MPC ${M.MPC}   輪數 ${n}
來自 ΔG ${f(M.sumG(n), 1)} → ${f(M.DY_G)}   來自減稅 ${f(M.sumT(n), 1)} → ${f(M.DY_T)}`; }
      case 'sras': { const p = M.srP(c); return `物價水準 ${f(p, 1)}   名目工資 ${M.W0}   實質工資 ${f(M.realW(p), 1)}
供給的實質 GDP $${f(M.srY(p))} bn`; }
      case 'lras': { const u = M.lrU(c); return `潛在產出 $${f(M.E.YF + (M.YF2 - M.E.YF) * u)} bn
成長 ${f(100 * M.GROW * u, 1)}%`; }
      case 'shock': return eqLine(M.eq(0, M.shockS(c)));
      case 'adj': return eqLine(M.eq(M.adjA(c), M.adjS(c)));
      case 'fis': return `ΔG ${f(M.fisG(c))}($ bn)   ${M.fisPhase(c)}
${eqLine(M.eq(M.fisA(c), 0)).replace('\n', '   ')}`;
      case 'stab': { const g = M.gapAt(M.stabT(c)); return `產出缺口 ${f(g)}($ bn)
稅收 ${f(M.taxes(g) - M.taxes(0), 1)}   移轉支付 ${f(M.transfers(g) - M.transfers(0), 1)}`; }
    }
    return '';
  },
});
