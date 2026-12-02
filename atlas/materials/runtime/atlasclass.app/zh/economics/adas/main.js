// Chapter 3: national income and price determination, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 0) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const eqLine = q => `实际 GDP $${f(q.y)} 十亿   价格水平 ${f(q.p, 1)}
缺口 ${f(q.gap)}(十亿美元)`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'open': return eqLine(M.eq(M.openA(c), 0));
      case 'why': { const p = M.whyP(c), d = M.demand(p); return `价格水平 ${f(p, 1)}   需求的实际 GDP $${f(M.yOf(p))} 十亿
C ${f(d.C)}   I ${f(d.I)}   G ${d.G}   NX ${f(d.NX, 1)}`; }
      case 'mult': { const n = Math.max(Math.min(Math.ceil(M.multN(c) - 0.4), M.ROUNDS), 0); return `MPC ${M.MPC}   轮数 ${n}
由 ΔG ${f(M.sumG(n), 1)} → ${f(M.DY_G)}   由减税 ${f(M.sumT(n), 1)} → ${f(M.DY_T)}`; }
      case 'sras': { const p = M.srP(c); return `价格水平 ${f(p, 1)}   名义工资 ${M.W0}   实际工资 ${f(M.realW(p), 1)}
供给的实际 GDP $${f(M.srY(p))} 十亿`; }
      case 'lras': { const u = M.lrU(c); return `潜在产出 $${f(M.E.YF + (M.YF2 - M.E.YF) * u)} 十亿
增长 ${f(100 * M.GROW * u, 1)}%`; }
      case 'shock': return eqLine(M.eq(0, M.shockS(c)));
      case 'adj': return eqLine(M.eq(M.adjA(c), M.adjS(c)));
      case 'fis': return `ΔG ${f(M.fisG(c))}(十亿美元)   ${M.fisPhase(c)}
${eqLine(M.eq(M.fisA(c), 0)).replace('\n', '   ')}`;
      case 'stab': { const g = M.gapAt(M.stabT(c)); return `产出缺口 ${f(g)}(十亿美元)
税收 ${f(M.taxes(g) - M.taxes(0), 1)}   转移支付 ${f(M.transfers(g) - M.transfers(0), 1)}`; }
    }
    return '';
  },
});
