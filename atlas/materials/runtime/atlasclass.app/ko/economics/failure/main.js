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
      case 'neg': { const e = M.negE(M.clk(s, 'neg')), o = M.NEG.eq(0, e); return `외부비용 한 배럴당 ${usd(e)}
시장 ${M.NEG_M.Q}   최적 ${f(o.Q)}   DWL ${usd((M.NEG_M.Q - o.Q) * e / 2)}k`; }
      case 'eff': { const q = M.effQ(M.clk(s, 'eff')); return `Q ${f(q)}   MSB ${usd(M.NEG.D(q), 1)}   MSC ${usd(M.NEG.S(q), 1)}
총잉여 ${usd(M.surplusAt(q))}k   DWL ${usd(M.effDWL(q))}k`; }
      case 'pos': { const e = M.posE(M.clk(s, 'pos')), o = M.POS.eq(e, 0); return `외부편익 한 번 접종당 ${usd(e)}
시장 ${M.POS_M.Q}   최적 ${f(o.Q)}   DWL ${usd((o.Q - M.POS_M.Q) * e / 2)}k`; }
      case 'pigou': { const a = M.pigAt(M.pigT(M.clk(s, 'pigou'))); return `세금 ${usd(a.t)}   Q ${f(a.Q)}   구매자 ${usd(a.Pb)}   판매자 ${usd(a.Ps)}
세수 ${usd(a.rev)}k   DWL ${usd(a.dwl)}k`; }
      case 'subsidy': { const a = M.subAt(M.subS(M.clk(s, 'subsidy'))); return `보조금 ${usd(a.s)}   Q ${f(a.Q)}   판매자 ${usd(a.Ps)}   구매자 ${usd(a.Pb)}
비용 ${usd(a.cost)}k   DWL ${usd(a.dwl)}k`; }
      case 'goods': { const G = M.GOODS[M.goodsK(M.clk(s, 'goods'))]; return `${G.name}: ${G.rival ? 'rival' : 'non-rival'}, ${G.excl ? 'excludable' : 'non-excludable'}\n${G.eg}`; }
      case 'free': { const g = M.freeAt(M.clk(s, 'free')), sum = M.FREE.vals.reduce((a, v, i) => a + v * g[i], 0); return `추가된 편익 ${usd(sum)}   비용 ${usd(M.FREE.cost)}
가장 큰 단일 편익 ${usd(Math.max(...M.FREE.vals))}`; }
      case 'commons': { const n = M.comN(M.clk(s, 'commons')); return `배 ${Math.round(n)}척   배당 어획량 ${f(M.avgCatch(n))}t   한 척 더의 추가분 ${f(M.margCatch(n))}t
호수에서의 순이득 주당 ${f(M.rent(n))}t`; }
      case 'pertax': { const a = M.ptAt(M.ptT(M.clk(s, 'pertax'))); return `세금 ${usd(a.t, 2)}   Q ${f(a.Q)}   Pb ${usd(a.Pb, 2)}   Ps ${usd(a.Ps, 2)}
세수 ${usd(a.rev, 1)}k   DWL ${usd(a.dwl, 1)}k`; }
      case 'mono': { const x = M.monoTax(M.clk(s, 'mono')), e = M.monoAt(x.t, x.T); return `${x.half ? `정액세 ${usd(x.T)}k` : `단위당 세금 ${usd(x.t)}`}
Q ${f(e.Q)}   P ${usd(e.P, 1)}   이윤 ${usd(e.profit)}k`; }
      case 'reg': { const P = M.regP(M.clk(s, 'reg')); return `상한 ${usd(P, 1)}   주택 ${f(M.rQ(P))}천 채
이윤 ${usd(M.regProfit(P))}k   DWL ${usd(M.regDWL(P))}k`; }
      case 'lorenz': { const k = M.lorK(M.clk(s, 'lorenz')); return `지니계수 ${M.gini(k).toFixed(2)}
이전 ${M.gini(M.LOR.k0).toFixed(2)}, 세금과 이전지출 후 ${M.gini(M.LOR.k1).toFixed(2)}`; }
      case 'wages': return M.WAGE.mp.map((m, i) => `${M.WAGE.who[i]}: ${m} × ${usd(M.WAGE.P)} = ${usd(M.WAGES[i])}`).join('\n');
      case 'taxes': { const x = M.taxAt(M.clk(s, 'taxes')), K = M.TAX.kinds[x.k]; return `${K.name}\n${K.rates.map(r => `${(100 * r).toFixed(0)}%`).join('   ')}`; }
    }
    return '';
  },
});
