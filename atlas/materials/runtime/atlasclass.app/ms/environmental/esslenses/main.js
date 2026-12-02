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
      case 'treaties': { const u = M.U(s, 'treaties'), y = M.yearAt(u), t = M.TREATIES[M.treatyAt(u)]; return `${r0(y)}: indeks ${r0(M.odsIndex(y))}
      ${t.name}, ${t.year}`; }
      case 'enforce': { const F = M.fineAt(M.U(s, 'enforce')), e = M.DETER.p * F; return `denda $${k(F)} × ${M.DETER.p} = $${k(e)}
      ${e > M.DETER.gain ? 'deters' : "pembuangan masih menguntungkan"} (keuntungan $${k(M.DETER.gain)})`; }
      case 'extern': { const t = M.taxAt(M.U(s, 'extern')), q = M.qWithTax(t); return `cukai $${f(t, 1)} seunit
      Q = ${f(q, 1)} · P = $${f(M.MKT.a - q, 1)}`; }
      case 'commons': { const E = M.boatsAt(M.U(s, 'commons')); return `${r0(E)} bot
      hasil $${r0(M.revenue(E))}k · kos $${r0(M.cost(E))}k · untung $${r0(M.revenue(E) - M.cost(E))}k`; }
      case 'tax': { const p = M.priceAt(M.U(s, 'tax')), a = p / M.FIRMS.sa, b = p / M.FIRMS.sb; return `$${r0(p)} setiap tan
      A mengurangkan ${r0(a)} kt · B mengurangkan ${r0(b)} kt · jumlah ${r0(a + b)} kt`; }
      case 'value': { const n = M.tevAt(M.U(s, 'value')), i = Math.min(M.TEV.length - 1, Math.floor(n)); return `${M.TEV[i].name.toLowerCase()}: $${M.TEV[i].v} juta setahun
      jumlah nilai ekonomi $${M.TEV.total} juta setahun`; }
      case 'cba': { const r = M.rateAt(M.U(s, 'cba')); return `kadar diskaun ${f(100 * r, 1)}%
      NPV $${f(M.npv(r), 2)} juta: ${M.npv(r) > 0 ? "teruskan" : 'reject'}`; }
      case 'intrinsic': return "instrumental: bernilai kerana kegunaannya\n      intrinsik: bernilai pada dirinya sendiri";
      case 'frames': { const fr = M.FRAMES[M.frameAt(M.U(s, 'frames'))]; return `${fr.name}\n${fr.q}`; }
      case 'justice': { const i = M.decileAt(M.U(s, 'justice')); return `persepuluhan pendapatan ${i + 1} daripada 10
      ${M.DECILES[i]}% pelepasan`; }
      case 'future': { const r = M.futRateAt(M.U(s, 'future')); return `kadar diskaun ${f(100 * r, 1)}%
      $${k(M.FUT.damage)}bn dalam ${M.FUT.years} tahun = $${f(M.pv(M.FUT.damage, r, M.FUT.years), 1)}bn hari ini`; }
    }
    return '';
  },
});
