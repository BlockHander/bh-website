// Chapter 3: national income and price determination, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 0) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const eqLine = q => `PIB real US$${f(q.y)} bi   nível de preços ${f(q.p, 1)}
hiato ${f(q.gap)} (US$ bi)`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'open': return eqLine(M.eq(M.openA(c), 0));
      case 'why': { const p = M.whyP(c), d = M.demand(p); return `nível de preços ${f(p, 1)}   PIB real demandado US$${f(M.yOf(p))} bi
C ${f(d.C)}   I ${f(d.I)}   G ${d.G}   NX ${f(d.NX, 1)}`; }
      case 'mult': { const n = Math.max(Math.min(Math.ceil(M.multN(c) - 0.4), M.ROUNDS), 0); return `PMgC ${M.MPC}   rodadas ${n}
de ΔG ${f(M.sumG(n), 1)} → ${f(M.DY_G)}   de corte de impostos ${f(M.sumT(n), 1)} → ${f(M.DY_T)}`; }
      case 'sras': { const p = M.srP(c); return `nível de preços ${f(p, 1)}   salário nominal ${M.W0}   salário real ${f(M.realW(p), 1)}
PIB real ofertado US$${f(M.srY(p))} bi`; }
      case 'lras': { const u = M.lrU(c); return `produto potencial US$${f(M.E.YF + (M.YF2 - M.E.YF) * u)} bi
crescimento ${f(100 * M.GROW * u, 1)}%`; }
      case 'shock': return eqLine(M.eq(0, M.shockS(c)));
      case 'adj': return eqLine(M.eq(M.adjA(c), M.adjS(c)));
      case 'fis': return `ΔG ${f(M.fisG(c))} (US$ bi)   ${M.fisPhase(c)}
${eqLine(M.eq(M.fisA(c), 0)).replace('\n', '   ')}`;
      case 'stab': { const g = M.gapAt(M.stabT(c)); return `hiato do produto ${f(g)} (US$ bi)
impostos ${f(M.taxes(g) - M.taxes(0), 1)}   transferências ${f(M.transfers(g) - M.transfers(0), 1)}`; }
    }
    return '';
  },
});
