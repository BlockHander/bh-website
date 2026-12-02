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
      case 'treaties': { const u = M.U(s, 'treaties'), y = M.yearAt(u), t = M.TREATIES[M.treatyAt(u)]; return `${r0(y)}:指数 ${r0(M.odsIndex(y))}
${t.name},${t.year}`; }
      case 'enforce': { const F = M.fineAt(M.U(s, 'enforce')), e = M.DETER.p * F; return `罚款 $${k(F)} × ${M.DETER.p} = $${k(e)}
${e > M.DETER.gain ? 'deters' : "倾倒仍然有利可图"}(收益 $${k(M.DETER.gain)})`; }
      case 'extern': { const t = M.taxAt(M.U(s, 'extern')), q = M.qWithTax(t); return `税 $${f(t, 1)} 每单位
Q = ${f(q, 1)} · P = $${f(M.MKT.a - q, 1)}`; }
      case 'commons': { const E = M.boatsAt(M.U(s, 'commons')); return `${r0(E)} 条船
收入 $${r0(M.revenue(E))}k · 成本 $${r0(M.cost(E))}k · 利润 $${r0(M.revenue(E) - M.cost(E))}k`; }
      case 'tax': { const p = M.priceAt(M.U(s, 'tax')), a = p / M.FIRMS.sa, b = p / M.FIRMS.sb; return `$${r0(p)} 每吨
A 减排 ${r0(a)} kt · B 减排 ${r0(b)} kt · 合计 ${r0(a + b)} kt`; }
      case 'value': { const n = M.tevAt(M.U(s, 'value')), i = Math.min(M.TEV.length - 1, Math.floor(n)); return `${M.TEV[i].name.toLowerCase()}:每年 $${M.TEV[i].v}M
总经济价值 每年 $${M.TEV.total}M`; }
      case 'cba': { const r = M.rateAt(M.U(s, 'cba')); return `贴现率 ${f(100 * r, 1)}%
净现值 $${f(M.npv(r), 2)} 百万:${M.npv(r) > 0 ? "继续进行" : 'reject'}`; }
      case 'intrinsic': return "工具性：因其用途而有价值\n内在：本身就有价值";
      case 'frames': { const fr = M.FRAMES[M.frameAt(M.U(s, 'frames'))]; return `${fr.name}\n${fr.q}`; }
      case 'justice': { const i = M.decileAt(M.U(s, 'justice')); return `收入十分位 第 ${i + 1} 个(共 10 个)
占排放量的 ${M.DECILES[i]}%`; }
      case 'future': { const r = M.futRateAt(M.U(s, 'future')); return `贴现率 ${f(100 * r, 1)}%
${M.FUT.years} 年后的 $${k(M.FUT.damage)}bn = 今天的 $${f(M.pv(M.FUT.damage, r, M.FUT.years), 1)}bn`; }
    }
    return '';
  },
});
