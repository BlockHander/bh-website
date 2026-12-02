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
${e > M.DETER.gain ? 'deters' : "membuang limbah masih menguntungkan"} (keuntungan $${k(M.DETER.gain)})`; }
      case 'extern': { const t = M.taxAt(M.U(s, 'extern')), q = M.qWithTax(t); return `pajak $${f(t, 1)} per unit
Q = ${f(q, 1)} · P = $${f(M.MKT.a - q, 1)}`; }
      case 'commons': { const E = M.boatsAt(M.U(s, 'commons')); return `${r0(E)} kapal
pendapatan $${r0(M.revenue(E))}k · biaya $${r0(M.cost(E))}k · laba $${r0(M.revenue(E) - M.cost(E))}k`; }
      case 'tax': { const p = M.priceAt(M.U(s, 'tax')), a = p / M.FIRMS.sa, b = p / M.FIRMS.sb; return `$${r0(p)} per ton
A memangkas ${r0(a)} kt · B memangkas ${r0(b)} kt · total ${r0(a + b)} kt`; }
      case 'value': { const n = M.tevAt(M.U(s, 'value')), i = Math.min(M.TEV.length - 1, Math.floor(n)); return `${M.TEV[i].name.toLowerCase()}: $${M.TEV[i].v}M per tahun
nilai ekonomi total $${M.TEV.total}M per tahun`; }
      case 'cba': { const r = M.rateAt(M.U(s, 'cba')); return `tingkat diskonto ${f(100 * r, 1)}%
NPV $${f(M.npv(r), 2)} juta: ${M.npv(r) > 0 ? "lanjutkan" : 'reject'}`; }
      case 'intrinsic': return "instrumental: berharga karena kegunaannya\nintrinsik: berharga pada dirinya sendiri";
      case 'frames': { const fr = M.FRAMES[M.frameAt(M.U(s, 'frames'))]; return `${fr.name}\n${fr.q}`; }
      case 'justice': { const i = M.decileAt(M.U(s, 'justice')); return `desil pendapatan ${i + 1} dari 10
${M.DECILES[i]}% emisi`; }
      case 'future': { const r = M.futRateAt(M.U(s, 'future')); return `tingkat diskonto ${f(100 * r, 1)}%
$${k(M.FUT.damage)} miliar dalam ${M.FUT.years} tahun = $${f(M.pv(M.FUT.damage, r, M.FUT.years), 1)} miliar hari ini`; }
    }
    return '';
  },
});
