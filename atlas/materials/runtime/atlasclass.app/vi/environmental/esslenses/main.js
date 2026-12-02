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
      case 'treaties': { const u = M.U(s, 'treaties'), y = M.yearAt(u), t = M.TREATIES[M.treatyAt(u)]; return `${r0(y)}: chỉ số ${r0(M.odsIndex(y))}
${t.name}, ${t.year}`; }
      case 'enforce': { const F = M.fineAt(M.U(s, 'enforce')), e = M.DETER.p * F; return `phạt $${k(F)} × ${M.DETER.p} = $${k(e)}
${e > M.DETER.gain ? 'deters' : "việc đổ chất thải vẫn có lợi"} (lợi $${k(M.DETER.gain)})`; }
      case 'extern': { const t = M.taxAt(M.U(s, 'extern')), q = M.qWithTax(t); return `thuế $${f(t, 1)} mỗi đơn vị
Q = ${f(q, 1)} · P = $${f(M.MKT.a - q, 1)}`; }
      case 'commons': { const E = M.boatsAt(M.U(s, 'commons')); return `${r0(E)} thuyền
doanh thu $${r0(M.revenue(E))}k · chi phí $${r0(M.cost(E))}k · lợi nhuận $${r0(M.revenue(E) - M.cost(E))}k`; }
      case 'tax': { const p = M.priceAt(M.U(s, 'tax')), a = p / M.FIRMS.sa, b = p / M.FIRMS.sb; return `$${r0(p)} mỗi tấn
A cắt ${r0(a)} kt · B cắt ${r0(b)} kt · tổng ${r0(a + b)} kt`; }
      case 'value': { const n = M.tevAt(M.U(s, 'value')), i = Math.min(M.TEV.length - 1, Math.floor(n)); return `${M.TEV[i].name.toLowerCase()}: $${M.TEV[i].v}M mỗi năm
tổng giá trị kinh tế $${M.TEV.total}M mỗi năm`; }
      case 'cba': { const r = M.rateAt(M.U(s, 'cba')); return `tỉ lệ chiết khấu ${f(100 * r, 1)}%
NPV $${f(M.npv(r), 2)} triệu: ${M.npv(r) > 0 ? "cứ tiến hành" : 'reject'}`; }
      case 'intrinsic': return "công cụ: có giá trị nhờ công dụng của nó\nnội tại: có giá trị tự thân";
      case 'frames': { const fr = M.FRAMES[M.frameAt(M.U(s, 'frames'))]; return `${fr.name}\n${fr.q}`; }
      case 'justice': { const i = M.decileAt(M.U(s, 'justice')); return `nhóm thu nhập thứ ${i + 1} trên 10
${M.DECILES[i]}% lượng phát thải`; }
      case 'future': { const r = M.futRateAt(M.U(s, 'future')); return `tỉ lệ chiết khấu ${f(100 * r, 1)}%
$${k(M.FUT.damage)} tỉ sau ${M.FUT.years} năm = $${f(M.pv(M.FUT.damage, r, M.FUT.years), 1)} tỉ hôm nay`; }
    }
    return '';
  },
});
