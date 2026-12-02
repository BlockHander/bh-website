// Chapter 3: national income and price determination, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 0) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const eqLine = q => `PIB real $${f(q.y)} mm   nivel de precios ${f(q.p, 1)}
brecha ${f(q.gap)} ($ mm)`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'open': return eqLine(M.eq(M.openA(c), 0));
      case 'why': { const p = M.whyP(c), d = M.demand(p); return `nivel de precios ${f(p, 1)}   PIB real demandado $${f(M.yOf(p))} mm
C ${f(d.C)}   I ${f(d.I)}   G ${d.G}   NX ${f(d.NX, 1)}`; }
      case 'mult': { const n = Math.max(Math.min(Math.ceil(M.multN(c) - 0.4), M.ROUNDS), 0); return `PMC ${M.MPC}   rondas ${n}
por ΔG ${f(M.sumG(n), 1)} → ${f(M.DY_G)}   por recorte de impuestos ${f(M.sumT(n), 1)} → ${f(M.DY_T)}`; }
      case 'sras': { const p = M.srP(c); return `nivel de precios ${f(p, 1)}   salario nominal ${M.W0}   salario real ${f(M.realW(p), 1)}
PIB real ofrecido $${f(M.srY(p))} mm`; }
      case 'lras': { const u = M.lrU(c); return `producto potencial $${f(M.E.YF + (M.YF2 - M.E.YF) * u)} mm
crecimiento ${f(100 * M.GROW * u, 1)}%`; }
      case 'shock': return eqLine(M.eq(0, M.shockS(c)));
      case 'adj': return eqLine(M.eq(M.adjA(c), M.adjS(c)));
      case 'fis': return `ΔG ${f(M.fisG(c))} ($ mm)   ${M.fisPhase(c)}
${eqLine(M.eq(M.fisA(c), 0)).replace('\n', '   ')}`;
      case 'stab': { const g = M.gapAt(M.stabT(c)); return `brecha del producto ${f(g)} ($ mm)
impuestos ${f(M.taxes(g) - M.taxes(0), 1)}   transferencias ${f(M.transfers(g) - M.transfers(0), 1)}`; }
    }
    return '';
  },
});
