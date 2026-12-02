// Chapter 6: market failure and the role of government, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const usd = (v, n = 0) => (v < -1e-9 ? '−' : '') + `$${Math.abs(v).toFixed(n)}`;
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 7,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'neg': { const e = M.negE(M.clk(s, 'neg')), o = M.NEG.eq(0, e); return `costo externo ${usd(e)} por barril
mercado ${M.NEG_M.Q}   óptimo ${f(o.Q)}   pérdida de peso muerto ${usd((M.NEG_M.Q - o.Q) * e / 2)}k`; }
      case 'eff': { const q = M.effQ(M.clk(s, 'eff')); return `Q ${f(q)}   MSB ${usd(M.NEG.D(q), 1)}   MSC ${usd(M.NEG.S(q), 1)}
excedente total ${usd(M.surplusAt(q))}k   pérdida de peso muerto ${usd(M.effDWL(q))}k`; }
      case 'pos': { const e = M.posE(M.clk(s, 'pos')), o = M.POS.eq(e, 0); return `beneficio externo ${usd(e)} por vacuna
mercado ${M.POS_M.Q}   óptimo ${f(o.Q)}   pérdida de peso muerto ${usd((o.Q - M.POS_M.Q) * e / 2)}k`; }
      case 'pigou': { const a = M.pigAt(M.pigT(M.clk(s, 'pigou'))); return `impuesto ${usd(a.t)}   Q ${f(a.Q)}   compradores ${usd(a.Pb)}   vendedores ${usd(a.Ps)}
recaudación ${usd(a.rev)}k   pérdida de peso muerto ${usd(a.dwl)}k`; }
      case 'subsidy': { const a = M.subAt(M.subS(M.clk(s, 'subsidy'))); return `subsidio ${usd(a.s)}   Q ${f(a.Q)}   vendedores ${usd(a.Ps)}   compradores ${usd(a.Pb)}
costo ${usd(a.cost)}k   pérdida de peso muerto ${usd(a.dwl)}k`; }
      case 'goods': { const G = M.GOODS[M.goodsK(M.clk(s, 'goods'))]; return `${G.name}: ${G.rival ? 'rival' : 'non-rival'}, ${G.excl ? 'excludable' : 'non-excludable'}\n${G.eg}`; }
      case 'free': { const g = M.freeAt(M.clk(s, 'free')), sum = M.FREE.vals.reduce((a, v, i) => a + v * g[i], 0); return `beneficios sumados ${usd(sum)}   costo ${usd(M.FREE.cost)}
mayor beneficio individual ${usd(Math.max(...M.FREE.vals))}`; }
      case 'commons': { const n = M.comN(M.clk(s, 'commons')); return `${Math.round(n)} botes   captura por bote ${f(M.avgCatch(n))} t   extra por uno más ${f(M.margCatch(n))} t
ganancia neta del lago ${f(M.rent(n))} t por semana`; }
      case 'pertax': { const a = M.ptAt(M.ptT(M.clk(s, 'pertax'))); return `impuesto ${usd(a.t, 2)}   Q ${f(a.Q)}   Pb ${usd(a.Pb, 2)}   Ps ${usd(a.Ps, 2)}
recaudación ${usd(a.rev, 1)}k   pérdida de peso muerto ${usd(a.dwl, 1)}k`; }
      case 'mono': { const x = M.monoTax(M.clk(s, 'mono')), e = M.monoAt(x.t, x.T); return `${x.half ? `impuesto de suma fija ${usd(x.T)}k` : `impuesto por unidad ${usd(x.t)}`}
Q ${f(e.Q)}   P ${usd(e.P, 1)}   ganancia ${usd(e.profit)}k`; }
      case 'reg': { const P = M.regP(M.clk(s, 'reg')); return `tope ${usd(P, 1)}   viviendas ${f(M.rQ(P))} miles
ganancia ${usd(M.regProfit(P))}k   pérdida de peso muerto ${usd(M.regDWL(P))}k`; }
      case 'lorenz': { const k = M.lorK(M.clk(s, 'lorenz')); return `Gini ${M.gini(k).toFixed(2)}
antes ${M.gini(M.LOR.k0).toFixed(2)}, después de impuestos y transferencias ${M.gini(M.LOR.k1).toFixed(2)}`; }
      case 'wages': return M.WAGE.mp.map((m, i) => `${M.WAGE.who[i]}: ${m} × ${usd(M.WAGE.P)} = ${usd(M.WAGES[i])}`).join('\n');
      case 'taxes': { const x = M.taxAt(M.clk(s, 'taxes')), K = M.TAX.kinds[x.k]; return `${K.name}\n${K.rates.map(r => `${(100 * r).toFixed(0)}%`).join('   ')}`; }
    }
    return '';
  },
});
