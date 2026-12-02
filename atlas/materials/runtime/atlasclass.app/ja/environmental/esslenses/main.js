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
      case 'treaties': { const u = M.U(s, 'treaties'), y = M.yearAt(u), t = M.TREATIES[M.treatyAt(u)]; return `${r0(y)}: 指数 ${r0(M.odsIndex(y))}
${t.name}、${t.year}`; }
      case 'enforce': { const F = M.fineAt(M.U(s, 'enforce')), e = M.DETER.p * F; return `罰金 $${k(F)} × ${M.DETER.p} = $${k(e)}
${e > M.DETER.gain ? 'deters' : "投棄はまだ割に合う"}（利益 $${k(M.DETER.gain)}）`; }
      case 'extern': { const t = M.taxAt(M.U(s, 'extern')), q = M.qWithTax(t); return `税 1 単位あたり $${f(t, 1)}
Q = ${f(q, 1)} · P = $${f(M.MKT.a - q, 1)}`; }
      case 'commons': { const E = M.boatsAt(M.U(s, 'commons')); return `船 ${r0(E)} 隻
収入 $${r0(M.revenue(E))}k · 費用 $${r0(M.cost(E))}k · 利益 $${r0(M.revenue(E) - M.cost(E))}k`; }
      case 'tax': { const p = M.priceAt(M.U(s, 'tax')), a = p / M.FIRMS.sa, b = p / M.FIRMS.sb; return `1 トンあたり $${r0(p)}
A は ${r0(a)} kt 削減 · B は ${r0(b)} kt 削減 · 合計 ${r0(a + b)} kt`; }
      case 'value': { const n = M.tevAt(M.U(s, 'value')), i = Math.min(M.TEV.length - 1, Math.floor(n)); return `${M.TEV[i].name.toLowerCase()}: 年に $${M.TEV[i].v}M
経済的価値の合計は年に $${M.TEV.total}M`; }
      case 'cba': { const r = M.rateAt(M.U(s, 'cba')); return `割引率 ${f(100 * r, 1)}%
NPV $${f(M.npv(r), 2)} 百万：${M.npv(r) > 0 ? "実行する" : 'reject'}`; }
      case 'intrinsic': return "道具的：使い道があるので価値がある\n内在的：それ自体に価値がある";
      case 'frames': { const fr = M.FRAMES[M.frameAt(M.U(s, 'frames'))]; return `${fr.name}\n${fr.q}`; }
      case 'justice': { const i = M.decileAt(M.U(s, 'justice')); return `所得十分位 ${i + 1}/10
排出量の ${M.DECILES[i]}%`; }
      case 'future': { const r = M.futRateAt(M.U(s, 'future')); return `割引率 ${f(100 * r, 1)}%
${M.FUT.years} 年後の $${k(M.FUT.damage)}bn は、今日の $${f(M.pv(M.FUT.damage, r, M.FUT.years), 1)}bn`; }
    }
    return '';
  },
});
