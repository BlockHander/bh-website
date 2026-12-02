// Chapter 11: law, economics and ethics (the IB ESS HL lenses), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0, k = M.k;
startBook({
  no: 11, PAGES, PLATES, equations: false, clock0: 3,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'treaties': { const u = M.U(s, 'treaties'), y = M.yearAt(u), t = M.TREATIES[M.treatyAt(u)]; return `${r0(y)}: index ${r0(M.odsIndex(y))}\n${t.name}, ${t.year}`; }
      case 'enforce': { const F = M.fineAt(M.U(s, 'enforce')), e = M.DETER.p * F; return `fine $${k(F)} × ${M.DETER.p} = $${k(e)}\n${e > M.DETER.gain ? 'deters' : 'dumping still pays'} (gain $${k(M.DETER.gain)})`; }
      case 'extern': { const t = M.taxAt(M.U(s, 'extern')), q = M.qWithTax(t); return `tax $${f(t, 1)} a unit\nQ = ${f(q, 1)} · P = $${f(M.MKT.a - q, 1)}`; }
      case 'commons': { const E = M.boatsAt(M.U(s, 'commons')); return `${r0(E)} boats\nrevenue $${r0(M.revenue(E))}k · cost $${r0(M.cost(E))}k · profit $${r0(M.revenue(E) - M.cost(E))}k`; }
      case 'tax': { const p = M.priceAt(M.U(s, 'tax')), a = p / M.FIRMS.sa, b = p / M.FIRMS.sb; return `$${r0(p)} a tonne\nA cuts ${r0(a)} kt · B cuts ${r0(b)} kt · total ${r0(a + b)} kt`; }
      case 'value': { const n = M.tevAt(M.U(s, 'value')), i = Math.min(M.TEV.length - 1, Math.floor(n)); return `${M.TEV[i].name.toLowerCase()}: $${M.TEV[i].v}M a year\ntotal economic value $${M.TEV.total}M a year`; }
      case 'cba': { const r = M.rateAt(M.U(s, 'cba')); return `discount rate ${f(100 * r, 1)}%\nNPV $${f(M.npv(r), 2)} million: ${M.npv(r) > 0 ? 'go ahead' : 'reject'}`; }
      case 'intrinsic': return 'instrumental: valuable for its uses\nintrinsic: valuable in itself';
      case 'frames': { const fr = M.FRAMES[M.frameAt(M.U(s, 'frames'))]; return `${fr.name}\n${fr.q}`; }
      case 'justice': { const i = M.decileAt(M.U(s, 'justice')); return `income tenth ${i + 1} of 10\n${M.DECILES[i]}% of emissions`; }
      case 'future': { const r = M.futRateAt(M.U(s, 'future')); return `discount rate ${f(100 * r, 1)}%\n$${k(M.FUT.damage)}bn in ${M.FUT.years} years = $${f(M.pv(M.FUT.damage, r, M.FUT.years), 1)}bn today`; }
    }
    return '';
  },
});
