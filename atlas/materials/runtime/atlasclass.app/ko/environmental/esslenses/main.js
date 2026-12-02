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
      case 'treaties': { const u = M.U(s, 'treaties'), y = M.yearAt(u), t = M.TREATIES[M.treatyAt(u)]; return `${r0(y)}: 지수 ${r0(M.odsIndex(y))}
${t.name}, ${t.year}`; }
      case 'enforce': { const F = M.fineAt(M.U(s, 'enforce')), e = M.DETER.p * F; return `벌금 $${k(F)} × ${M.DETER.p} = $${k(e)}
${e > M.DETER.gain ? 'deters' : "버리는 쪽이 여전히 이익입니다"}(이득 $${k(M.DETER.gain)})`; }
      case 'extern': { const t = M.taxAt(M.U(s, 'extern')), q = M.qWithTax(t); return `세금 단위당 $${f(t, 1)}
Q = ${f(q, 1)} · P = $${f(M.MKT.a - q, 1)}`; }
      case 'commons': { const E = M.boatsAt(M.U(s, 'commons')); return `배 ${r0(E)}척
수입 $${r0(M.revenue(E))}k · 비용 $${r0(M.cost(E))}k · 이윤 $${r0(M.revenue(E) - M.cost(E))}k`; }
      case 'tax': { const p = M.priceAt(M.U(s, 'tax')), a = p / M.FIRMS.sa, b = p / M.FIRMS.sb; return `톤당 $${r0(p)}
A 감축 ${r0(a)} kt · B 감축 ${r0(b)} kt · 합계 ${r0(a + b)} kt`; }
      case 'value': { const n = M.tevAt(M.U(s, 'value')), i = Math.min(M.TEV.length - 1, Math.floor(n)); return `${M.TEV[i].name.toLowerCase()}: 연간 $${M.TEV[i].v}M
총 경제적 가치 연간 $${M.TEV.total}M`; }
      case 'cba': { const r = M.rateAt(M.U(s, 'cba')); return `할인율 ${f(100 * r, 1)}%
NPV $${f(M.npv(r), 2)} million: ${M.npv(r) > 0 ? "진행하세요" : 'reject'}`; }
      case 'intrinsic': return "도구적: 쓰임새로 가치가 있음\n본질적: 그 자체로 가치가 있음";
      case 'frames': { const fr = M.FRAMES[M.frameAt(M.U(s, 'frames'))]; return `${fr.name}\n${fr.q}`; }
      case 'justice': { const i = M.decileAt(M.U(s, 'justice')); return `소득 십분위 ${i + 1} / 10
배출량의 ${M.DECILES[i]}%`; }
      case 'future': { const r = M.futRateAt(M.U(s, 'future')); return `할인율 ${f(100 * r, 1)}%
${M.FUT.years}년 뒤 $${k(M.FUT.damage)}bn = 오늘 $${f(M.pv(M.FUT.damage, r, M.FUT.years), 1)}bn`; }
    }
    return '';
  },
});
