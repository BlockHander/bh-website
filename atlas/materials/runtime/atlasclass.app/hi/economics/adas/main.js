// Chapter 3: national income and price determination, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 0) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const eqLine = q => `वास्तविक GDP $${f(q.y)} अरब   कीमत स्तर ${f(q.p, 1)}
अंतराल ${f(q.gap)} ($ अरब)`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'open': return eqLine(M.eq(M.openA(c), 0));
      case 'why': { const p = M.whyP(c), d = M.demand(p); return `कीमत स्तर ${f(p, 1)}   माँगा गया वास्तविक GDP $${f(M.yOf(p))} अरब
C ${f(d.C)}   I ${f(d.I)}   G ${d.G}   NX ${f(d.NX, 1)}`; }
      case 'mult': { const n = Math.max(Math.min(Math.ceil(M.multN(c) - 0.4), M.ROUNDS), 0); return `MPC ${M.MPC}   चरण ${n}
ΔG से ${f(M.sumG(n), 1)} → ${f(M.DY_G)}   कर कटौती से ${f(M.sumT(n), 1)} → ${f(M.DY_T)}`; }
      case 'sras': { const p = M.srP(c); return `कीमत स्तर ${f(p, 1)}   मौद्रिक मज़दूरी ${M.W0}   वास्तविक मज़दूरी ${f(M.realW(p), 1)}
आपूर्ति किया गया वास्तविक GDP $${f(M.srY(p))} अरब`; }
      case 'lras': { const u = M.lrU(c); return `संभावित उत्पादन $${f(M.E.YF + (M.YF2 - M.E.YF) * u)} अरब
संवृद्धि ${f(100 * M.GROW * u, 1)}%`; }
      case 'shock': return eqLine(M.eq(0, M.shockS(c)));
      case 'adj': return eqLine(M.eq(M.adjA(c), M.adjS(c)));
      case 'fis': return `ΔG ${f(M.fisG(c))} ($ अरब)   ${M.fisPhase(c)}
${eqLine(M.eq(M.fisA(c), 0)).replace('\n', '   ')}`;
      case 'stab': { const g = M.gapAt(M.stabT(c)); return `उत्पादन अंतराल ${f(g)} ($ अरब)
कर ${f(M.taxes(g) - M.taxes(0), 1)}   अंतरण ${f(M.transfers(g) - M.transfers(0), 1)}`; }
    }
    return '';
  },
});
