// Chapter 3: national income and price determination, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 0) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const eqLine = q => `PDB riil $${f(q.y)} miliar   tingkat harga ${f(q.p, 1)}
kesenjangan ${f(q.gap)} ($ miliar)`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'open': return eqLine(M.eq(M.openA(c), 0));
      case 'why': { const p = M.whyP(c), d = M.demand(p); return `tingkat harga ${f(p, 1)}   PDB riil yang diminta $${f(M.yOf(p))} miliar
C ${f(d.C)}   I ${f(d.I)}   G ${d.G}   NX ${f(d.NX, 1)}`; }
      case 'mult': { const n = Math.max(Math.min(Math.ceil(M.multN(c) - 0.4), M.ROUNDS), 0); return `MPC ${M.MPC}   putaran ${n}
dari ΔG ${f(M.sumG(n), 1)} → ${f(M.DY_G)}   dari pemotongan pajak ${f(M.sumT(n), 1)} → ${f(M.DY_T)}`; }
      case 'sras': { const p = M.srP(c); return `tingkat harga ${f(p, 1)}   upah nominal ${M.W0}   upah riil ${f(M.realW(p), 1)}
PDB riil yang ditawarkan $${f(M.srY(p))} miliar`; }
      case 'lras': { const u = M.lrU(c); return `output potensial $${f(M.E.YF + (M.YF2 - M.E.YF) * u)} miliar
pertumbuhan ${f(100 * M.GROW * u, 1)}%`; }
      case 'shock': return eqLine(M.eq(0, M.shockS(c)));
      case 'adj': return eqLine(M.eq(M.adjA(c), M.adjS(c)));
      case 'fis': return `ΔG ${f(M.fisG(c))} ($ miliar)   ${M.fisPhase(c)}
${eqLine(M.eq(M.fisA(c), 0)).replace('\n', '   ')}`;
      case 'stab': { const g = M.gapAt(M.stabT(c)); return `kesenjangan output ${f(g)} ($ miliar)
pajak ${f(M.taxes(g) - M.taxes(0), 1)}   transfer ${f(M.transfers(g) - M.transfers(0), 1)}`; }
    }
    return '';
  },
});
